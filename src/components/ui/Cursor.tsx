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
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
    let frame = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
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
      eased.x += (pointer.x - eased.x) * 0.12;
      eased.y += (pointer.y - eased.y) * 0.12;
      context.clearRect(0, 0, width, height);
      if (!active || eased.x < -100) return;

      const px = eased.x;
      const py = eased.y;
      const reach = Math.min(245, Math.max(170, width * 0.19));
      const strength = 1;
      context.save();
      context.globalCompositeOperation = 'screen';

      // Fine vertical flow lines bend gently around the pointer, like soft fabric.
      for (let i = -22; i <= 22; i++) {
        const baseX = px + i * 10.5;
        const distance = Math.abs(i) / 22;
        const alpha = (0.045 + (1 - distance) * 0.12) * strength;
        context.beginPath();
        for (let step = 0; step <= 34; step++) {
          const y = (height / 34) * step;
          const dy = (y - py) / 190;
          const across = i / 7.5;
          const pinch = Math.exp(-(dy * dy) * 0.75) * Math.exp(-(across * across) * 0.24);
          const wave = Math.sin(dy * 2.5 + across * 0.55) * pinch * (i < 0 ? -1 : 1);
          const x = baseX + wave * 34 + (i === 0 ? 0 : Math.sign(i) * pinch * 13);
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = 'rgba(105, 180, 239, ' + alpha + ')';
        context.lineWidth = distance < 0.25 ? 0.8 : 0.65;
        context.stroke();
      }

      // Two soft, interlocking eddies create the distinctive fluid-field centre.
      for (let side = -1; side <= 1; side += 2) {
        for (let ring = 0; ring < 6; ring++) {
          const rx = 12 + ring * 13;
          const ry = 18 + ring * 17;
          context.beginPath();
          context.ellipse(px + side * (15 + ring * 1.7), py, rx, ry, side * -0.08, 0, Math.PI * 2);
          context.strokeStyle = 'rgba(112, 188, 246, ' + (0.13 - ring * 0.014) + ')';
          context.lineWidth = 0.85;
          context.stroke();
        }
      }

      const glow = context.createRadialGradient(px, py, 0, px, py, reach);
      glow.addColorStop(0, 'rgba(173, 218, 255, 0.12)');
      glow.addColorStop(0.42, 'rgba(183, 222, 255, 0.055)');
      glow.addColorStop(1, 'rgba(220, 240, 255, 0)');
      context.fillStyle = glow;
      context.fillRect(px - reach, py - reach, reach * 2, reach * 2);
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
