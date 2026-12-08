import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

type CursorMode = 'default' | 'interactive' | 'text';
type CursorState = { mode: CursorMode; visible: boolean; pressed: boolean };

export default function Cursor() {
  const pointer = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>({ mode: 'default', visible: false, pressed: false });
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || reduced) return;
    const root = document.documentElement;
    root.classList.add('cursor-hidden');
    const point = { x: -80, y: -80 };
    const follow = { x: -80, y: -80 };
    let angle = 0;
    let frame = 0;

    const move = (event: MouseEvent) => {
      point.x = event.clientX;
      point.y = event.clientY;
      if (pointer.current) pointer.current.style.transform = 'translate3d(' + point.x + 'px,' + point.y + 'px,0)';
      const target = event.target instanceof Element ? event.target : null;
      const interactive = !!target?.closest('a, button, [role="button"], [data-cursor="link"], [data-cursor-magnetic]');
      const textField = !!target?.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]');
      const mode: CursorMode = textField ? 'text' : interactive ? 'interactive' : 'default';
      setState((previous) => previous.visible && previous.mode === mode ? previous : { ...previous, visible: true, mode });
    };

    const animate = () => {
      const dx = point.x - follow.x;
      const dy = point.y - follow.y;
      follow.x += dx * 0.19;
      follow.y += dy * 0.19;
      if (Math.abs(dx) + Math.abs(dy) > 0.15) angle = Math.atan2(dy, dx) * (180 / Math.PI);
      if (trail.current) trail.current.style.transform = 'translate3d(' + follow.x + 'px,' + follow.y + 'px,0) rotate(' + angle + 'deg)';
      frame = requestAnimationFrame(animate);
    };

    const leave = () => setState((previous) => ({ ...previous, visible: false }));
    const enter = () => setState((previous) => ({ ...previous, visible: true }));
    const down = () => setState((previous) => ({ ...previous, pressed: true }));
    const up = () => setState((previous) => previous.pressed ? { ...previous, pressed: false } : previous);

    window.addEventListener('mousemove', move, { passive: true });
    root.addEventListener('mouseleave', leave);
    root.addEventListener('mouseenter', enter);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    window.addEventListener('blur', leave);
    frame = requestAnimationFrame(animate);
    return () => {
      root.classList.remove('cursor-hidden');
      window.removeEventListener('mousemove', move);
      root.removeEventListener('mouseleave', leave);
      root.removeEventListener('mouseenter', enter);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('blur', leave);
      cancelAnimationFrame(frame);
    };
  }, [isTouch, reduced]);

  if (isTouch || reduced || typeof document === 'undefined') return null;
  const active = state.mode === 'interactive';
  const text = state.mode === 'text';
  const classes = 'precision-cursor pointer-events-none fixed left-0 top-0 z-[100] hidden md:block' +
    (state.visible ? ' is-visible' : '') + (active ? ' is-active' : '') +
    (text ? ' is-text' : '') + (state.pressed ? ' is-pressed' : '');

  return createPortal(
    <>
      <div ref={trail} aria-hidden="true" className={'precision-cursor-trail pointer-events-none fixed left-0 top-0 z-[99] hidden md:block' + (state.visible && !text ? ' is-visible' : '')}>
        <span /><span /><span />
      </div>
      <div ref={pointer} aria-hidden="true" className={classes}>
        {active ? (
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M11 4H5v7M21 4h6v7M27 21v7h-6M11 28H5v-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
            <circle cx="16" cy="16" r="2.2" fill="#35A6D9" />
          </svg>
        ) : text ? (
          <span className="precision-text-caret" />
        ) : (
          <svg viewBox="0 0 26 34" aria-hidden="true">
            <path d="M2 2.1 23.5 21.3l-9.2.8-4.5 9.2L2 2.1Z" fill="#172B42" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m6.1 8.1 5.2 13.2 2.4-4.9 5.2-.5L6.1 8.1Z" fill="#75B9F2" />
          </svg>
        )}
      </div>
    </>,
    document.body,
  );
}
