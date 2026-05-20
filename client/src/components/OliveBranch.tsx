/**
 * Black Tie Heritage ornament — gilded olive branch.
 * Used sparingly as a section divider, never decorative spam.
 */
type Props = {
  className?: string;
  flip?: boolean;
};

export function OliveBranch({ className, flip }: Props) {
  return (
    <svg
      viewBox="0 0 200 60"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="olive-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#8C6E2E" />
          <stop offset="50%" stopColor="#D4B16A" />
          <stop offset="100%" stopColor="#8C6E2E" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#olive-grad)" strokeLinecap="round" strokeWidth="0.9">
        <path d="M10 30 Q 60 20 110 30 T 190 30" />
      </g>
      <g fill="url(#olive-grad)" opacity="0.95">
        {/* leaves above */}
        <ellipse cx="35" cy="22" rx="6" ry="2.2" transform="rotate(-22 35 22)" />
        <ellipse cx="58" cy="18" rx="7" ry="2.4" transform="rotate(-15 58 18)" />
        <ellipse cx="82" cy="16" rx="7.5" ry="2.5" transform="rotate(-8 82 16)" />
        <ellipse cx="108" cy="16" rx="7.5" ry="2.5" transform="rotate(6 108 16)" />
        <ellipse cx="134" cy="18" rx="7" ry="2.4" transform="rotate(14 134 18)" />
        <ellipse cx="158" cy="22" rx="6" ry="2.2" transform="rotate(22 158 22)" />
        {/* leaves below */}
        <ellipse cx="46" cy="40" rx="6" ry="2.2" transform="rotate(22 46 40)" />
        <ellipse cx="70" cy="44" rx="7" ry="2.4" transform="rotate(14 70 44)" />
        <ellipse cx="96" cy="46" rx="7.5" ry="2.5" transform="rotate(6 96 46)" />
        <ellipse cx="122" cy="46" rx="7.5" ry="2.5" transform="rotate(-6 122 46)" />
        <ellipse cx="146" cy="44" rx="7" ry="2.4" transform="rotate(-14 146 44)" />
        <ellipse cx="170" cy="40" rx="6" ry="2.2" transform="rotate(-22 170 40)" />
        {/* berries */}
        <circle cx="44" cy="30" r="1.6" />
        <circle cx="78" cy="29" r="1.8" />
        <circle cx="120" cy="30" r="1.8" />
        <circle cx="155" cy="30" r="1.6" />
      </g>
    </svg>
  );
}
