import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Search, Share2 } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { CONTACT, NAV_LINKS } from '@/lib/data';
import { sharePage } from '@/lib/clipboard';
import { scrollToTop } from '@/lib/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

const linkClass =
  'focus-ring group/link relative inline-flex w-fit items-center gap-1.5 rounded-sm text-[12.5px] text-white/55 transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-accent-300/80 after:to-teal-300/80 after:transition-all after:duration-300 hover:after:w-full';

export default function Footer({ onOpenCommandPalette }: { onOpenCommandPalette: () => void }) {
  const reduced = usePrefersReducedMotion();
  const year = new Date().getFullYear();
  const [shareState, setShareState] = useState<'idle' | 'shared' | 'copied' | 'failed'>('idle');
  const shareTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(shareTimer.current), []);

  const onShare = async () => {
    const result = await sharePage();
    if (result === 'cancelled') return;
    setShareState(result);
    window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => setShareState('idle'), 2400);
  };

  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-ink-900 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(170deg,#081B33,#04101F_72%)]" />
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.2),transparent_66%)] blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(22,184,166,0.14),transparent_66%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="dark-grid absolute inset-0 opacity-20" />
        <span className="absolute -bottom-8 right-0 select-none whitespace-nowrap font-display text-[clamp(4rem,12vw,10rem)] font-bold leading-none text-stroke-dark opacity-50">
          SAMARTH
        </span>
      </div>

      <div className="section-pad relative z-10 mx-auto max-w-[110rem] pb-9 pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-14 lg:gap-20">
          <div>
            <div className="group inline-flex items-center gap-3.5">
              <BrandMark tileClassName="h-12 w-12 rounded-[0.95rem]" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[17px] font-semibold tracking-[0.005em] text-white">
                  Samarth{' '}
                  <span className="text-gradient-dark font-serif text-[1.18em] font-normal italic tracking-[-0.01em]">
                    Tiwari
                  </span>
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[8.5px] font-medium uppercase tracking-[0.26em] text-white/50">
                  AI <span aria-hidden className="text-teal-300/80">·</span> Builder
                </span>
              </span>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-[1.75] text-white/55">
              I don't just explore the future. I build towards it — documenting the
              experiments, lessons and works-in-progress along the way.
            </p>

            <a
              href={`mailto:${CONTACT.email}`}
              className="focus-ring group/mail mt-8 inline-flex max-w-full items-center gap-3 rounded-sm text-base font-medium text-white/80 transition-colors hover:text-white sm:text-lg"
            >
              <span className="relative break-all">
                {CONTACT.email}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.22] bg-gradient-to-r from-accent-300/80 via-accent-300/40 to-teal-300/80 transition-transform duration-500 ease-out group-hover/mail:scale-x-100" />
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition-all duration-300 group-hover/mail:-translate-y-0.5 group-hover/mail:border-teal-300/50 group-hover/mail:text-teal-200">
                <ArrowUpRight size={14} aria-hidden />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <nav aria-label="Footer navigation">
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-accent-300">
                Explore
              </p>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} className={linkClass}>
                      <span aria-hidden className="h-px w-0 bg-teal-300/70 transition-all duration-300 group-hover/link:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-accent-300">
                Elsewhere
              </p>
              <ul className="mt-5 space-y-3">
                {CONTACT.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="text-white/30 transition-all duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-teal-300"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                    Email
                    <ArrowUpRight
                      size={12}
                      className="text-white/30 transition-all duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-teal-300"
                      aria-hidden
                    />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onShare}
                    className={`${linkClass} text-left`}
                  >
                    {shareState === 'shared' || shareState === 'copied' ? (
                      <Check size={12} className="text-teal-300" aria-hidden />
                    ) : (
                      <Share2 size={12} className="text-white/30" aria-hidden />
                    )}
                    {shareState === 'shared'
                      ? 'Shared'
                      : shareState === 'copied'
                        ? 'Link copied'
                        : shareState === 'failed'
                          ? 'Copy failed'
                          : 'Share this site'}
                  </button>
                </li>
              </ul>
              <p aria-live="polite" className="sr-only">
                {shareState === 'shared'
                  ? 'Website shared'
                  : shareState === 'copied'
                    ? 'Website link copied to clipboard'
                    : shareState === 'failed'
                      ? 'Could not copy the link'
                      : ''}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[10px] uppercase tracking-[0.24em] text-white/55">
            &copy; {year} Samarth Tiwari
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-400" />
            </span>
            Building in public · <span className="text-white/35">samarthtiwari.com</span>
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="focus-ring group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-300/50 hover:text-white"
            >
              <Search
                size={12}
                className="text-white/45 transition-colors group-hover:text-accent-300"
                aria-hidden
              />
              Quick find
              <kbd className="hidden rounded border border-white/15 px-1 py-0.5 font-mono text-[9px] normal-case tracking-normal text-white/40 sm:inline">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => scrollToTop(reduced)}
              aria-label="Back to top"
              className="focus-ring group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-white"
            >
              Back to top
              <ArrowUp
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
