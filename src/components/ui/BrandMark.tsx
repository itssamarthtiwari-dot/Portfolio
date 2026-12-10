import { useId } from 'react';

/**
 * ST monogram for Samarth Tiwari.
 * Shared by the site header and other brand surfaces.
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
  const gradientId = `brand-st-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <span
      className={`group/brand relative flex shrink-0 items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#123d64_0%,#092844_52%,#06182d_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_32px_-14px_rgba(0,35,70,0.7)] ring-1 ring-[#a8dcff]/30 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_38px_-14px_rgba(39,151,226,0.35)] hover:ring-[#a8dcff]/55 ${tileClassName} ${className}`}
      aria-label="Samarth Tiwari monogram"
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_12%,rgba(160,220,255,0.22),transparent_55%)]" />
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/brand:opacity-100 bg-[radial-gradient(circle_at_70%_85%,rgba(42,157,226,0.28),transparent_55%)]" />
      <span aria-hidden className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-[#d7f2ff]/65 to-transparent" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="ST"
        className={`relative h-[72%] w-[72%] drop-shadow-[0_2px_8px_rgba(95,190,255,0.18)] transition-transform duration-500 group-hover/brand:scale-[1.06] ${svgClassName}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="12" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset=".48" stopColor="#BDEAFF" />
            <stop offset="1" stopColor="#68B9EE" />
          </linearGradient>
        </defs>
        <path
          d="M31.5 17.5C28.8 14.6 24.8 13 20.5 13C13.8 13 9 16.5 9 22C9 27.2 13.3 29.3 21.1 31.1C28.2 32.7 32 34.3 32 39.6C32 45.3 27 49 20.2 49C15.1 49 10.8 47 8 43.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 16H57M46 16V50"
          stroke={`url(#${gradientId})`}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="53" r="2.2" fill="#78C9F7" />
      </svg>
    </span>
  );
}
