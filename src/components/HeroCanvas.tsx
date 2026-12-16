import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface GridPulse {
  horizontal: boolean;
  lineIndex: number;
  pos: number;
  speed: number;
  length: number;
  hue: 'indigo' | 'cyan';
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const gridSize = 56;
    const mouse = { x: -9999, y: -9999 };

    const pulses: GridPulse[] = Array.from({ length: 14 }, (_, i) => ({
      horizontal: i % 2 === 0,
      lineIndex: Math.floor(Math.random() * 24) + 1,
      pos: Math.random() * 1400,
      speed: 1.1 + Math.random() * 1.4,
      length: 90 + Math.random() * 120,
      hue: i % 3 === 0 ? 'cyan' : 'indigo',
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle mouse-reactive grid intersection highlights
      if (mouse.x > -500 && mouse.y > -500) {
        const radius = 220;
        const startX = Math.max(0, Math.floor((mouse.x - radius) / gridSize) * gridSize);
        const endX = Math.min(width, mouse.x + radius);
        const startY = Math.max(0, Math.floor((mouse.y - radius) / gridSize) * gridSize);
        const endY = Math.min(height, mouse.y + radius);

        for (let x = startX; x <= endX; x += gridSize) {
          for (let y = startY; y <= endY; y += gridSize) {
            const dist = Math.hypot(x - mouse.x, y - mouse.y);
            if (dist < radius) {
              const alpha = (1 - dist / radius) * 0.45;
              ctx.fillStyle = `rgba(129, 140, 248, ${alpha})`;
              ctx.beginPath();
              ctx.arc(x, y, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Flowing architectural signal pulses along grid lines
      for (const p of pulses) {
        const color = p.hue === 'cyan' ? '34, 211, 238' : '129, 140, 248';
        if (p.horizontal) {
          const y = (p.lineIndex * gridSize) % Math.max(gridSize, height);
          const grad = ctx.createLinearGradient(p.pos - p.length, y, p.pos, y);
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(0.7, `rgba(${color}, 0.18)`);
          grad.addColorStop(1, `rgba(${color}, 0.55)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(p.pos - p.length, y);
          ctx.lineTo(p.pos, y);
          ctx.stroke();

          p.pos += p.speed;
          if (p.pos - p.length > width) {
            p.pos = -20;
            p.lineIndex = Math.floor(Math.random() * Math.max(4, Math.floor(height / gridSize)));
          }
        } else {
          const x = (p.lineIndex * gridSize) % Math.max(gridSize, width);
          const grad = ctx.createLinearGradient(x, p.pos - p.length, x, p.pos);
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(0.7, `rgba(${color}, 0.16)`);
          grad.addColorStop(1, `rgba(${color}, 0.48)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(x, p.pos - p.length);
          ctx.lineTo(x, p.pos);
          ctx.stroke();

          p.pos += p.speed;
          if (p.pos - p.length > height) {
            p.pos = -20;
            p.lineIndex = Math.floor(Math.random() * Math.max(4, Math.floor(width / gridSize)));
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
