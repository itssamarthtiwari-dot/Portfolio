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
    let magneticTarget: HTMLElement | null = null;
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
      magneticTarget = target?.closest('a, button, summary, [role="button"], input, textarea, select, label') as HTMLElement | null;
      hovering = !!magneticTarget;
    };
    const leave = () => { active = false; magneticTarget = null; };
    const enter = () => { active = true; };
    const down = () => { pressed = true; };
    const up = () => { pressed = false; };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      let targetX = pointer.x;
      let targetY = pointer.y;

      // A gentle magnetic bias toward interactive elements; the real pointer is untouched.
      if (magneticTarget?.isConnected) {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        targetX += (centerX - pointer.x) * 0.14;
        targetY += (centerY - pointer.y) * 0.14;
      }

      eased.x += (targetX - eased.x) * (hovering ? 0.25 : 0.2);
      eased.y += (targetY - eased.y) * (hovering ? 0.25 : 0.2);
      context.clearRect(0, 0, width, height);
      if (!active || eased.x < -100) return;

      const x = eased.x;
      const y = eased.y;
      const radius = (hovering ? 18 : 13) * (pressed ? 0.9 : 1);
      const blue = hovering ? 'rgba(22, 78, 135, 0.95)' : 'rgba(22, 78, 135, 0.76)';

      context.save();
      context.translate(x, y);

      // Soft halo adds depth without a trail or ripple.
      context.beginPath();
      context.arc(0, 0, radius + 5, 0, Math.PI * 2);
      context.strokeStyle = hovering ? 'rgba(91, 164, 224, 0.18)' : 'rgba(91, 164, 224, 0.12)';
      context.lineWidth = 3;
      context.stroke();

      // Main precision ring.
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.strokeStyle = blue;
      context.lineWidth = hovering ? 1.6 : 1.35;
      context.stroke();

      // Four separated aiming brackets.
      const inner = radius + 4;
      const outer = radius + (hovering ? 9 : 7);
      context.strokeStyle = hovering ? 'rgba(54, 139, 211, 0.95)' : 'rgba(80, 157, 221, 0.82)';
      context.lineWidth = 1.35;
      context.lineCap = 'round';
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        context.beginPath();
        context.moveTo(cos * inner, sin * inner);
        context.lineTo(cos * outer, sin * outer);
        context.stroke();
      }

      // Center dot and fine inner ring create a crisp instrument-like finish.
      context.beginPath();
      context.arc(0, 0, hovering ? 2.4 : 2, 0, Math.PI * 2);
      context.fillStyle = '#164E87';
      context.fill();

      if (hovering) {
        context.beginPath();
        context.arc(0, 0, radius - 4, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(22, 78, 135, 0.2)';
        context.lineWidth = 0.8;
        context.stroke();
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
