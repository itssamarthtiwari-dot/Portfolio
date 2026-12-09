import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useIsTouch, usePrefersReducedMotion } from '@/lib/hooks';

type Point = { x: number; y: number };

export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (isTouch || reduced) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const root = document.documentElement;
    root.classList.add('cursor-hidden');

    const pointer: Point = { x: -1000, y: -1000 };
    const eased: Point = { x: -1000, y: -1000 };
    let active = false;
    let hovering = false;
    let pressed = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    let frame = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const move = (event: MouseEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      active = true;
      const target = event.target as HTMLElement | null;
      hovering = !!target?.closest('a, button, summary, [role="button"], input, textarea, select, label');
    };
    const leave = () => { active = false; };
    const enter = () => { active = true; };
    const down = () => { pressed = true; };
    const up = () => { pressed = false; };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      eased.x += (pointer.x - eased.x) * 0.22;
      eased.y += (pointer.y - eased.y) * 0.22;
      context.clearRect(0, 0, width, height);
      if (!active || eased.x < -100) return;

      const x = eased.x;
      const y = eased.y;
      const radius = (hovering ? 10 : 7) * (pressed ? 0.86 : 1);
      const blue = hovering ? 'rgba(22, 78, 135, 0.82)' : 'rgba(22, 78, 135, 0.62)';

      context.save();
      context.translate(x, y);

      // A compact precision ring: no trails, ripples, or magnetic effects.
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.strokeStyle = blue;
      context.lineWidth = hovering ? 1.35 : 1.1;
      context.stroke();

      // Small center point keeps the aiming-inspired mark readable.
      context.beginPath();
      context.arc(0, 0, hovering ? 1.8 : 1.35, 0, Math.PI * 2);
      context.fillStyle = hovering ? '#164E87' : 'rgba(22, 78, 135, 0.72)';
      context.fill();

      // Four tiny separated ticks give the ring a precise instrument feel.
      if (!hovering) {
        const tickRadius = radius + 3.2;
        context.strokeStyle = 'rgba(117, 185, 242, 0.82)';
        context.lineWidth = 1;
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
          const start = tickRadius - 1.2;
          context.beginPath();
          context.moveTo(Math.cos(angle) * start, Math.sin(angle) * start);
          context.lineTo(Math.cos(angle) * tickRadius, Math.sin(angle) * tickRadius);
          context.stroke();
        }
      }

      context.restore();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    window.addEventListener('blur', leave);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    frame = requestAnimationFrame(draw);

    return () => {
      root.classList.remove('cursor-hidden');
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('blur', leave);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      cancelAnimationFrame(frame);
    };
  }, [isTouch, reduced]);

  if (isTouch || reduced || typeof document === 'undefined') return null;
  return createPortal(
    <canvas ref={canvasRef} aria-hidden="true" className="fluid-cursor-field pointer-events-none fixed inset-0 z-[99]" />,
    document.body,
  );
}
