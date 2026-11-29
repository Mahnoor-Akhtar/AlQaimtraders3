import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LOGO_IMAGE } from '../utils/assets';

interface SplashScreenProps {
  onComplete: () => void;
}

interface WireFilament {
  startAngle: number;
  endAngle: number;
  orbitRadiusFactor: number;
  approachStartFactor: number;
  delay: number;
  duration: number;
  width: number;
  direction: 1 | -1;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

interface DustParticle {
  xFrac: number;
  yFrac: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

const TOTAL_DURATION_MS = 3000;
const FADE_START_MS = 2600;

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'intro' | 'reveal' | 'fade'>('intro');

  // Manage exact 3-second phase lifecycle & clean unmount
  useEffect(() => {
    const revealTimer = window.setTimeout(() => {
      setPhase('reveal');
    }, prefersReducedMotion ? 150 : 1380);

    const fadeTimer = window.setTimeout(() => {
      setPhase('fade');
    }, FADE_START_MS);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, TOTAL_DURATION_MS);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  // 60 FPS Wire-Burst / Energy Reveal + Perimeter Glow Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Thin metallic golden wire filaments forming around the circular emblem silhouette
    const filaments: WireFilament[] = Array.from({ length: 18 }, (_, i) => ({
      startAngle: (i / 18) * Math.PI * 2 + (i % 2 === 0 ? 0.12 : -0.18),
      endAngle: (i / 18) * Math.PI * 2 + Math.PI * (0.95 + (i % 3) * 0.35),
      orbitRadiusFactor: 0.985 + ((i % 5) - 2) * 0.022,
      approachStartFactor: 2.35 + (i % 4) * 0.38,
      delay: (i % 6) * 0.075,
      duration: 0.95 + (i % 4) * 0.12,
      width: i % 3 === 0 ? 1.55 : 0.95,
      direction: i % 2 === 0 ? 1 : -1,
    }));

    // Background atmospheric golden dust motes
    const dust: DustParticle[] = Array.from({ length: 36 }, () => ({
      xFrac: Math.random(),
      yFrac: Math.random(),
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.06 - Math.random() * 0.12,
      size: 0.8 + Math.random() * 1.7,
      alpha: 0.18 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
    }));

    const sparks: Spark[] = [];
    let lastSparkSpawn = 0;
    const startTime = performance.now();

    const getLogoRadius = () => {
      const minDim = Math.min(width, height);
      if (width < 640) return Math.min(115, Math.max(92, minDim * 0.25));
      if (width < 1024) return Math.min(142, Math.max(116, minDim * 0.22));
      return Math.min(172, Math.max(134, minDim * 0.195));
    };

    const spawnSpark = (x: number, y: number) => {
      if (sparks.length > 48) return;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 1.3;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.3,
        life: 0,
        maxLife: 20 + Math.random() * 24,
        size: 1.0 + Math.random() * 1.4,
      });
    };

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const render = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      if (elapsedSec > 3.1) return;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 - (width < 640 ? 18 : 22);
      const logoRadius = getLogoRadius();

      // Master opacity envelope (smoothly dims during 2.6s -> 3.0s fade-out)
      const masterAlpha =
        elapsedSec < 2.55
          ? 1
          : Math.max(0, 1 - (elapsedSec - 2.55) / 0.42);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Subtle background atmospheric dust & soft golden rays
      const dustFadeIn = Math.min(1, elapsedSec / 0.45);
      for (const d of dust) {
        d.xFrac = (d.xFrac + d.vx / Math.max(width, 600) + 1) % 1;
        d.yFrac = (d.yFrac + d.vy / Math.max(height, 600) + 1) % 1;
        const px = d.xFrac * width;
        const py = d.yFrac * height;
        const twinkle = 0.55 + 0.45 * Math.sin(elapsedSec * 2.1 + d.phase);
        const a = d.alpha * twinkle * dustFadeIn * masterAlpha;

        ctx.fillStyle = `rgba(242, 181, 43, ${a})`;
        ctx.beginPath();
        ctx.arc(px, py, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft cinematic light rays emerging behind center from 1.2s onward
      if (elapsedSec > 1.1) {
        const rayIntensity = Math.min(1, (elapsedSec - 1.1) / 0.6) * masterAlpha;
        const rayCount = 10;
        for (let i = 0; i < rayCount; i++) {
          const theta = (i / rayCount) * Math.PI * 2 + elapsedSec * 0.06;
          const len = logoRadius * (1.75 + Math.sin(elapsedSec * 1.4 + i) * 0.15);
          const alpha = 0.045 * rayIntensity;
          const grad = ctx.createRadialGradient(cx, cy, logoRadius * 0.7, cx, cy, len);
          grad.addColorStop(0, `rgba(255, 224, 140, ${alpha})`);
          grad.addColorStop(0.5, `rgba(217, 154, 22, ${alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(217, 154, 22, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, len, theta - 0.12, theta + 0.12);
          ctx.closePath();
          ctx.fill();
        }
      }

      // 2. Wire-Burst / Energy Filaments (0.0s -> 1.85s peak, then smoothly blending into aura)
      const wireFadeOut =
        elapsedSec < 1.7 ? 1 : Math.max(0.18, 1 - (elapsedSec - 1.7) / 0.9);

      for (let i = 0; i < filaments.length; i++) {
        const f = filaments[i];
        const localT = Math.min(1, Math.max(0, (elapsedSec - f.delay) / f.duration));
        if (localT <= 0) continue;

        const eased = easeOutCubic(localT);
        const arcSpan = Math.PI * 0.58;
        const headProgress = eased;
        const tailProgress = Math.max(0, eased - 0.42);

        const steps = 18;
        ctx.beginPath();
        let headX = cx;
        let headY = cy;

        for (let s = 0; s <= steps; s++) {
          const frac = tailProgress + ((headProgress - tailProgress) * s) / steps;
          const radiusFactor =
            f.approachStartFactor +
            (f.orbitRadiusFactor - f.approachStartFactor) * Math.min(1, frac * 1.25);
          const r = logoRadius * radiusFactor;
          const angle =
            f.startAngle +
            f.direction * (arcSpan + (f.endAngle - f.startAngle) * 0.45) * frac;

          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          if (s === steps) {
            headX = x;
            headY = y;
          }
        }

        const lineAlpha = (0.38 + 0.48 * Math.sin(localT * Math.PI)) * wireFadeOut * masterAlpha;
        ctx.strokeStyle = `rgba(242, 181, 43, ${lineAlpha})`;
        ctx.lineWidth = f.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Bright leading energy node + occasional intersection sparks
        if (localT < 0.98) {
          const nodeGrad = ctx.createRadialGradient(headX, headY, 0, headX, headY, 8);
          nodeGrad.addColorStop(0, `rgba(255, 248, 214, ${0.95 * wireFadeOut * masterAlpha})`);
          nodeGrad.addColorStop(0.45, `rgba(242, 181, 43, ${0.55 * wireFadeOut * masterAlpha})`);
          nodeGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');
          ctx.fillStyle = nodeGrad;
          ctx.beginPath();
          ctx.arc(headX, headY, 8, 0, Math.PI * 2);
          ctx.fill();

          if (elapsedSec > 0.45 && elapsedSec < 1.65 && now - lastSparkSpawn > 28 && i % 2 === 0) {
            spawnSpark(headX, headY);
            lastSparkSpawn = now;
          }
        }
      }

      // 3. Post-reveal subtle golden halo + restrained perimeter heat energy (1.4s -> 2.85s)
      if (elapsedSec > 1.35) {
        const auraIn = Math.min(1, (elapsedSec - 1.35) / 0.45);
        const pulse = 0.88 + 0.12 * Math.sin(elapsedSec * 4.2);
        const auraAlpha = auraIn * masterAlpha;

        // Soft luxury metallic radial aura
        const bloomGrad = ctx.createRadialGradient(
          cx,
          cy,
          logoRadius * 0.9,
          cx,
          cy,
          logoRadius * 1.48
        );
        bloomGrad.addColorStop(0, 'rgba(242, 181, 43, 0)');
        bloomGrad.addColorStop(0.24, `rgba(242, 181, 43, ${0.32 * pulse * auraAlpha})`);
        bloomGrad.addColorStop(0.55, `rgba(217, 154, 22, ${0.15 * pulse * auraAlpha})`);
        bloomGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');

        ctx.fillStyle = bloomGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, logoRadius * 1.48, 0, Math.PI * 2);
        ctx.fill();

        // Extremely subtle outer-perimeter golden/amber heat wisps (never over logo)
        const wispCount = 28;
        for (let i = 0; i < wispCount; i++) {
          const theta = (i / wispCount) * Math.PI * 2 + elapsedSec * 0.25;
          const flicker =
            Math.max(0, Math.sin(elapsedSec * 6.5 + i * 1.9) * 0.5 + 0.5);
          const wr = logoRadius * (0.995 + flicker * 0.035);
          const wx = cx + Math.cos(theta) * wr;
          const wy = cy + Math.sin(theta) * wr - flicker * 3;
          const wSize = logoRadius * (0.085 + flicker * 0.03);

          const wGrad = ctx.createRadialGradient(wx, wy, 0, wx, wy, wSize);
          wGrad.addColorStop(0, `rgba(255, 228, 158, ${0.13 * auraAlpha})`);
          wGrad.addColorStop(0.5, `rgba(235, 148, 24, ${0.09 * auraAlpha})`);
          wGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');

          ctx.fillStyle = wGrad;
          ctx.beginPath();
          ctx.arc(wx, wy, wSize, 0, Math.PI * 2);
          ctx.fill();
        }

        // Occasional tiny perimeter sparks
        if (elapsedSec < 2.6 && now - lastSparkSpawn > 95) {
          const a = Math.random() * Math.PI * 2;
          spawnSpark(cx + Math.cos(a) * logoRadius * 1.03, cy + Math.sin(a) * logoRadius * 1.03);
          lastSparkSpawn = now;
        }
      }

      // 4. Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        const fade = Math.sin((s.life / s.maxLife) * Math.PI) * masterAlpha;
        const sGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 2.2);
        sGrad.addColorStop(0, `rgba(255, 252, 232, ${fade})`);
        sGrad.addColorStop(0.45, `rgba(242, 181, 43, ${fade * 0.85})`);
        sGrad.addColorStop(1, 'rgba(217, 154, 22, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  const isRevealed = phase === 'reveal' || phase === 'fade';
  const isFadingOut = phase === 'fade';

  return (
    <motion.div
      role="dialog"
      aria-label="Al Qaim Traders welcome intro"
      aria-live="polite"
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #0F3578 0%, #0B2A63 32%, #061D49 68%, #030E24 100%)',
      }}
    >
      {/* Subtle architectural vignette & soft center warmth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(242, 181, 43, 0.08) 0%, transparent 48%)',
        }}
      />

      {/* 60fps Wire-Burst, Sparks & Golden Illumination Canvas */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}

      {/* Centered Crest & Subtle Brand Typography */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 -translate-y-4 sm:-translate-y-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            scale: isRevealed ? 1 : 0.95,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.55 : 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] md:w-[285px] md:h-[285px] lg:w-[330px] lg:h-[330px] rounded-full p-[3px] bg-gradient-to-br from-[#F2B52B]/80 via-[#D99A16]/50 to-[#061D49]/40 shadow-[0_0_55px_rgba(242,181,43,0.28),0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden"
        >
          {/* Crisp original logo preserved cleanly */}
          <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
            {LOGO_IMAGE && (
              <img
                src={LOGO_IMAGE}
                alt="Al Qaim Traders Logo"
                className="w-full h-full object-cover rounded-full scale-[1.022]"
              />
            )}

            {/* Controlled diagonal golden light sweep across the crest (1.4s - 2.0s) */}
            {!prefersReducedMotion && isRevealed && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-140%', opacity: 0 }}
                animate={{ x: '160%', opacity: [0, 0.65, 0] }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFF4CC]/65 to-transparent"
              />
            )}
          </div>
        </motion.div>

        {/* Subtle Brand Name & Subtext beneath the Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 10,
          }}
          transition={{
            duration: 0.55,
            delay: prefersReducedMotion ? 0.15 : 0.22,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6 sm:mt-7 flex flex-col items-center text-center"
        >
          <div className="font-serif font-bold text-lg sm:text-xl md:text-[22px] tracking-[0.22em] text-white uppercase">
            AL QAIM TRADERS
          </div>

          <span
            aria-hidden="true"
            className="mt-2.5 mb-2.5 w-12 h-[1.5px] bg-gradient-to-r from-transparent via-[#F2B52B] to-transparent"
          />

          <div className="font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.24em] text-[#F2B52B]/90 uppercase">
            A PROJECT OF AL QAIM DOORS FACTORY
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
