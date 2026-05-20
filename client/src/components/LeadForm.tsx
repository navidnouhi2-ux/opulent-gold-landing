/**
 * Black Tie Heritage — ivory edition lead capture form.
 * Uses hex/rgba inline styles (NOT oklch) for maximum browser compatibility,
 * since some browser engines silently drop OKLCH values in inline `style` attributes.
 */
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Phone } from "lucide-react";

type Props = {
  variant?: "hero" | "footer";
};

const GOLD = "#A57F2C"; // antique gold
const GOLD_SOFT = "rgba(165, 127, 44, 0.30)";
const INK = "#1a1409";
const INK_SOFT = "#3d3327";
const INK_FAINT = "#5a4f3f";
const WHITE = "#FFFFFF";

export function LeadForm({ variant = "hero" }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const consent = data.get("consent");
    if (!consent) {
      toast.error("Please confirm consent to receive your guide.");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Your free 2026 Gold IRA Legacy Guide is on its way.");
    }, 700);
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: WHITE,
    color: INK,
    borderRadius: 2,
    border: `1px solid ${GOLD_SOFT}`,
    boxShadow:
      variant === "footer"
        ? "0 30px 80px rgba(0,0,0,0.55)"
        : "0 24px 60px -20px rgba(20,14,6,0.22)",
  };

  if (submitted) {
    return (
      <div className="px-6 py-10 text-center" style={cardStyle}>
        <div
          className="font-display text-2xl mb-2"
          style={{ color: GOLD }}
        >
          Thank you.
        </div>
        <p className="text-sm leading-relaxed" style={{ color: INK_SOFT }}>
          A specialist will reach out shortly. Your complimentary{" "}
          <em>2026 Gold IRA Legacy Guide</em> has been queued for delivery.
        </p>
        <a
          href="tel:+18776930452"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
          style={{ color: GOLD }}
        >
          <Phone className="h-4 w-4" />
          Or call (877) 693-0452
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="px-6 py-7 sm:px-7 sm:py-8"
      style={cardStyle}
    >
      <div className="text-center">
        <div
          className="text-[0.7rem] uppercase tracking-[0.32em] mb-3"
          style={{ color: GOLD }}
        >
          {variant === "hero"
            ? "complimentary 2026 edition"
            : "secure your legacy"}
        </div>
        <h3
          className="font-display text-[1.7rem] sm:text-[1.95rem] leading-[1.05] mb-2"
          style={{ color: INK }}
        >
          Claim Your{" "}
          <em style={{ fontStyle: "italic", color: GOLD }}>Free</em>
          <br />
          Gold IRA Legacy Guide
        </h3>
        <p
          className="text-[0.85rem] leading-relaxed mb-5"
          style={{ color: INK_FAINT }}
        >
          Plus eligible accounts may receive up to{" "}
          <strong style={{ color: GOLD }}>$15,000 in qualifying silver</strong>.
        </p>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <input
            name="firstName"
            required
            type="text"
            placeholder="First Name"
            className="field-input"
            autoComplete="given-name"
          />
          <input
            name="lastName"
            required
            type="text"
            placeholder="Last Name"
            className="field-input"
            autoComplete="family-name"
          />
        </div>
        <input
          name="email"
          required
          type="email"
          placeholder="Email Address"
          className="field-input"
          autoComplete="email"
        />
        <input
          name="phone"
          required
          type="tel"
          placeholder="Phone Number"
          className="field-input"
          autoComplete="tel"
        />

        <label className="flex items-start gap-2 pt-1">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-4 w-4"
            style={{ accentColor: GOLD }}
          />
          <span
            className="text-[0.72rem] leading-relaxed"
            style={{ color: INK_FAINT }}
          >
            I consent to receive my investment guide and communications from
            Opulent Gold Group. I may unsubscribe at any time.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="btn-gold w-full mt-2"
        >
          {submitting ? "Sending…" : "Get My Free Guide"}
        </button>

        <div
          className="flex items-center justify-center gap-2 pt-3 text-[0.78rem]"
          style={{ color: INK_FAINT }}
        >
          <span>or call</span>
          <a
            href="tel:+18776930452"
            className="font-semibold tracking-wide"
            style={{ color: GOLD }}
          >
            (877) 693-0452
          </a>
        </div>
      </div>
    </form>
  );
}
