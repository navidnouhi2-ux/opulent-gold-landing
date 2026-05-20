/**
 * OPULENT GOLD GROUP — LANDING PAGE (Round 2)
 * Design: Black Tie Heritage — IVORY edition.
 *   - Background: warm ivory; ink: deep charcoal; gold accents (champagne + antique).
 *   - Real brand logo (top-left + final CTA).
 *   - Live spot prices via useLiveMetalPrices (refreshes each minute).
 *   - 5-card trust bar (Google, BBB, TrustLink, Trustpilot, Consumer Affairs).
 *   - 6 equal-height "Opulent Difference" cards.
 *   - 4 IRA-approved coins with real product imagery.
 *   - No "4.96 / 1,200+ reviews" claim.
 *   - Layered scroll-reveal animations (left/right/scale + staggered delays).
 *   - Hero headline restored to clean two-line type (no dash between "Gold." and "Your").
 */
import { useEffect, useState } from "react";
import {
  Phone,
  ShieldCheck,
  CheckCircle2,
  X as XIcon,
  Award,
  HandCoins,
  Infinity as InfinityIcon,
  Lock,
  Star,
  Quote,
  TrendingUp,
} from "lucide-react";
import { OliveBranch } from "@/components/OliveBranch";
import { OggLogo } from "@/components/OggLogo";
import { LeadForm } from "@/components/LeadForm";
import { useReveal } from "@/hooks/useReveal";
import { useLiveMetalPrices } from "@/hooks/useLiveMetalPrices";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663553583518/GNVeJCC3WmCfzvEQXetkmr/ogg-hero-W4eUz7tFuSppAvi3hw5KwF.webp";
const GUIDEBOOK_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663553583518/GNVeJCC3WmCfzvEQXetkmr/ogg-guidebook-9f97WtCB9W6DuCQ3pz3QcE.webp";
const VAULT_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663553583518/GNVeJCC3WmCfzvEQXetkmr/ogg-vault-E6L4KbhpM72LjDnBzzCK9z.webp";

const COIN_EAGLE_GOLD = "/manus-storage/coin-eagle-gold_e51e46df.png";
const COIN_MAPLE_GOLD = "/manus-storage/coin-maple-gold_d571700b.png";
const COIN_BUFFALO_GOLD = "/manus-storage/coin-buffalo-gold_b82b1cc6.png";
const COIN_EAGLE_SILVER = "/manus-storage/coin-eagle-silver_f26e29ee.png";

export default function Home() {
  useReveal();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Header scrolled={scrolled} />
      <main className="relative z-10">
        <Hero />
        <TrustBar />
        <Difference />
        <Comparison />
        <ProcessSteps />
        <Products />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------------------------------------------------------- HEADER */
function Header({ scrolled }: { scrolled: boolean }) {
  const { quotes, tickKey } = useLiveMetalPrices();
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "oklch(0.98 0.012 85 / 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px) saturate(140%)" : "none",
        borderBottom: scrolled
          ? "1px solid oklch(0.55 0.09 75 / 0.20)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 6px 24px -10px rgba(20,14,6,0.10)" : "none",
      }}
    >
      <div className="container flex items-center justify-between py-3">
        <a href="#top" className="block">
          <OggLogo size="lg" />
        </a>
        <div className="hidden md:flex items-center gap-7">
          {quotes.map((q) => (
            <SpotPrice
              key={q.key}
              tickKey={tickKey}
              label={q.label}
              value={formatPrice(q.price)}
              live={q.live}
            />
          ))}
        </div>
        <a
          href="tel:+18776930452"
          className="hidden sm:flex items-center gap-2 text-sm font-medium text-[oklch(0.32_0.06_70)] hover:text-[oklch(0.55_0.09_75)] transition-colors"
        >
          <Phone className="h-4 w-4" />
          <span className="tracking-wide">(877) 693-0452</span>
        </a>
      </div>
    </header>
  );
}

function formatPrice(value: number): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function SpotPrice({
  label,
  value,
  live,
  tickKey,
}: {
  label: string;
  value: string;
  live: boolean;
  tickKey: number;
}) {
  return (
    <div className="flex items-baseline gap-2 text-[0.78rem]">
      <span className="uppercase tracking-[0.22em] text-[oklch(0.45_0.015_70)]">
        {label}
      </span>
      <span
        key={`${label}-${tickKey}`}
        className="font-display text-[oklch(0.55_0.09_75)] text-[0.98rem] price-tick"
      >
        {value}
      </span>
      {live && (
        <span
          className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[oklch(0.62_0.18_140)] gold-pulse"
          aria-label="live"
        />
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- HERO */
function Hero() {
  return (
    <section
      id="top"
      className="relative on-dark pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      {/* Background image with vignette */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={HERO_IMG}
          alt=""
          aria-hidden="true"
          className="kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.10 0.01 60 / 0.95) 0%, oklch(0.10 0.01 60 / 0.65) 45%, oklch(0.10 0.01 60 / 0.30) 70%, oklch(0.10 0.01 60 / 0.55) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 78% 50%, transparent 0%, oklch(0.10 0.01 60 / 0.5) 90%)",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT — editorial copy (7 cols) */}
          <div className="lg:col-span-7 reveal-left">
            <div className="eyebrow mb-4 text-[oklch(0.84_0.12_85)]">
              — A Heritage of Stewardship
            </div>
            <h1 className="display on-dark text-[2.65rem] sm:text-[3.4rem] lg:text-[4.4rem] xl:text-[5rem] mb-6">
              Your <em>Gold.</em>
              <br />
              Your <em>Legacy.</em>
            </h1>
            <p className="text-[1.05rem] sm:text-[1.12rem] leading-[1.7] max-w-[34rem] text-[oklch(0.86_0.025_80)] mb-7">
              At Opulent Gold Group, secure gold and silver investment meets
              white-glove service. We turn timeless metals into a modern,
              intelligent experience — designed to grow your wealth and
              preserve what you leave behind.
            </p>

            <ul className="space-y-3 mb-9 max-w-[32rem]">
              {[
                "No minimum and no maximum on Self-Directed Gold IRAs",
                "No-fee buyback program — sell as easily as you bought",
                "Personally guided by a dedicated specialist, start to finish",
              ].map((line, i) => (
                <li
                  key={line}
                  className={`reveal reveal-d${i + 1} flex items-start gap-3 text-[oklch(0.92_0.025_80)]`}
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 flex-shrink-0 text-[oklch(0.84_0.12_85)]" />
                  <span className="text-[0.96rem] leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#claim" className="btn-gold">
                Claim My Free Guide
              </a>
              <a href="tel:+18776930452" className="btn-outline-gold">
                <Phone className="h-4 w-4" />
                (877) 693-0452
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 text-[0.8rem] text-[oklch(0.78_0.03_80)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.10_80)] gold-pulse" />
              <span>Specialists available now · Mon – Fri 8am – 6pm PT</span>
            </div>
          </div>

          {/* RIGHT — form (5 cols) — no reveal animation; form must be instantly visible for conversion */}
          <div id="claim" className="lg:col-span-5 lg:mt-12">
            <LeadForm variant="hero" />
          </div>
        </div>
      </div>

      {/* Olive branch divider */}
      <div className="container relative z-10 mt-14 lg:mt-20 flex items-center gap-6 reveal">
        <div className="hairline flex-1" />
        <OliveBranch className="h-10 w-32 opacity-80" />
        <div className="hairline flex-1" />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- TRUST BAR */
function TrustBar() {
  const items = [
    {
      rating: "5.0",
      ratingType: "score",
      source: "Google Reviews",
      sub: "Verified Clients",
    },
    {
      rating: "A+",
      ratingType: "score",
      source: "BBB Rating",
      sub: "Accredited Business",
    },
    {
      rating: "5.0",
      ratingType: "score",
      source: "TrustLink",
      sub: "Top-Rated Dealer",
    },
    {
      rating: "5.0",
      ratingType: "score",
      source: "Trustpilot",
      sub: "Excellent Rating",
    },
    {
      rating: "stars",
      ratingType: "stars",
      source: "Consumer Affairs",
      sub: "Five-Star Service",
    },
  ];
  return (
    <section className="relative py-16 border-y border-[oklch(0.55_0.09_75/0.20)] bg-[oklch(0.94_0.018_85)]">
      <div className="container">
        <div className="text-center mb-10 reveal">
          <div className="eyebrow mb-2">— trusted across america</div>
          <h2 className="display text-[1.55rem] sm:text-[1.95rem]">
            Recommended by clients who expect <em>more</em>.
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[oklch(0.55_0.09_75/0.22)] border border-[oklch(0.55_0.09_75/0.22)]">
          {items.map((item, i) => (
            <div
              key={item.source}
              className={`bg-white px-4 sm:px-5 py-7 text-center reveal reveal-d${(i % 5) + 1} flex flex-col items-center justify-center min-h-[150px]`}
            >
              {item.ratingType === "stars" ? (
                <div className="flex items-center justify-center gap-0.5 mb-2 flex-wrap max-w-full">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 sm:h-[18px] sm:w-[18px] fill-[oklch(0.72_0.10_80)] text-[oklch(0.72_0.10_80)]"
                    />
                  ))}
                </div>
              ) : (
                <div className="font-display text-[2.4rem] leading-none text-[oklch(0.55_0.09_75)] mb-1">
                  {item.rating}
                </div>
              )}
              <div className="text-[0.74rem] uppercase tracking-[0.22em] text-[oklch(0.32_0.012_60)] font-semibold">
                {item.source}
              </div>
              <div className="text-[0.74rem] text-[oklch(0.50_0.015_70)] mt-1">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- DIFFERENCE */
function Difference() {
  const benefits = [
    {
      icon: HandCoins,
      title: "White-Glove Service",
      body: "Every client is paired with a dedicated specialist. No call centers, no hand-offs — only personal guidance from open to close.",
    },
    {
      icon: InfinityIcon,
      title: "No Minimums. No Ceilings.",
      body: "Begin with any amount. Our Self-Directed Gold IRAs have no minimum and no maximum, giving you absolute flexibility.",
    },
    {
      icon: HandCoins,
      title: "No-Fee Buyback",
      body: "Sell back to us at any time with zero buyback fees. Liquidity is built into ownership, not held hostage by it.",
    },
    {
      icon: ShieldCheck,
      title: "Fully Insured Storage",
      body: "Vaulted in segregated, IRS-approved depositories. Every ounce is documented, audited, and insured at full value.",
    },
    {
      icon: Award,
      title: "IRA-Approved Selection",
      body: "Curated American Eagle, Canadian Maple, and Buffalo coins, plus premium bullion bars — all IRS-compliant.",
    },
    {
      icon: Lock,
      title: "Discretion as Standard",
      body: "Confidential handling of every account. Your wealth, your timeline, on your terms — never broadcast, never traded.",
    },
  ];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5 reveal-left">
            <div className="eyebrow mb-4">— the opulent difference</div>
            <h2 className="display text-[2.4rem] sm:text-[2.9rem] lg:text-[3.4rem] leading-[1.05]">
              Service that mirrors the <em>weight</em> of what you own.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end reveal-right">
            <p className="text-[1.02rem] leading-[1.75] text-[oklch(0.42_0.015_70)]">
              Most precious-metals firms move inventory. We safeguard legacies.
              From the first call to the moment your metals settle in the
              vault, every step is delivered with the precision of a private
              bank and the warmth of a family advisor.
            </p>
          </div>
        </div>

        {/* Equal-height grid — every card is identical size */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {benefits.map((b, i) => (
            <article
              key={b.title}
              className={`reveal-scale reveal-d${(i % 6) + 1} panel p-7 lg:p-8 h-full flex flex-col`}
            >
              <b.icon
                className="h-7 w-7 text-[oklch(0.55_0.09_75)] mb-5"
                strokeWidth={1.4}
              />
              <h3 className="font-display text-[1.5rem] mb-3 text-[oklch(0.18_0.012_60)]">
                {b.title}
              </h3>
              <p className="text-[0.95rem] leading-[1.7] text-[oklch(0.42_0.015_70)] flex-1">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- COMPARISON */
function Comparison() {
  const rows = [
    { feature: "No minimum or maximum on IRA", us: true, them: false },
    { feature: "Zero setup or activation fees", us: true, them: false },
    { feature: "No-fee buyback program", us: true, them: false },
    { feature: "Dedicated specialist (not a call center)", us: true, them: false },
    { feature: "Free insured shipping on every order", us: true, them: true },
    { feature: "Fully insured, IRS-approved depositories", us: true, them: true },
    { feature: "100% satisfaction guarantee", us: true, them: false },
    { feature: "Transparent, written best-price guarantee", us: true, them: false },
  ];
  return (
    <section className="relative py-24 lg:py-28 bg-[oklch(0.94_0.018_85)] border-y border-[oklch(0.55_0.09_75/0.20)]">
      <div className="container">
        <div className="text-center mb-12 reveal">
          <div className="eyebrow mb-3">— side by side</div>
          <h2 className="display text-[2.3rem] sm:text-[2.8rem] lg:text-[3.2rem] mb-3">
            <em>Built differently</em>. On purpose.
          </h2>
          <p className="text-[1rem] text-[oklch(0.42_0.015_70)] max-w-2xl mx-auto leading-[1.7]">
            Compare what's standard at Opulent Gold Group with what other
            dealers consider an upgrade.
          </p>
        </div>

        <div className="overflow-hidden border border-[oklch(0.55_0.09_75/0.25)] bg-white reveal-scale">
          <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] sm:grid-cols-[2fr_1fr_1fr]">
            {/* Header */}
            <div className="px-5 sm:px-7 py-5 bg-[oklch(0.97_0.012_85)] border-b border-[oklch(0.55_0.09_75/0.25)]">
              <span className="text-[0.72rem] uppercase tracking-[0.24em] text-[oklch(0.42_0.015_70)]">
                Feature
              </span>
            </div>
            <div className="px-3 sm:px-5 py-5 bg-[oklch(0.55_0.09_75/0.10)] border-b border-l border-[oklch(0.55_0.09_75/0.30)] text-center">
              <div className="font-display text-[1.05rem] sm:text-[1.2rem] text-[oklch(0.55_0.09_75)]">
                Opulent
              </div>
              <div className="text-[0.65rem] uppercase tracking-[0.24em] text-[oklch(0.42_0.015_70)]">
                Gold Group
              </div>
            </div>
            <div className="px-3 sm:px-5 py-5 bg-[oklch(0.97_0.012_85)] border-b border-l border-[oklch(0.55_0.09_75/0.25)] text-center">
              <div className="font-display text-[1.05rem] sm:text-[1.2rem] text-[oklch(0.50_0.015_70)]">
                Others
              </div>
              <div className="text-[0.65rem] uppercase tracking-[0.24em] text-[oklch(0.50_0.015_70)]">
                Industry Avg.
              </div>
            </div>

            {rows.map((r, i) => (
              <div key={r.feature} className="contents">
                <div
                  className="px-5 sm:px-7 py-4 text-[0.92rem] text-[oklch(0.22_0.012_60)] border-b border-[oklch(0.55_0.09_75/0.12)]"
                  style={{
                    background:
                      i % 2 ? "oklch(0.99 0.008 85)" : "oklch(0.97 0.012 85)",
                  }}
                >
                  {r.feature}
                </div>
                <div
                  className="flex items-center justify-center px-3 py-4 border-b border-l border-[oklch(0.55_0.09_75/0.25)]"
                  style={{
                    background:
                      i % 2
                        ? "oklch(0.55 0.09 75 / 0.06)"
                        : "oklch(0.55 0.09 75 / 0.10)",
                  }}
                >
                  {r.us ? (
                    <CheckCircle2 className="h-5 w-5 text-[oklch(0.55_0.09_75)]" />
                  ) : (
                    <XIcon className="h-5 w-5 text-[oklch(0.55_0.015_70)]" />
                  )}
                </div>
                <div
                  className="flex items-center justify-center px-3 py-4 border-b border-l border-[oklch(0.55_0.09_75/0.12)]"
                  style={{
                    background:
                      i % 2 ? "oklch(0.99 0.008 85)" : "oklch(0.97 0.012 85)",
                  }}
                >
                  {r.them ? (
                    <CheckCircle2 className="h-5 w-5 text-[oklch(0.65_0.04_75)]" />
                  ) : (
                    <XIcon className="h-5 w-5 text-[oklch(0.55_0.18_25)]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- PROCESS STEPS */
function ProcessSteps() {
  const steps = [
    {
      n: "I.",
      title: "Speak With a Specialist",
      body: "Call (877) 693-0452 or request your free Legacy Guide. A dedicated specialist learns your goals — no pressure, no scripts.",
    },
    {
      n: "II.",
      title: "Choose Your Metals",
      body: "Select from IRA-approved gold and silver, or premium bullion. Every recommendation is tailored to your timeline and risk profile.",
    },
    {
      n: "III.",
      title: "Settle Your Legacy",
      body: "Take home delivery, vault with our IRS-approved depository, or roll over an existing IRA. Activation in as little as 24 hours.",
    },
  ];
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7 reveal-left">
            <div className="eyebrow mb-4">— the path to ownership</div>
            <h2 className="display text-[2.4rem] sm:text-[2.9rem] lg:text-[3.4rem] leading-[1.05]">
              Three deliberate steps. <em>One quiet outcome.</em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end reveal-right">
            <p className="text-[1rem] leading-[1.75] text-[oklch(0.42_0.015_70)]">
              Wealth preservation should never feel rushed. Our process is
              designed to be transparent at every juncture, so you understand
              exactly what you own and why.
            </p>
          </div>
        </div>

        <div className="relative grid lg:grid-cols-3 gap-12 lg:gap-16 items-stretch">
          <div className="hidden lg:block spine left-1/2 -translate-x-px" />
          {steps.map((s, i) => (
            <article
              key={s.n}
              className={`reveal-scale reveal-d${i + 1} relative panel p-9 lg:p-10 text-center lg:text-left h-full flex flex-col`}
            >
              <div className="roman text-[5rem] lg:text-[6rem] mb-5">{s.n}</div>
              <h3 className="font-display text-[1.65rem] mb-3 text-[oklch(0.18_0.012_60)]">
                {s.title}
              </h3>
              <p className="text-[0.96rem] leading-[1.7] text-[oklch(0.42_0.015_70)] flex-1">
                {s.body}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center mt-14 reveal">
          <a href="#final" className="btn-gold">
            Begin My Legacy
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- PRODUCTS */
function Products() {
  const products = [
    {
      name: "American Eagle",
      type: "Gold · 1 oz",
      mint: "U.S. Mint",
      img: COIN_EAGLE_GOLD,
    },
    {
      name: "Canadian Maple Leaf",
      type: "Gold · 1 oz · 0.9999 fine",
      mint: "Royal Canadian Mint",
      img: COIN_MAPLE_GOLD,
    },
    {
      name: "American Buffalo",
      type: "Gold · 1 oz",
      mint: "U.S. Mint",
      img: COIN_BUFFALO_GOLD,
    },
    {
      name: "American Eagle",
      type: "Silver · 1 oz",
      mint: "U.S. Mint",
      img: COIN_EAGLE_SILVER,
    },
  ];
  return (
    <section className="relative py-24 lg:py-28 bg-[oklch(0.94_0.018_85)] border-y border-[oklch(0.55_0.09_75/0.20)]">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7 reveal-left">
            <div className="eyebrow mb-4">— ira-approved selection</div>
            <h2 className="display text-[2.3rem] sm:text-[2.8rem] lg:text-[3.2rem] leading-[1.06]">
              Only the <em>finest</em> bullion.
              <br className="hidden sm:block" />
              <span className="sm:inline"> Fully IRS-compliant.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 reveal-right">
            <p className="text-[1rem] leading-[1.75] text-[oklch(0.42_0.015_70)]">
              A curated catalog of investment-grade coins and bars. Every piece
              is authenticated, insured, and eligible for your Self-Directed
              IRA.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {products.map((p, i) => (
            <article
              key={`${p.name}-${i}`}
              className={`reveal-scale reveal-d${i + 1} group panel overflow-hidden h-full flex flex-col`}
            >
              <div
                className="aspect-square overflow-hidden flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 60% at 50% 50%, oklch(0.97 0.012 85) 0%, oklch(0.94 0.018 85) 100%)",
                }}
              >
                <img
                  src={p.img}
                  alt={`${p.name} ${p.type}`}
                  className="h-[78%] w-[78%] object-contain transition-transform duration-700 ease-out group-hover:scale-105 float-anim"
                  draggable={false}
                />
              </div>
              <div className="p-5 flex flex-col gap-1 flex-1">
                <div className="text-[0.7rem] uppercase tracking-[0.22em] text-[oklch(0.55_0.09_75)] mb-1">
                  {p.type}
                </div>
                <h3 className="font-display text-[1.3rem] text-[oklch(0.18_0.012_60)] leading-tight">
                  {p.name}
                </h3>
                <div className="text-[0.78rem] text-[oklch(0.50_0.015_70)] mt-auto pt-2">
                  {p.mint}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a href="#claim" className="btn-outline-gold">
            Request Full Catalog
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- TESTIMONIALS */
function Testimonials() {
  const reviews = [
    {
      quote:
        "I've worked with several precious-metals firms over the years. Opulent Gold Group is the first that genuinely treated me like a steward of my own wealth, not a transaction. Their specialist was patient, thorough, and honest about every fee.",
      name: "Margaret W.",
      meta: "Verified Client",
    },
    {
      quote:
        "From the first phone call, the level of attention was extraordinary. They walked us through the rollover step by step, never pressured anything, and the metals arrived faster than promised. The white-glove description is real.",
      name: "Daniel R.",
      meta: "Verified Client",
    },
  ];
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container">
        <div className="mb-14 reveal">
          <div className="eyebrow mb-4">— in their own words</div>
          <h2 className="display text-[2.4rem] sm:text-[2.9rem] lg:text-[3.4rem] leading-[1.05] max-w-3xl">
            Service worth <em>writing about</em>.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {reviews.map((r, i) => (
            <article
              key={r.name}
              className={`reveal-scale reveal-d${i + 1} panel p-8 lg:p-10 relative h-full flex flex-col`}
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-[oklch(0.55_0.09_75/0.30)]" />
              <p
                className="font-display italic text-[1.18rem] lg:text-[1.32rem] leading-[1.55] text-[oklch(0.22_0.012_60)] mb-7 flex-1"
                style={{ fontStyle: "italic" }}
              >
                "{r.quote}"
              </p>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-[oklch(0.72_0.10_80)] text-[oklch(0.72_0.10_80)]"
                  />
                ))}
              </div>
              <div className="font-display text-[1.05rem] text-[oklch(0.18_0.012_60)]">
                {r.name}
              </div>
              <div className="text-[0.78rem] uppercase tracking-[0.22em] text-[oklch(0.50_0.015_70)] mt-1">
                {r.meta}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FINAL CTA */
function FinalCta() {
  return (
    <section
      id="final"
      className="relative on-dark py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-0">
        <img
          src={VAULT_IMG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.10 0.01 60 / 0.95) 0%, oklch(0.10 0.01 60 / 0.78) 100%)",
          }}
        />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 reveal-left">
            <div className="flex items-center gap-4 mb-6">
              <OggLogo size="md" onDark />
              <div className="hairline w-12" />
              <div className="eyebrow">— a final consideration</div>
            </div>
            <h2 className="display on-dark text-[2.5rem] sm:text-[3rem] lg:text-[3.8rem] leading-[1.04] mb-6">
              The best time to hold gold was <em>yesterday</em>.
              <br />
              The second best is <em>now</em>.
            </h2>
            <p className="text-[1.05rem] leading-[1.75] text-[oklch(0.86_0.025_80)] max-w-[36rem] mb-8">
              Claim your complimentary <em>2026 Gold IRA Legacy Guide</em>.
              Eligible accounts may receive up to{" "}
              <strong className="text-[oklch(0.86_0.10_82)]">
                $15,000 in qualifying silver
              </strong>
              . No cost. No obligation. Just clarity.
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-10">
              <a
                href="tel:+18776930452"
                className="flex items-center gap-3 group"
              >
                <span className="grid h-12 w-12 place-items-center border border-[oklch(0.78_0.10_80/0.5)] rounded-full transition-colors group-hover:border-[oklch(0.78_0.10_80)]">
                  <Phone className="h-4 w-4 text-[oklch(0.84_0.12_85)]" />
                </span>
                <div className="leading-tight">
                  <div className="text-[0.7rem] uppercase tracking-[0.24em] text-[oklch(0.72_0.03_80)]">
                    speak directly
                  </div>
                  <div className="font-display text-[1.4rem] text-[oklch(0.92_0.05_82)]">
                    (877) 693-0452
                  </div>
                </div>
              </a>
              <div className="flex items-center gap-2 text-[0.85rem] text-[oklch(0.78_0.03_80)]">
                <TrendingUp className="h-4 w-4 text-[oklch(0.84_0.12_85)]" />
                <span>Live spot prices update at the top of every page</span>
              </div>
            </div>

            <img
              src={GUIDEBOOK_IMG}
              alt="2026 Gold IRA Legacy Guide"
              className="hidden lg:block w-64 drop-shadow-[0_24px_50px_rgba(0,0,0,0.7)]"
            />
          </div>

          <div className="lg:col-span-5">
            <LeadForm variant="footer" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FOOTER */
function Footer() {
  return (
    <footer className="relative py-12 border-t border-[oklch(0.55_0.09_75/0.20)] bg-[oklch(0.97_0.012_85)]">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <OggLogo size="lg" />
          <div className="flex flex-wrap gap-6 text-[0.85rem] text-[oklch(0.42_0.015_70)]">
            <a
              href="https://opulentgoldgroup.com"
              className="hover:text-[oklch(0.55_0.09_75)] transition-colors"
            >
              Main Site
            </a>
            <a
              href="tel:+18776930452"
              className="hover:text-[oklch(0.55_0.09_75)] transition-colors"
            >
              (877) 693-0452
            </a>
            <a
              href="#claim"
              className="hover:text-[oklch(0.55_0.09_75)] transition-colors"
            >
              Claim Free Guide
            </a>
          </div>
        </div>
        <div className="hairline mb-7" />
        <p className="text-[0.72rem] leading-[1.7] text-[oklch(0.50_0.015_70)] max-w-5xl">
          © {new Date().getFullYear()} Opulent Gold Group. All rights reserved.
          The statements made on this website are opinions and past performance
          is no indication of future performance or returns. Precious metals,
          like all investments, carry risk. Gold, silver, platinum, and
          palladium coins and bars may appreciate, depreciate, or stay the same
          depending on a variety of factors. Opulent Gold Group does not
          provide investment, legal, retirement planning, or tax advice.
          Individuals should consult with their investment, legal, or tax
          professionals for such services.
        </p>
      </div>
    </footer>
  );
}
