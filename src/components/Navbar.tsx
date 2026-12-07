import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { CONTACT, NAV_LINKS } from '@/lib/data';
import { scrollToSection } from '@/lib/navigation';
import { useActiveSection, useDarkSectionAt, usePrefersReducedMotion, useScrolled } from '@/lib/hooks';

const IDS = NAV_LINKS.map((l) => l.id);
const SECTION_IDS = [...IDS, 'focus', 'philosophy'];

export default function Navbar({ onOpenCommandPalette }: { onOpenCommandPalette: () => void }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const scrolled = useScrolled(40);
  const active = useActiveSection(SECTION_IDS);
  const darkSection = useDarkSectionAt(70);
  const reduced = usePrefersReducedMotion();
  const solid = scrolled || open;
  const onDark = !solid || (darkSection && !open);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>('a[href], button')?.focus();
    }, 60);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const items: HTMLElement[] = [];
      if (toggleRef.current) items.push(toggleRef.current);
      menuRef.current?.querySelectorAll<HTMLElement>('a[href], button').forEach((el) => items.push(el));
      if (items.length === 0) return;
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? index <= 0
          ? items.length - 1
          : index - 1
        : index === -1 || index === items.length - 1
          ? 0
          : index + 1;
      e.preventDefault();
      items[next].focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goTo = (id: string) => {
    const wasOpen = open;
    setOpen(false);
    // Wait for the menu's scroll lock to be released before scrolling.
    window.setTimeout(() => {
      scrollToSection(id, reduced);
      if (wasOpen) toggleRef.current?.focus({ preventScroll: true });
    }, 90);
  };

  const openPalette = () => {
    setOpen(false);
    onOpenCommandPalette();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-pad mx-auto w-full max-w-[110rem] pt-3 sm:pt-4">
        <div
          className={`relative flex h-16 items-center justify-between gap-4 rounded-full border px-2.5 pl-4 transition-all duration-500 sm:h-[4.5rem] sm:gap-6 sm:px-3 sm:pl-5 ${
            solid
              ? onDark
                ? 'border-white/[0.12] bg-ink-950/80 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl'
                : 'border-ink-900/[0.08] bg-white/80 shadow-[0_20px_50px_-26px_rgba(8,27,51,0.5)] backdrop-blur-xl'
              : 'border-white/[0.1] bg-white/[0.05] shadow-[0_20px_50px_-34px_rgba(0,0,0,0.65)] backdrop-blur-md'
          }`}
        >
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
              onDark ? 'via-white/30' : 'via-accent-500/25'
            }`}
          />
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-16 bottom-0 h-px bg-gradient-to-r from-transparent to-transparent ${
              onDark ? 'via-teal-300/20' : 'via-teal-500/20'
            }`}
          />
        <button
          type="button"
          onClick={() => goTo('home')}
          className="focus-ring group flex shrink-0 items-center gap-2.5 rounded-xl sm:gap-3.5"
        >
          <BrandMark />
          <span
            aria-hidden
            className={`hidden h-7 w-px bg-gradient-to-b from-transparent to-transparent sm:block ${
              onDark ? 'via-white/25' : 'via-ink-900/15'
            }`}
          />
          <span className="flex flex-col items-start leading-none">
            <span
              className={`font-display text-[14px] font-semibold tracking-[0.005em] transition-colors sm:text-[15.5px] ${
                onDark ? 'text-white' : 'text-ink-900'
              }`}
            >
              samarthtiwari.com{' '}
              <span
                className={`inline-block font-serif text-[1.18em] font-normal italic leading-none tracking-[-0.01em] ${
                  onDark ? 'text-gradient-dark' : 'text-gradient'
                }`}
              >
                Tiwari
              </span>
            </span>
            <span
              className={`mt-1.5 flex items-center gap-1.5 text-[8.5px] font-medium uppercase tracking-[0.26em] transition-colors sm:text-[9px] ${
                onDark ? 'text-white/55 group-hover:text-white/75' : 'text-slate group-hover:text-ink-700'
              }`}
            >
              AI
              <span aria-hidden className={onDark ? 'text-teal-300/80' : 'text-teal-600/80'}>
                ·
              </span>
              Builder
            </span>
          </span>
        </button>

        <ul
          className={`hidden items-center rounded-full border p-1 backdrop-blur-md transition-colors duration-500 md:flex ${
            onDark
              ? 'border-white/15 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
              : 'border-ink-900/[0.07] bg-ink-900/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => goTo(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`focus-ring group relative rounded-full px-3.5 py-2 text-[12.5px] font-medium tracking-wide transition-colors duration-300 xl:px-4 ${
                  active === link.id
                    ? onDark
                      ? 'text-white'
                      : 'text-ink-900'
                    : onDark
                      ? 'text-white/65 hover:bg-white/[0.06] hover:text-white'
                      : 'text-slate hover:bg-ink-900/[0.04] hover:text-ink-900'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={`absolute inset-0 rounded-full border ${
                      onDark
                        ? 'border-white/20 bg-white/[0.16] shadow-[0_8px_24px_-16px_rgba(255,255,255,0.5)]'
                        : 'border-ink-900/[0.08] bg-white shadow-[0_8px_20px_-12px_rgba(8,27,51,0.35)]'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            </li>
          ))}
          <li
            aria-hidden
            className={`mx-1 h-4 w-px ${onDark ? 'bg-white/15' : 'bg-ink-900/10'}`}
          />
          <li>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              aria-keyshortcuts="Control+K Meta+K"
              title="Search and jump — Ctrl K"
              className={`focus-ring flex items-center gap-1.5 rounded-full py-2 pl-2.5 pr-2 text-[11px] font-medium transition-colors duration-300 ${
                onDark
                  ? 'text-white/55 hover:bg-white/[0.06] hover:text-white'
                  : 'text-slate hover:bg-ink-900/[0.04] hover:text-ink-900'
              }`}
            >
              <Search size={13} aria-hidden />
              <span className="hidden xl:inline">Find</span>
              <kbd
                className={`hidden rounded-[5px] border px-1 py-px font-mono text-[9px] leading-none lg:inline ${
                  onDark ? 'border-white/20 text-white/50' : 'border-ink-900/15 text-slate'
                }`}
              >
                ⌘K
              </kbd>
            </button>
          </li>
        </ul>

        <div className="hidden shrink-0 items-center gap-4 min-[880px]:flex">
          <span
            className={`hidden items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.26em] transition-colors lg:flex ${
              onDark ? 'text-white/65' : 'text-slate'
            }`}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-400" />
            </span>
            Online
          </span>
          <span
            className={`inline-flex rounded-full p-px transition-colors duration-500 ${
              onDark
                ? 'bg-gradient-to-r from-white/45 via-white/20 to-white/45'
                : 'bg-gradient-to-r from-accent-500/60 via-accent-400/35 to-teal-400/60'
            }`}
          >
            <button
              type="button"
              onClick={() => goTo('contact')}
              className={`focus-ring group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                onDark
                  ? 'bg-white text-ink-900 hover:bg-ice'
                  : 'bg-ink-900 text-white hover:bg-ink-800'
              }`}
            >
              Let's talk
              <ArrowUpRight
                size={14}
                className={`transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                  onDark ? 'text-accent-600' : 'text-accent-300'
                }`}
                aria-hidden
              />
            </button>
          </span>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`focus-ring flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
            onDark
              ? 'border-white/20 bg-white/10 text-white'
              : 'border-ink-900/15 bg-white/70 text-ink-900'
          }`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="section-pad mx-auto w-full max-w-[110rem] md:hidden"
          >
            <div className="mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[1.75rem] border border-ink-900/10 bg-cloud/95 shadow-[0_30px_80px_-30px_rgba(8,27,51,0.45)] backdrop-blur-xl">
              <div className="px-6 pt-5 sm:px-8">
                <button
                  type="button"
                  onClick={openPalette}
                  className="focus-ring flex w-full items-center gap-3 rounded-xl border border-ink-900/10 bg-white/70 px-4 py-3 text-left text-sm text-slate transition-colors hover:border-accent-500/30 hover:text-ink-900"
                >
                  <Search size={15} className="text-accent-500" aria-hidden />
                  <span className="flex-1">Quick find</span>
                  <span className="rounded border border-ink-900/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate/70">
                    ⌘K
                  </span>
                </button>
              </div>
              <ul className="flex flex-col px-6 pt-3 sm:px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                >
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    className="focus-ring group flex w-full items-center justify-between border-b border-ink-900/[0.08] py-4 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] font-medium tabular-nums tracking-[0.18em] text-accent-500/70">
                        0{i + 1}
                      </span>
                      <span
                        className={`font-display text-[1.75rem] font-semibold leading-none transition-colors ${
                          active === link.id ? 'text-ink-900' : 'text-slate group-hover:text-ink-900'
                        }`}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-ink-900/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500"
                      aria-hidden
                    />
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 px-6 pb-8 pt-7 sm:px-8">
              <a
                href={`mailto:${CONTACT.email}`}
                className="focus-ring inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-ink-900"
              >
                <span className="h-px w-6 bg-accent-500" aria-hidden />
                {CONTACT.email}
              </a>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate/70">
                AI · Technology · Entrepreneurship
              </p>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
