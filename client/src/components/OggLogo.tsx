/**
 * Opulent Gold Group — official brand mark.
 * Renders the high-resolution recreated brand logo (transparent background).
 */
const LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663553583518/GNVeJCC3WmCfzvEQXetkmr/ogg-logo-hires-YXyh7AWTbSiRw6uVthskpF.webp";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  /** Render on a dark backdrop (e.g. final CTA / hero); applies a soft warm halo */
  onDark?: boolean;
};

export function OggLogo({ className, size = "md", onDark = false }: Props) {
  const heightClass =
    size === "sm"
      ? "h-12"
      : size === "lg"
      ? "h-20"
      : size === "xl"
      ? "h-28"
      : "h-16";
  return (
    <div className={`flex items-center ${className ?? ""}`}>
      <img
        src={LOGO_URL}
        alt="Opulent Gold Group"
        className={`${heightClass} w-auto select-none`}
        style={{
          filter: onDark
            ? "drop-shadow(0 4px 18px rgba(201,168,98,0.35))"
            : "drop-shadow(0 2px 6px rgba(20,14,6,0.18))",
        }}
        draggable={false}
      />
    </div>
  );
}
