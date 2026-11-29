import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export const DarkAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: 30 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.06 - Math.random() * 0.12,
      alpha: 0.12 + Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        const twinkle = 0.55 + 0.45 * Math.sin(tick * 1.4 + p.phase);
        ctx.fillStyle = `rgba(242, 181, 43, ${p.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep Navy to Charcoal Atmospheric Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(10, 30, 61, 0.95) 0%, rgba(7, 21, 43, 0.98) 45%, #050B16 100%)',
        }}
      />

      {/* Subtle Gold Ambient Glows */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(217, 154, 22, 0.28) 0%, rgba(242, 181, 43, 0.06) 50%, transparent 75%)',
        }}
      />

      <div
        className="absolute bottom-[-140px] right-[-100px] w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 154, 22, 0.22) 0%, transparent 70%)',
        }}
      />

      {/* Architectural Diagonal Light Rays */}
      <div
        className="absolute -top-40 left-[12%] w-[360px] h-[900px] rotate-[22deg] opacity-[0.07]"
        style={{
          background:
            'linear-gradient(180deg, rgba(242, 181, 43, 0.7) 0%, rgba(242, 181, 43, 0.12) 48%, transparent 82%)',
        }}
      />
      <div
        className="absolute -top-40 right-[18%] w-[260px] h-[820px] -rotate-[18deg] opacity-[0.05]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(217, 154, 22, 0.14) 45%, transparent 80%)',
        }}
      />

      {/* Fine Architectural Hairline Grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(242, 181, 43, 0.5) 1px, transparent 1px)',
          backgroundSize: '180px 100%',
        }}
      />

      {/* Floating Gold Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
