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
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      active = true;
      const target = event.target as HTMLElement | null;
      magneticTarget = target?.closest('a, button, summary, [role="button"], input, textarea, select, label, [data-cursor]') as HTMLElement | null;
      hovering = !!magneticTarget;
      if (!magneticTarget) hoverLabel = '';
      else {
        const customLabel = magneticTarget.getAttribute('data-cursor');
        hoverLabel = customLabel || (magneticTarget.tagName.toLowerCase() === 'a' ? 'OPEN' : 'CLICK');
      }
    };

    const leave = () => { active = false; magneticTarget = null; hovering = false; hoverLabel = ''; };
    const enter = () => { active = true; };
    const down = () => { pressed = true; };
    const up = () => { pressed = false; };

    const draw = () => {
      frame = requestAnimationFrame(draw);
      let targetX = pointer.x;
      let targetY = pointer.y;

      if (magneticTarget?.isConnected) {
        const rect = magneticTarget.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - pointer.x;
        const dy = rect.top + rect.height / 2 - pointer.y;
        const distance = Math.hypot(dx, dy);
        const pull = Math.min(0.2, 15 / Math.max(distance, 1));
        targetX += dx * pull;
        targetY += dy * pull;
      }

      const oldX = shell.x;
      const oldY = shell.y;
      shell.x += (targetX - shell.x) * (hovering ? 0.2 : 0.15);
      shell.y += (targetY - shell.y) * (hovering ? 0.2 : 0.15);
      const movement = Math.hypot(shell.x - oldX, shell.y - oldY);
      rotation += ((Math.max(-0.12, Math.min(0.12, (shell.x - oldX) * 0.01)) - rotation) * 0.12);

      context.clearRect(0, 0, width, height);
      if (!active || pointer.x < -100) return;

      const x = shell.x;
      const y = shell.y;
      const radius = (hovering ? 25 : 21) * (pressed ? 0.93 : 1);
      const scale = hovering ? 1.04 : 1;
      const dotX = pointer.x - x;
      const dotY = pointer.y - y;

      context.save();
      context.translate(x, y);
      context.rotate(rotation);

      // Transparent glass centre: the page remains clearly visible through it.
      const wash = context.createRadialGradient(-radius * 0.25, -radius * 0.3, 1, 0, 0, radius);
      wash.addColorStop(0, 'rgba(224, 244, 255, 0.19)');
      wash.addColorStop(0.7, 'rgba(151, 207, 242, 0.09)');
      wash.addColorStop(1, 'rgba(86, 160, 211, 0.035)');
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fillStyle = wash;
      context.fill();

      // Keep the crisp darker blue outer rim as the main visual anchor.
      context.strokeStyle = hovering ? 'rgba(20, 91, 145, 0.92)' : 'rgba(24, 94, 148, 0.82)';
      context.lineWidth = hovering ? 1.8 : 1.55;
      context.shadowColor = 'rgba(30, 115, 177, 0.3)';
      context.shadowBlur = hovering ? 13 : 9;
      context.stroke();
      context.shadowBlur = 0;

      // Fine secondary rim gives the transparent lens a premium glass edge.
      context.beginPath();
      context.arc(0, 0, radius - 3, -Math.PI * 0.82, Math.PI * 0.58);
      context.strokeStyle = 'rgba(236, 249, 255, 0.62)';
      context.lineWidth = 0.85;
      context.stroke();

      // Four aiming marks with clear gaps: technical, but not a bulky crosshair.
      const inner = radius + 4;
      const outer = radius + (hovering ? 10 : 8);
      context.strokeStyle = 'rgba(24, 104, 163, 0.9)';
      context.lineWidth = 1.5;
      context.lineCap = 'round';
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        const a = angle + rotation * 0.35;
        context.beginPath();
        context.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        context.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        context.stroke();
      }

      // Small inner aiming ring and four subtle cardinal points.
      context.beginPath();
      context.arc(0, 0, radius * 0.43, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(27, 105, 162, 0.3)';
      context.lineWidth = 0.8;
      context.stroke();

      context.beginPath();
      context.arc(0, 0, 2.2, 0, Math.PI * 2);
      context.fillStyle = '#145A91';
      context.fill();

      // A soft glint shifts with movement, adding life without leaving a trail.
      context.beginPath();
      context.ellipse(-radius * 0.24, -radius * 0.34, radius * 0.28, radius * 0.09, -0.4, 0, Math.PI * 2);
      context.fillStyle = 'rgba(255, 255, 255, 0.72)';
      context.shadowColor = 'rgba(179, 225, 255, 0.55)';
      context.shadowBlur = 5 + Math.min(movement, 4);
      context.fill();
      context.shadowBlur = 0;

      if (hovering && hoverLabel) {
        context.fillStyle = 'rgba(17, 75, 119, 0.95)';
        context.font = '600 7px Inter, ui-sans-serif, system-ui, sans-serif';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(hoverLabel.slice(0, 9), 0, radius * 0.7);
      }

      // Pointer pinpoint remains exactly at the real mouse position.
      context.beginPath();
      context.arc(dotX, dotY, pressed ? 2.5 : 2, 0, Math.PI * 2);
      context.fillStyle = '#F4FBFF';
      context.strokeStyle = 'rgba(13, 72, 112, 0.95)';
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
