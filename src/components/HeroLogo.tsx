import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LOGO_IMAGE } from '../utils/assets';

interface Particle {
  angle: number;
  radialOffset: number;
  speedAngle: number;
  speedRadial: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  isSpark: boolean;
  driftY: number;
}

export const HeroLogo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = (isSpark: boolean): Particle => ({
      angle: Math.random() * Math.PI * 2,
      radialOffset: isSpark ? 0.99 + Math.random() * 0.04 : 0.96 + Math.random() * 0.14,
      speedAngle: (Math.random() - 0.5) * (isSpark ? 0.008 : 0.0035),
      speedRadial: isSpark ? 0.0018 + Math.random() * 0.0022 : 0.0004 + Math.random() * 0.0007,
      size: isSpark ? 1.2 + Math.random() * 1.6 : 1.4 + Math.random() * 2.4,
      alpha: isSpark ? 0.85 : 0.35 + Math.random() * 0.4,
      life: Math.random() * (isSpark ? 70 : 160),
      maxLife: isSpark ? 55 + Math.random() * 45 : 140 + Math.random() * 110,
      isSpark,
      driftY: isSpark ? -0.32 - Math.random() * 0.25 : -0.08 - Math.random() * 0.12,
    });

    const particles: Particle[] = [
      ...Array.from({ length: 30 }, () => createParticle(false)),
      ...Array.from({ length: 10 }, () => createParticle(true)),
    ];

    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      // Logo circle occupies ~70% of the aura canvas diameter
      const logoRadius = Math.min(width, height) * 0.352;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Soft breathing outer golden halo
      const pulse = 0.85 + Math.sin(time * 1.6) * 0.15;
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        logoRadius * 0.88,
        cx,
        cy,
        logoRadius * 1.42
      );
      haloGrad.addColorStop(0, 'rgba(242, 181, 43, 0)');
      haloGrad.addColorStop(0.24, `rgba(242, 181, 43, ${0.26 * pulse})`);
      haloGrad.addColorStop(0.5, `rgba(217, 154, 22, ${0.14 * pulse})`);
      haloGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');

      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, logoRadius * 1.42, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle rotating volumetric light rays around outer edge
      const rayCount = 12;
      for (let i = 0; i < rayCount; i++) {
        const baseAngle = (i / rayCount) * Math.PI * 2 + time * 0.08;
        const rayAlpha = 0.032 + Math.sin(time * 1.2 + i * 1.7) * 0.018;
        const rayLen = logoRadius * (1.28 + Math.sin(time * 0.9 + i) * 0.08);
        const spread = 0.11;

        const rayGrad = ctx.createRadialGradient(cx, cy, logoRadius * 0.94, cx, cy, rayLen);
        rayGrad.addColorStop(0, `rgba(255, 224, 138, ${rayAlpha})`);
        rayGrad.addColorStop(0.55, `rgba(242, 181, 43, ${rayAlpha * 0.55})`);
        rayGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');

        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(
          cx + Math.cos(baseAngle - spread) * logoRadius * 0.92,
          cy + Math.sin(baseAngle - spread) * logoRadius * 0.92
        );
        ctx.lineTo(
          cx + Math.cos(baseAngle - spread * 1.9) * rayLen,
          cy + Math.sin(baseAngle - spread * 1.9) * rayLen
        );
        ctx.lineTo(
          cx + Math.cos(baseAngle + spread * 1.9) * rayLen,
          cy + Math.sin(baseAngle + spread * 1.9) * rayLen
        );
        ctx.lineTo(
          cx + Math.cos(baseAngle + spread) * logoRadius * 0.92,
          cy + Math.sin(baseAngle + spread) * logoRadius * 0.92
        );
        ctx.closePath();
        ctx.fill();
      }

      // 3. Restrained, realistic outer-perimeter golden flame-like energy wisps
      const wispCount = 34;
      for (let i = 0; i < wispCount; i++) {
        const theta = (i / wispCount) * Math.PI * 2 + Math.sin(time * 0.7 + i) * 0.03;
        const flicker =
          Math.sin(time * 3.1 + i * 1.9) * 0.5 +
          Math.sin(time * 5.3 - i * 2.3) * 0.3 +
          0.2;
        const wispRadius = logoRadius * (0.985 + Math.max(0, flicker) * 0.045);
        const wx = cx + Math.cos(theta) * wispRadius;
        const wy = cy + Math.sin(theta) * wispRadius - Math.max(0, flicker) * 4;
        const wispSize = logoRadius * (0.095 + Math.max(0, flicker) * 0.04);

        const wispGrad = ctx.createRadialGradient(wx, wy, 0, wx, wy, wispSize);
        wispGrad.addColorStop(0, `rgba(255, 240, 185, ${0.14 + Math.max(0, flicker) * 0.1})`);
        wispGrad.addColorStop(0.45, `rgba(242, 181, 43, ${0.12 + Math.max(0, flicker) * 0.08})`);
        wispGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');

        ctx.fillStyle = wispGrad;
        ctx.beginPath();
        ctx.arc(wx, wy, wispSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Orbiting golden particles & occasional sparks around outer perimeter
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;
        p.angle += p.speedAngle;
        p.radialOffset += p.speedRadial;

        if (p.life >= p.maxLife || p.radialOffset > 1.35) {
          particles[i] = createParticle(p.isSpark);
          particles[i].life = 0;
          continue;
        }

        const progress = p.life / p.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const r = logoRadius * p.radialOffset;
        const px = cx + Math.cos(p.angle) * r;
        const py = cy + Math.sin(p.angle) * r + p.life * p.driftY;

        const currentAlpha = p.alpha * fade;
        const radius = p.size * (p.isSpark ? 1.6 : 2.1);

        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, radius);
        if (p.isSpark) {
          pGrad.addColorStop(0, `rgba(255, 250, 224, ${currentAlpha})`);
          pGrad.addColorStop(0.4, `rgba(242, 181, 43, ${currentAlpha * 0.85})`);
          pGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');
        } else {
          pGrad.addColorStop(0, `rgba(242, 181, 43, ${currentAlpha})`);
          pGrad.addColorStop(0.5, `rgba(217, 154, 22, ${currentAlpha * 0.5})`);
          pGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');
        }

        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[410px] lg:h-[410px] xl:w-[465px] xl:h-[465px] select-none"
    >
      {/* Ambient golden reflection floor glow beneath the floating emblem */}
      <div
        aria-hidden="true"
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[72%] h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,181,43,0.42)_0%,rgba(217,154,22,0.16)_48%,transparent_75%)] blur-md pointer-events-none"
      />

      {/* Soft CSS golden aura + heat shimmer layer */}
      <div
        aria-hidden="true"
        className="animate-glow-pulse absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,181,43,0.34)_48%,rgba(217,154,22,0.16)_68%,transparent_76%)] blur-xl pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="animate-heat-shimmer absolute inset-[12%] rounded-full border border-[#F2B52B]/25 blur-[2px] pointer-events-none"
      />

      {/* 60fps outer-perimeter fire/light/particle aura canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute -inset-[12%] w-[124%] h-[124%] pointer-events-none z-0"
      />

      {/* Sharp, undistorted 3D Crest Logo */}
      <div className="animate-logo-float relative z-10 w-[84%] h-[84%] rounded-full p-[3px] bg-gradient-to-br from-[#F2B52B]/75 via-[#D99A16]/45 to-[#061D49]/35 shadow-[0_26px_60px_rgba(6,29,73,0.38),0_0_38px_rgba(242,181,43,0.28)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-white relative">
          {LOGO_IMAGE && (
            <img
              src={LOGO_IMAGE}
              alt="Al Qaim Traders — A Project of Al Qaim Doors Factory"
              className="w-full h-full object-cover rounded-full scale-[1.022]"
            />
          )}
          {/* Subtle luxury glass edge highlight on outer rim only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/35"
          />
        </div>
      </div>
    </motion.div>
  );
};
