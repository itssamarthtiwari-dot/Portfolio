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
    };
    const leave = () => { active = false; };
    const enter = () => { active = true; };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      eased.x += (pointer.x - eased.x) * 0.16;
      eased.y += (pointer.y - eased.y) * 0.16;
      context.clearRect(0, 0, width, height);
      if (!active || eased.x < -100) return;

      const px = eased.x;
      const py = eased.y;
      const influence = 138;
      const radius = 8;

      context.save();
      context.globalCompositeOperation = 'multiply';

      // One clean circular cursor, with quiet concentric contours.
      for (let ring = 0; ring < 2; ring++) {
        const r = radius + ring * 5;
        context.beginPath();
        context.arc(px, py, r, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(70, 151, 218, ' + (0.3 - ring * 0.09) + ')';
        context.lineWidth = ring === 0 ? 1.1 : 0.7;
        context.stroke();
      }

      const glow = context.createRadialGradient(px, py, 0, px, py, influence);
      glow.addColorStop(0, 'rgba(169, 213, 250, 0.16)');
      glow.addColorStop(0.32, 'rgba(185, 222, 250, 0.075)');
      glow.addColorStop(1, 'rgba(220, 240, 255, 0)');
      context.fillStyle = glow;
      context.fillRect(px - influence, py - influence, influence * 2, influence * 2);
      context.restore();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('blur', leave);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    frame = requestAnimationFrame(draw);

    return () => {
      root.classList.remove('cursor-hidden');
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', move);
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
