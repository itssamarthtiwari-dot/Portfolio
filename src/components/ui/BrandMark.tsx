import { useId } from 'react';

/**
 * Interlocking ST monogram for Samarth Tiwari.
 * A continuous S-shaped path meets a precise T spine to suggest ideas
 * becoming clear, connected systems.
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
      className={`group/brand relative flex shrink-0 items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#1b5684_0%,#103b60_48%,#071d33_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_32px_-14px_rgba(0,35,70,0.68)] ring-1 ring-[#b9e5ff]/40 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_18px_38px_-14px_rgba(39,151,226,0.42)] hover:ring-[#c8edff]/70 ${tileClassName} ${className}`}
      aria-label="Samarth Tiwari monogram"
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_26%_14%,rgba(184,231,255,0.28),transparent_54%)]" />
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/brand:opacity-100 bg-[radial-gradient(circle_at_76%_88%,rgba(57,173,238,0.34),transparent_58%)]" />
      <span aria-hidden className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-[#e4f7ff]/80 to-transparent" />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="ST"
        className={`relative h-[76%] w-[76%] drop-shadow-[0_2px_8px_rgba(95,190,255,0.24)] transition-transform duration-500 group-hover/brand:scale-[1.07] ${svgClassName}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="10" y1="9" x2="55" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset=".42" stopColor="#C8EEFF" />
            <stop offset="1" stopColor="#72C5F3" />
          </linearGradient>
        </defs>
        <path
          d="M29.5 14.5C26.5 11.8 22.9 10.5 18.8 11.2C12.8 12.2 9.5 16.1 10.2 21.2C10.8 26.1 15.2 28.1 23.4 30.2C31.1 32.1 35 34.5 34.5 40.1C34 46.4 28.5 51.1 21.2 51.1C16 51.1 11.6 48.8 8.8 44.9"
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 15.5H56M44 15.5V51"
          stroke={`url(#${gradientId})`}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M34.5 40.2C37.8 37.6 41.2 35.9 44 34.8" stroke="#8BD5FA" strokeWidth="2" strokeLinecap="round" opacity=".9" />
        <circle cx="44" cy="54" r="2.5" fill="#9DDEFF" />
      </svg>
    </span>
  );
}
