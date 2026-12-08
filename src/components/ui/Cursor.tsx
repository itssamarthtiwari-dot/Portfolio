import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

type Mode = 'default' | 'link' | 'text';
interface CursorState { mode: Mode; label: string; visible: boolean; pressed: boolean; }
const INITIAL: CursorState = { mode: 'default', label: '', visible: false, pressed: false };

function readTarget(el: Element | null): { mode: Mode; label: string } {
  if (!el) return { mode: 'default', label: '' };
  const labelled = el.closest<HTMLElement>('[data-cursor-label]');
  if (labelled) return { mode: 'link', label: (labelled.dataset.cursorLabel || 'Explore').slice(0, 14) };
  if (el.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) return { mode: 'text', label: '' };
  const interactive = el.closest('a, button, [role="button"], [data-cursor="link"], [data-cursor-magnetic]');
  if (interactive) {
    const href = interactive.getAttribute('href') ?? '';
    const external = interactive.getAttribute('target') === '_blank';
    return { mode: 'link', label: href.startsWith('mailto:') ? 'Write' : external ? 'Open' : 'Explore' };
  }
  return { mode: 'default', label: '' };
}

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const activeTarget = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<CursorState>(INITIAL);
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || reduced) return;
    const root = document.documentElement;
    root.classList.add('cursor-hidden');
    const pointer = { x: -100, y: -100 };
    const lensPos = { x: -100, y: -100 };
    const auraPos = { x: -100, y: -100 };
    let raf = 0;

    const resetTarget = () => {
      if (!activeTarget.current) return;
      activeTarget.current.style.setProperty('--magnetic-x', '0px');
      activeTarget.current.style.setProperty('--magnetic-y', '0px');
      activeTarget.current.classList.remove('magnetic-cursor-target');
      activeTarget.current = null;
    };

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;

      const el = e.target instanceof Element ? e.target : null;
      const next = readTarget(el);
      setState((prev) => prev.visible && prev.mode === next.mode && prev.label === next.label
        ? prev
        : { ...prev, visible: true, mode: next.mode, label: next.label });

      const target = el?.closest<HTMLElement>('a, button, [role="button"], [data-cursor-magnetic]');
      if (target && !target.matches(':disabled')) {
        if (activeTarget.current !== target) {
          resetTarget();
          activeTarget.current = target;
          target.classList.add('magnetic-cursor-target');
        }
        const rect = target.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        target.style.setProperty('--magnetic-x', `${Math.max(-6, Math.min(6, dx * 0.1))}px`);
        target.style.setProperty('--magnetic-y', `${Math.max(-6, Math.min(6, dy * 0.1))}px`);
      } else resetTarget();
    };

    const loop = () => {
      lensPos.x += (pointer.x - lensPos.x) * 0.24;
      lensPos.y += (pointer.y - lensPos.y) * 0.24;
      auraPos.x += (pointer.x - auraPos.x) * 0.065;
      auraPos.y += (pointer.y - auraPos.y) * 0.065;
      if (lens.current) lens.current.style.transform = `translate3d(${lensPos.x}px, ${lensPos.y}px, 0) translate(-50%, -50%)`;
      if (aura.current) aura.current.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const onLeave = () => { resetTarget(); setState((prev) => prev.visible ? { ...prev, visible: false } : prev); };
    const onDown = () => setState((prev) => ({ ...prev, pressed: true }));
    const onUp = () => setState((prev) => prev.pressed ? { ...prev, pressed: false } : prev);

    window.addEventListener('mousemove', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('blur', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      resetTarget();
      root.classList.remove('cursor-hidden');
      window.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isTouch, reduced]);

  if (isTouch || reduced || typeof document === 'undefined') return null;
  const isText = state.mode === 'text';
  const isLink = state.mode === 'link';
  const size = isText ? 2 : isLink ? (state.pressed ? 44 : 58) : state.pressed ? 22 : 30;
  const height = isText ? (state.pressed ? 22 : 30) : size;
  const lensStyle: CSSProperties = isText
    ? {
        width: size, height, borderRadius: 2, opacity: state.visible ? 1 : 0,
        background: '#164E87', boxShadow: '0 0 0 4px rgba(117,185,242,.16), 0 0 14px rgba(22,78,135,.45)',
      }
    : {
        width: size, height, borderRadius: 9999, opacity: state.visible ? 1 : 0,
        background: isLink ? 'rgba(22,78,135,.10)' : 'rgba(255,255,255,.18)',
        border: isLink ? '1px solid rgba(22,78,135,.9)' : '1px solid rgba(22,78,135,.58)',
        boxShadow: isLink
          ? '0 0 0 5px rgba(117,185,242,.13), inset 0 0 0 1px rgba(255,255,255,.75), 0 8px 24px rgba(22,78,135,.16)'
          : '0 0 0 4px rgba(117,185,242,.10), inset 0 0 0 1px rgba(255,255,255,.9), 0 5px 18px rgba(22,78,135,.12)',
        backdropFilter: 'blur(5px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(5px) saturate(1.5)',
      };

  return createPortal(
    <>
      <div ref={aura} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[99] hidden will-change-transform md:block">
        <div style={{ opacity: state.visible ? 1 : 0 }} className="h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(117,185,242,.11),rgba(22,78,135,.035)_48%,transparent_72%)] transition-opacity duration-500" />
      </div>
      <div ref={lens} aria-hidden style={lensStyle} className="pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center transition-[width,height,border-radius,opacity,background,box-shadow] duration-200 ease-out will-change-transform md:flex">
        {!isText && <span className={`select-none whitespace-nowrap rounded-full bg-[#172B42]/95 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[.16em] text-white shadow-sm transition-all duration-200 ${isLink && state.label ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>{state.label}</span>}
      </div>
      <div ref={dot} aria-hidden style={{ opacity: state.visible ? (isText ? 0 : 1) : 0 }} className="pointer-events-none fixed left-0 top-0 z-[101] hidden h-[5px] w-[5px] rounded-full bg-[#164E87] shadow-[0_0_0_2px_rgba(255,255,255,.9)] transition-opacity duration-100 md:block" />
    </>,
    document.body,
  );
}
