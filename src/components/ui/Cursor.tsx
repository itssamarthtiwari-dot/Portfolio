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
    let velocityX = 0;
    let velocityY = 0;
    let rotation = 0;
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
      const previousX = pointer.x;
      const previousY = pointer.y;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      velocityX = pointer.x - previousX;
      velocityY = pointer.y - previousY;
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

      // Magnetic attraction is deliberately restrained and only affects the glass shell.
      if (magneticTarget?.isConnected) {
        const rect = magneticTarget.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - pointer.x;
        const dy = rect.top + rect.height / 2 - pointer.y;
        const distance = Math.hypot(dx, dy);
        const pull = Math.min(0.2, 15 / Math.max(distance, 1));
        shellTargetX += dx * pull;
        shellTargetY += dy * pull;
      }

      const previousShellX = shell.x;
      const previousShellY = shell.y;
      shell.x += (shellTargetX - shell.x) * (hovering ? 0.2 : 0.15);
      shell.y += (shellTargetY - shell.y) * (hovering ? 0.2 : 0.15);
      const moveX = shell.x - previousShellX;
      const moveY = shell.y - previousShellY;
      rotation += ((Math.max(-0.16, Math.min(0.16, moveX * 0.012)) - rotation) * 0.12);

      context.clearRect(0, 0, width, height);
      if (!active || pointer.x < -100) return;

      const x = shell.x;
      const y = shell.y;
      const scale = pressed ? 0.9 : hovering ? 1.06 : 1;
      const size = (hovering ? 24 : 18) * scale;
      const dotX = pointer.x - x;
      const dotY = pointer.y - y;

      context.save();
      context.translate(x, y);
      context.rotate(rotation);

      // Deep blue ambient bloom, kept tight so it reads as a cursor rather than a spotlight.
      const glow = context.createRadialGradient(0, 0, size * 0.35, 0, 0, size + 12);
      glow.addColorStop(0, hovering ? 'rgba(18, 74, 119, 0.22)' : 'rgba(18, 74, 119, 0.16)');
      glow.addColorStop(0.62, 'rgba(37, 119, 177, 0.11)');
      glow.addColorStop(1, 'rgba(37, 119, 177, 0)');
      context.beginPath();
      context.arc(0, 0, size + 12, 0, Math.PI * 2);
      context.fillStyle = glow;
      context.fill();

      // Darker tinted glass body with a cool blue edge.
      const glass = context.createLinearGradient(-size, -size, size, size);
      glass.addColorStop(0, hovering ? 'rgba(32, 91, 137, 0.88)' : 'rgba(28, 79, 119, 0.82)');
      glass.addColorStop(0.52, hovering ? 'rgba(16, 61, 99, 0.9)' : 'rgba(18, 67, 105, 0.86)');
      glass.addColorStop(1, 'rgba(8, 43, 75, 0.94)');
      context.beginPath();
      context.arc(0, 0, size, 0, Math.PI * 2);
      context.fillStyle = glass;
      context.shadowColor = 'rgba(16, 73, 117, 0.3)';
      context.shadowBlur = hovering ? 15 : 10;
      context.fill();
      context.shadowBlur = 0;
      context.strokeStyle = hovering ? 'rgba(130, 202, 247, 0.9)' : 'rgba(105, 179, 228, 0.78)';
      context.lineWidth = hovering ? 1.35 : 1.1;
      context.stroke();

      // Fine inner rim and moving reflection add depth without noisy decoration.
      context.beginPath();
      context.arc(0, 0, size - 3, -Math.PI * 0.82, Math.PI * 0.55);
      context.strokeStyle = 'rgba(211, 239, 255, 0.32)';
      context.lineWidth = 0.8;
      context.stroke();

      context.save();
      context.rotate(-rotation * 1.8);
      context.beginPath();
      context.ellipse(-size * 0.22, -size * 0.34, size * 0.36, size * 0.13, -0.35, 0, Math.PI * 2);
      context.fillStyle = 'rgba(221, 244, 255, 0.48)';
      context.shadowColor = 'rgba(175, 225, 255, 0.35)';
      context.shadowBlur = 5;
      context.fill();
      context.restore();

      // Hover state gets a quiet expanding outer ring and a crisp label.
      if (hovering) {
        context.beginPath();
        context.arc(0, 0, size + 5, 0, Math.PI * 2);
        context.strokeStyle = 'rgba(43, 126, 184, 0.42)';
        context.lineWidth = 0.9;
        context.stroke();

        if (hoverLabel) {
          context.fillStyle = 'rgba(241, 249, 255, 0.96)';
          context.font = '600 7px Inter, ui-sans-serif, system-ui, sans-serif';
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillText(hoverLabel.slice(0, 9), 0, 1);
        }
      }

      // Tiny point remains exactly on the real pointer for accurate clicking.
      context.beginPath();
      context.arc(dotX, dotY, pressed ? 2.4 : 2, 0, Math.PI * 2);
      context.fillStyle = '#D9F0FF';
      context.strokeStyle = 'rgba(8, 48, 78, 0.9)';
      context.lineWidth = 1;
      context.fill();
      context.stroke();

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
