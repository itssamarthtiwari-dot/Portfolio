import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

/* Minimal precision pointer with a true optical lens.
   The lens samples and transforms the pixels beneath it (backdrop-filter),
   while a soft lagging aura adds depth and a crisp difference dot keeps
   pointer accuracy. Contextual modes: link, text. */

type Mode = 'default' | 'link' | 'text';

interface CursorState {
  mode: Mode;
  label: string;
  visible: boolean;
  pressed: boolean;
}

const INITIAL: CursorState = { mode: 'default', label: '', visible: false, pressed: false };

function readTarget(el: Element | null): { mode: Mode; label: string } {
  if (!el) return { mode: 'default', label: '' };

  const labelled = el.closest<HTMLElement>('[data-cursor-label]');
  if (labelled) {
    return { mode: 'link', label: (labelled.dataset.cursorLabel || 'Explore').slice(0, 14) };
  }
  if (el.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) {
    return { mode: 'text', label: '' };
  }
  const interactive = el.closest('a, button, [role="button"], [data-cursor="link"]');
  if (interactive) {
    const href = interactive.getAttribute('href') ?? '';
    const external = interactive.getAttribute('target') === '_blank';
    return {
      mode: 'link',
      label: href.startsWith('mailto:') ? 'Write' : external ? 'Open' : '',
    };
  }
  return { mode: 'default', label: '' };
}

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>(INITIAL);
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || reduced) return;
    document.documentElement.classList.add('cursor-hidden');

    const pointer = { x: -100, y: -100 };
    const lensPos = { x: -100, y: -100 };
    const auraPos = { x: -100, y: -100 };
    let raf = 0;
    let lastSpotX = -1000;
    let lastSpotY = -1000;

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;

      if (dot.current) {
        dot.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }

      const next = readTarget(e.target as Element | null);
      setState((prev) => {
        if (prev.visible && prev.mode === next.mode && prev.label === next.label) return prev;
        return { ...prev, visible: true, mode: next.mode, label: next.label };
      });
    };

    const loop = () => {
      lensPos.x += (pointer.x - lensPos.x) * 0.24;
      lensPos.y += (pointer.y - lensPos.y) * 0.24;
      auraPos.x += (pointer.x - auraPos.x) * 0.075;
      auraPos.y += (pointer.y - auraPos.y) * 0.075;

      if (lens.current) {
        lens.current.style.transform = `translate3d(${lensPos.x}px, ${lensPos.y}px, 0) translate(-50%, -50%)`;
      }
      if (aura.current) {
        aura.current.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0) translate(-50%, -50%)`;
      }

      // Feed the page backdrop so its grid and light respond to the cursor too.
      if (Math.abs(lensPos.x - lastSpotX) > 1.4 || Math.abs(lensPos.y - lastSpotY) > 1.4) {
        const root = document.documentElement;
        root.style.setProperty('--cursor-x', `${lensPos.x}px`);
        root.style.setProperty('--cursor-y', `${lensPos.y}px`);
        lastSpotX = lensPos.x;
        lastSpotY = lensPos.y;
      }

      raf = requestAnimationFrame(loop);
    };

    const onLeave = () => setState((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    const onEnter = () => setState((prev) => (prev.visible ? prev : { ...prev, visible: true }));
    const onDown = () => setState((prev) => ({ ...prev, pressed: true }));
    const onUp = () => setState((prev) => (prev.pressed ? { ...prev, pressed: false } : prev));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('blur', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('cursor-hidden');
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isTouch, reduced]);

  if (isTouch || reduced || typeof document === 'undefined') return null;

  const isText = state.mode === 'text';
  const isLink = state.mode === 'link';
  const size = isText ? 2 : isLink ? (state.pressed ? 48 : 62) : state.pressed ? 26 : 36;
  const height = isText ? (state.pressed ? 22 : 30) : size;
  const radius = isText ? 2 : 9999;

  const lensStyle: CSSProperties = isText
    ? {
        width: size,
        height,
        borderRadius: radius,
        opacity: state.visible ? 1 : 0,
        background: '#C5F36B',
        boxShadow: '0 0 10px rgba(197,243,107,0.5)',
      }
    : {
        width: size,
        height,
        borderRadius: radius,
        opacity: state.visible ? 1 : 0,
        background:
          'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.2), rgba(197,243,107,0.07) 52%, rgba(20,33,61,0.12) 100%)',
        border: '1px solid rgba(197,243,107,0.72)',
        boxShadow:
          '0 0 0 1px rgba(20,33,61,0.32), inset 0 0 18px rgba(255,255,255,0.1), 0 8px 30px -10px rgba(20,33,61,0.4)',
        backdropFilter: isLink
          ? 'blur(2px) saturate(1.9) brightness(1.06)'
          : 'blur(3px) saturate(1.6) brightness(1.04)',
        WebkitBackdropFilter: isLink
          ? 'blur(2px) saturate(1.9) brightness(1.06)'
          : 'blur(3px) saturate(1.6) brightness(1.04)',
      };

  const overlay = (
    <>
      {/* soft ambient light on the page surface */}
      <div
        ref={aura}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] hidden will-change-transform md:block"
      >
        <div
          style={{ opacity: state.visible ? 1 : 0 }}
          className="h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,243,107,0.13),rgba(197,243,107,0.045)_46%,transparent_70%)] transition-opacity duration-700"
        />
      </div>

      {/* optical lens */}
      <div
        ref={lens}
        aria-hidden
        style={lensStyle}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center transition-[width,height,border-radius,opacity,box-shadow] duration-300 ease-out will-change-transform md:flex"
      >
        {!isText && (
          <span
            className={`select-none whitespace-nowrap rounded-full bg-[#14213D]/90 px-2 py-[3px] text-[8px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-opacity duration-200 ${
              isLink && state.label ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {state.label}
          </span>
        )}
      </div>

      {/* precision dot */}
      <div
        ref={dot}
        aria-hidden
        style={{ opacity: state.visible ? (isText ? 0 : 0.9) : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[101] hidden h-[4px] w-[4px] rounded-full bg-white mix-blend-difference transition-opacity duration-150 md:block"
      />
    </>
  );

  return createPortal(overlay, document.body);
}
