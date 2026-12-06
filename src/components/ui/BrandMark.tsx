import { useId } from 'react';

/**
 * The Samarth Tiwari monogram: a dark navy jewel tile holding a blue → cyan →
 * teal "S". Shared by the header, footer and any future surface so the identity
 * stays identical to the favicon.
 */
export default function BrandMark({
  className = '',
  svgClassName = '',
  tileClassName = 'h-11 w-11 rounded-[0.85rem] sm:h-12 sm:w-12',
}: {
  className?: string;
  svgClassName?: string;
  tileClassName?: string;
}) {
  const gradientId = `brand-s-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-[linear-gradient(150deg,#0C2B52_0%,#061627_55%,#04101F_100%)] shadow-[inset_0_1px_0_rgba(185,216,255,0.18),0_14px_30px_-14px_rgba(2,8,18,0.9)] ring-1 ring-white/[0.18] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:shadow-[inset_0_1px_0_rgba(185,216,255,0.24),0_18px_36px_-14px_rgba(37,99,235,0.55)] ${tileClassName} ${className}`}
      aria-hidden
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_16%,rgba(91,155,255,0.3),transparent_58%)]" />
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_86%,rgba(92,214,200,0.16),transparent_48%)]" />
      <span className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={`relative h-[66%] w-[66%] transition-transform duration-500 group-hover:scale-[1.06] ${svgClassName}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8CC4FF" />
            <stop offset="0.5" stopColor="#3B8BFF" />
            <stop offset="1" stopColor="#5CD6C8" />
          </linearGradient>
        </defs>
        <path
          d="M45 20.5C42.8 16.2 37.6 13.5 31.8 13.5C24.4 13.5 19 17.4 19 23C19 28.8 24.3 30.4 32 32C39.7 33.6 45 35.7 45 41.5C45 47.5 38.8 50.5 31.7 50.5C24.9 50.5 19.6 47.3 17.5 42"
          stroke={`url(#${gradientId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
