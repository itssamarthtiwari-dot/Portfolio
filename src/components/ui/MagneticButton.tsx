import { useRef, type ReactNode, type MouseEvent } from 'react';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'ghostLight';
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  external,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  const handleMove = (e: MouseEvent) => {
    if (isTouch || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
  };

  const base =
    'focus-ring group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-[background-color,border-color,color,box-shadow,transform] duration-300 will-change-transform';
  const styles =
    variant === 'primary'
      ? 'bg-accent-500 text-white shadow-[0_14px_36px_-14px_rgba(37,99,235,0.8)] hover:bg-accent-600 hover:shadow-[0_18px_44px_-14px_rgba(37,99,235,0.85)]'
      : variant === 'ghostLight'
        ? 'border border-white/25 bg-white/[0.04] text-white hover:border-white/45 hover:bg-white/10'
        : 'border border-ink-900/15 bg-white/60 text-ink-900 hover:border-accent-500/50 hover:bg-white';

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      <span aria-hidden className="btn-shine" />
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`${base} ${styles} ${className}`}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${base} ${styles} ${className}`}
    >
      {content}
    </button>
  );
}
