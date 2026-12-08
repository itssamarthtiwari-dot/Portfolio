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
      const radius = 13;

      context.save();
      context.globalCompositeOperation = 'multiply';

      // Fine vertical strands are gently pulled into the cursor's circular field.
      const spacing = 13;
      const first = Math.max(0, Math.floor((px - influence) / spacing));
      const last = Math.min(Math.ceil(width / spacing), Math.ceil((px + influence) / spacing));
      for (let column = first; column <= last; column++) {
        const baseX = column * spacing;
        context.beginPath();
        for (let step = 0; step <= 48; step++) {
          const y = (height / 48) * step;
          const dx = baseX - px;
          const dy = y - py;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const falloff = Math.exp(-Math.pow(distance / influence, 2) * 2.1);
          const pull = Math.exp(-Math.pow(distance / 72, 2));
          const direction = dx === 0 ? 0 : -Math.sign(dx);
          const x = baseX + direction * falloff * 17 - dx * pull * 0.23;
          const bend = Math.exp(-Math.pow(dy / 125, 2)) * falloff;
          const warpedX = x + direction * bend * 12;
          if (step === 0) context.moveTo(warpedX, y);
          else context.lineTo(warpedX, y);
        }
        const distanceFromCenter = Math.abs(baseX - px) / influence;
        context.strokeStyle = 'rgba(91, 166, 226, ' + (0.025 + (1 - distanceFromCenter) * 0.105) + ')';
        context.lineWidth = 0.8;
        context.stroke();
      }

      // One clean circular cursor, with quiet concentric contours.
      for (let ring = 0; ring < 3; ring++) {
        const r = radius + ring * 7;
        context.beginPath();
        context.arc(px, py, r, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(70, 151, 218, ' + (0.34 - ring * 0.085) + ')';
        context.lineWidth = ring === 0 ? 1.1 : 0.7;
        context.stroke();
      }

      // Fine targeting ticks and a tiny centre point keep the reticle precise.
      context.strokeStyle = 'rgba(55, 137, 207, 0.62)';
      context.lineWidth = 0.9;
      const tickInner = radius + 10;
      const tickOuter = radius + 15;
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        const x1 = px + Math.cos(angle) * tickInner;
        const y1 = py + Math.sin(angle) * tickInner;
        const x2 = px + Math.cos(angle) * tickOuter;
        const y2 = py + Math.sin(angle) * tickOuter;
        context.beginPath();
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.stroke();
      }
      context.beginPath();
      context.arc(px, py, 1.5, 0, Math.PI * 2);
      context.fillStyle = 'rgba(55, 137, 207, 0.72)';
      context.fill();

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
