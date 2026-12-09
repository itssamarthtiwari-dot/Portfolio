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
    const shell: Point = { x: -1000, y: -1000 };
    let active = false;
    let hovering = false;
    let pressed = false;
    let hoverLabel = '';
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
      magneticTarget = target?.closest('a, button, summary, [role="button"], input, textarea, select, label, [data-cursor]') as HTMLElement | null;
      hovering = !!magneticTarget;

      if (!magneticTarget) {
        hoverLabel = '';
      } else {
        const customLabel = magneticTarget.getAttribute('data-cursor');
        const tag = magneticTarget.tagName.toLowerCase();
        hoverLabel = customLabel || (tag === 'a' ? 'OPEN' : 'CLICK');
      }
    };

    const leave = () => { active = false; magneticTarget = null; hovering = false; hoverLabel = ''; };
    const enter = () => { active = true; };
    const down = () => { pressed = true; };
    const up = () => { pressed = false; };

    const draw = () => {
      frame = requestAnimationFrame(draw);

      let shellTargetX = pointer.x;
      let shellTargetY = pointer.y;

      // The glass shell leans gently toward interactive targets, while the pinpoint
      // remains locked to the real pointer so the click position is always exact.
      if (magneticTarget?.isConnected) {
        const rect = magneticTarget.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - pointer.x;
        const dy = rect.top + rect.height / 2 - pointer.y;
        const distance = Math.hypot(dx, dy);
        const pull = Math.min(0.18, 12 / Math.max(distance, 1));
        shellTargetX += dx * pull;
        shellTargetY += dy * pull;
      }

      shell.x += (shellTargetX - shell.x) * (hovering ? 0.16 : 0.13);
      shell.y += (shellTargetY - shell.y) * (hovering ? 0.16 : 0.13);

      context.clearRect(0, 0, width, height);
      if (!active || pointer.x < -100) return;

      const x = shell.x;
      const y = shell.y;
      const scale = pressed ? 0.92 : 1;
      const size = (hovering ? 31 : 22) * scale;
      const dotX = pointer.x - x;
      const dotY = pointer.y - y;

      context.save();
      context.translate(x, y);

      // A soft, glass-like orb replaces the old aiming-reticle look.
      const glow = context.createRadialGradient(0, 0, 2, 0, 0, size + 13);
      glow.addColorStop(0, hovering ? 'rgba(73, 157, 218, 0.17)' : 'rgba(73, 157, 218, 0.12)');
      glow.addColorStop(0.68, 'rgba(112, 190, 232, 0.07)');
      glow.addColorStop(1, 'rgba(112, 190, 232, 0)');
      context.beginPath();
      context.arc(0, 0, size + 13, 0, Math.PI * 2);
      context.fillStyle = glow;
      context.fill();

      context.beginPath();
      context.arc(0, 0, size, 0, Math.PI * 2);
      context.fillStyle = hovering ? 'rgba(225, 243, 255, 0.46)' : 'rgba(231, 245, 255, 0.34)';
      context.fill();
      context.strokeStyle = hovering ? 'rgba(30, 111, 171, 0.68)' : 'rgba(45, 126, 184, 0.48)';
      context.lineWidth = hovering ? 1.25 : 1;
      context.stroke();

      // A subtle specular highlight gives the orb a polished, dimensional surface.
      context.beginPath();
      context.ellipse(-size * 0.22, -size * 0.28, size * 0.38, size * 0.19, -0.55, 0, Math.PI * 2);
      context.fillStyle = 'rgba(255, 255, 255, 0.56)';
      context.fill();

      // Contextual hover feedback: quiet label, no extra trails or ripple effects.
      if (hovering && hoverLabel) {
        context.fillStyle = 'rgba(18, 68, 108, 0.88)';
        context.font = '600 8px Inter, ui-sans-serif, system-ui, sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(hoverLabel.slice(0, 9), 0, 1);
      }

      // Exact pointer indicator stays at the true mouse coordinates.
      context.beginPath();
      context.arc(dotX, dotY, pressed ? 2.1 : 1.8, 0, Math.PI * 2);
      context.fillStyle = '#145A91';
      context.fill();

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
