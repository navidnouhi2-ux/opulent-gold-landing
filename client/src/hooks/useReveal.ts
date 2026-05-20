import { useEffect } from "react";

/**
 * Adds `.in-view` class to any element with reveal animation classes
 * when it intersects the viewport.
 *
 * Above-fold elements are flagged immediately on first paint so they are
 * never stuck at opacity 0 (a known IntersectionObserver edge case where
 * elements already in view at mount don't fire the observer callback
 * reliably across browsers).
 */
export function useReveal() {
  useEffect(() => {
    const SELECTOR =
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .ink-underline";

    // 1) Immediate first-paint pass: anything currently in or near the
    //    viewport is force-revealed so above-fold copy never flickers.
    const revealAboveFold = () => {
      document
        .querySelectorAll<HTMLElement>(SELECTOR)
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (
            r.top < window.innerHeight * 1.05 &&
            r.bottom > -100 &&
            !el.classList.contains("in-view")
          ) {
            el.classList.add("in-view");
          }
        });
    };
    // Run immediately and on next frame, covering React commit timing.
    revealAboveFold();
    requestAnimationFrame(revealAboveFold);
    // Final safety net: after 250ms, force-reveal anything still missed
    // in the initial viewport (handles slow font loads / late layouts).
    const safetyTimer = window.setTimeout(revealAboveFold, 250);

    if (!("IntersectionObserver" in window)) {
      document
        .querySelectorAll<HTMLElement>(SELECTOR)
        .forEach((el) => el.classList.add("in-view"));
      return () => window.clearTimeout(safetyTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" },
    );

    const observeAll = () => {
      document
        .querySelectorAll<HTMLElement>(SELECTOR)
        .forEach((el) => {
          if (!el.classList.contains("in-view")) observer.observe(el);
        });
    };

    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);
}
