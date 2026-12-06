import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  CornerDownLeft,
  FolderKanban,
  Home,
  Mail,
  Quote,
  Radar,
  Route,
  Search,
  Send,
  Share2,
  UserRound,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import { CONTACT, NAV_LINKS } from '@/lib/data';
import { copyText, sharePage } from '@/lib/clipboard';
import { scrollToSection, scrollToTop } from '@/lib/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: 'Sections' | 'Actions';
  icon: LucideIcon;
  keywords: string;
  run: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const SECTION_META: Record<string, { icon: LucideIcon; hint: string; keywords: string }> = {
  home: { icon: Home, hint: 'Introduction', keywords: 'start hero top' },
  about: { icon: UserRound, hint: 'Who I am', keywords: 'me bio story' },
  projects: { icon: FolderKanban, hint: 'What I am building', keywords: 'work static apex builds' },
  focus: { icon: Radar, hint: 'Areas of attention', keywords: 'ai interests topics' },
  journey: { icon: Route, hint: 'The timeline', keywords: 'timeline path history' },
  philosophy: { icon: Quote, hint: 'How I think', keywords: 'principles beliefs' },
  contact: { icon: Mail, hint: 'Start a conversation', keywords: 'email reach out social' },
};

const EXTRA_SECTIONS = [
  { id: 'focus', label: 'Focus' },
  { id: 'philosophy', label: 'Philosophy' },
];

export default function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState<'idle' | 'shared' | 'copied'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  const shareTimer = useRef<number | undefined>(undefined);

  const goTo = useCallback(
    (id: string) => {
      onOpenChange(false);
      window.setTimeout(() => {
        scrollToSection(id, reduced);
      }, 90);
    },
    [onOpenChange, reduced],
  );

  const copyEmail = useCallback(async () => {
    const ok = await copyText(CONTACT.email);
    if (!ok) {
      window.location.href = `mailto:${CONTACT.email}`;
      onOpenChange(false);
      return;
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  }, [onOpenChange]);

  const shareSite = useCallback(async () => {
    const result = await sharePage();
    if (result === 'cancelled') return;
    if (result === 'failed') {
      onOpenChange(false);
      return;
    }
    setShared(result);
    window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => setShared('idle'), 2200);
  }, [onOpenChange]);

  const items = useMemo<PaletteItem[]>(() => {
    const sections = [
      ...NAV_LINKS.map((link) => ({
        id: link.id,
        label: link.label,
        meta: SECTION_META[link.id],
      })),
      ...EXTRA_SECTIONS.filter((extra) => !NAV_LINKS.some((link) => link.id === extra.id)).map((extra) => ({
        id: extra.id,
        label: extra.label,
        meta: SECTION_META[extra.id],
      })),
    ];

    const sectionItems: PaletteItem[] = sections.map(({ id, label, meta }) => ({
      id: `section-${id}`,
      label,
      hint: meta.hint,
      group: 'Sections',
      icon: meta.icon,
      keywords: `${label} ${meta.keywords}`.toLowerCase(),
      run: () => goTo(id),
    }));

    return [
      ...sectionItems,
      {
        id: 'action-copy',
        label: copied ? 'Email copied' : 'Copy email address',
        hint: copied ? 'Ready to paste' : CONTACT.email,
        group: 'Actions',
        icon: copied ? Check : Copy,
        keywords: 'copy clipboard mail email address',
        run: copyEmail,
      },
      {
        id: 'action-email',
        label: 'Email me',
        hint: 'Open mail app',
        group: 'Actions',
        icon: Send,
        keywords: 'compose mail write contact',
        run: () => {
          window.location.href = `mailto:${CONTACT.email}`;
          onOpenChange(false);
        },
      },
      {
        id: 'action-youtube',
        label: 'YouTube',
        hint: 'Opens in a new tab',
        group: 'Actions',
        icon: Youtube,
        keywords: 'channel video watch social',
        run: () => {
          const link = CONTACT.links.find((entry) => entry.label === 'YouTube');
          if (link) window.open(link.href, '_blank', 'noopener,noreferrer');
          onOpenChange(false);
        },
      },
      {
        id: 'action-share',
        label:
          shared === 'shared' ? 'Shared' : shared === 'copied' ? 'Link copied' : 'Share this page',
        hint: shared === 'idle' ? 'Copy link or open the share sheet' : 'Thanks for passing it on',
        group: 'Actions',
        icon: shared === 'idle' ? Share2 : Check,
        keywords: 'share link url copy clipboard send',
        run: shareSite,
      },
      {
        id: 'action-top',
        label: 'Back to top',
        hint: 'Scroll to the beginning',
        group: 'Actions',
        icon: ArrowUp,
        keywords: 'home top scroll up',
        run: () => {
          onOpenChange(false);
          window.setTimeout(() => {
            scrollToTop(reduced);
          }, 90);
        },
      },
    ];
  }, [copied, copyEmail, goTo, onOpenChange, reduced, shareSite, shared]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint} ${item.keywords}`.toLowerCase().includes(q));
  }, [items, query]);

  /* Reset the query and highlight each time the palette opens. */
  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const visible = (el: Element | null) =>
      el instanceof HTMLElement && el !== document.body && el.offsetParent !== null ? el : null;
    restoreRef.current =
      visible(document.activeElement) ??
      visible(document.querySelector('[aria-label="Open command palette"]')) ??
      visible(document.querySelector('[aria-label="Open menu"]'));
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      const previous = restoreRef.current;
      const target =
        previous && previous.isConnected && previous.offsetParent !== null && !panel?.contains(previous)
          ? previous
          : document.querySelector<HTMLElement>('[aria-label="Open command palette"]');
      const visibleTarget =
        target && target.offsetParent !== null
          ? target
          : document.querySelector<HTMLElement>('[aria-label="Open menu"]');
      visibleTarget?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => () => {
    window.clearTimeout(copyTimer.current);
    window.clearTimeout(shareTimer.current);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (activeIndex > filtered.length - 1) setActiveIndex(Math.max(0, filtered.length - 1));
  }, [activeIndex, filtered.length]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onOpenChange(false);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      filtered[activeIndex]?.run();
      return;
    }
    if (event.key === 'Tab') {
      const nodes = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>('input, [role="option"]') ?? [],
      ).filter((node) => node.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const activeItem = filtered[activeIndex];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          onKeyDown={handleKeyDown}
        >
          <div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-[6px]"
            onClick={() => onOpenChange(false)}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: reduced ? 0 : -14, scale: reduced ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : -10, scale: reduced ? 1 : 0.99 }}
            transition={{ duration: reduced ? 0 : 0.28, ease }}
            className="relative w-full max-w-[38rem] overflow-hidden rounded-[1.4rem] border border-white/15 bg-[linear-gradient(160deg,#0A2242_0%,#061627_46%,#04101F_100%)] text-white shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.04]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/50 to-transparent"
            />
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search size={17} className="shrink-0 text-white/45" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls="command-palette-list"
                aria-activedescendant={activeItem ? `command-${activeItem.id}` : undefined}
                aria-label="Search sections and actions"
                placeholder="Jump to a section or run an action…"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[15px] text-white placeholder:text-white/35 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="focus-ring shrink-0 rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 transition-colors hover:border-white/30 hover:text-white/80"
              >
                Esc
              </button>
            </div>

            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Results"
              className="no-scrollbar max-h-[52vh] overflow-y-auto overscroll-contain p-2"
            >
              {filtered.length === 0 && (
                <p className="px-4 py-12 text-center text-sm text-white/45">
                  No matches for{' '}
                  <span className="font-medium text-white/75">&ldquo;{query}&rdquo;</span>
                </p>
              )}

              {filtered.map((item, index) => {
                const Icon = item.icon;
                const isActive = index === activeIndex;
                const showGroup = index === 0 || filtered[index - 1].group !== item.group;
                return (
                  <div key={item.id}>
                    {showGroup && (
                      <p className="px-3 pb-1.5 pt-3 text-[9px] font-semibold uppercase tracking-[0.26em] text-white/35">
                        {item.group}
                      </p>
                    )}
                    <button
                      id={`command-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      tabIndex={-1}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={item.run}
                      className={`focus-ring group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-white/[0.09]' : 'hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isActive
                            ? 'border-accent-300/30 bg-accent-400/15 text-accent-200'
                            : 'border-white/10 bg-white/[0.04] text-white/50'
                        }`}
                      >
                        <Icon size={15} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-medium text-white/90">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-white/40">
                          {item.hint}
                        </span>
                      </span>
                      <CornerDownLeft
                        size={13}
                        aria-hidden
                        className={`shrink-0 text-white/35 transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-[10px] text-white/35">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-white/15 px-1 py-0.5 font-mono text-[9px] leading-none">
                    ↑
                  </kbd>
                  <kbd className="rounded border border-white/15 px-1 py-0.5 font-mono text-[9px] leading-none">
                    ↓
                  </kbd>
                  <span className="ml-1">navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-white/15 px-1 py-0.5 font-mono text-[9px] leading-none">
                    ↵
                  </kbd>
                  <span className="ml-1">select</span>
                </span>
              </span>
              <span className="font-serif text-xs italic text-white/30">samarthtiwari.com</span>
            </div>

            <p aria-live="polite" className="sr-only">
              {copied
                ? 'Email address copied to clipboard'
                : shared === 'copied'
                  ? 'Page link copied to clipboard'
                  : shared === 'shared'
                    ? 'Page shared'
                    : ''}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
