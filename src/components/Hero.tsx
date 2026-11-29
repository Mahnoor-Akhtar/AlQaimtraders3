import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { HERO_IMAGE } from '../utils/assets';
import { Button } from './Button';
import { DecorativeWave } from './DecorativeWave';
import { FeatureStrip } from './FeatureStrip';
import { HeroLogo } from './HeroLogo';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const dustCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = dustCanvasRef.current;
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

    const motes: DustMote[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.35) * 0.16,
      vy: -0.08 - Math.random() * 0.14,
      alpha: 0.14 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x > width + 10) m.x = -10;
        if (m.x < -10) m.x = width + 10;

        const twinkle = 0.6 + 0.4 * Math.sin(tick * 1.5 + m.phase);
        ctx.fillStyle = `rgba(242, 181, 43, ${m.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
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
    <section
      id="home"
      className="relative min-h-screen lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#F7F9FC]"
    >
      {/* Full-screen architectural hero background image with subtle motion */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden z-0">
        {HERO_IMAGE && (
          <div
            className="animate-hero-zoom w-full h-full bg-cover bg-[position:72%_center] lg:bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
          />
        )}

        {/* Asymmetric soft pearl-white readability veil matching the reference composition */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(255,255,255,0.95) 0%, rgba(247,249,252,0.91) 33%, rgba(247,249,252,0.72) 50%, rgba(255,255,255,0.22) 72%, rgba(6,29,73,0.12) 100%)',
          }}
        />

        {/* Mobile/tablet vertical readability cushion so hero text stays crisp on narrow screens */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(247,249,252,0.82) 54%, rgba(247,249,252,0.45) 100%)',
          }}
        />

        {/* Soft twilight atmospheric framing at top behind the dark glass navbar */}
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,11,22,0.38) 0%, rgba(7,21,43,0.12) 55%, transparent 100%)',
          }}
        />

        {/* Subtle warm golden architectural light ray accent */}
        <div
          className="absolute -top-24 right-[14%] w-[460px] h-[540px] rotate-12 opacity-25 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(242,181,43,0.34) 0%, rgba(217,154,22,0.08) 45%, transparent 72%)',
          }}
        />

        {/* Bottom atmospheric transition blending into the dark feature strip & wave */}
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              'linear-gradient(0deg, rgba(6,29,73,0.35) 0%, rgba(247,249,252,0.18) 55%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle floating atmospheric dust motes */}
      <canvas
        ref={dustCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Main Hero Content Grid */}
      <div className="relative z-20 flex-1 flex items-center pt-28 sm:pt-32 lg:pt-28 pb-8 lg:pb-4">
        <div className="max-w-[1380px] mx-auto w-full px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
            {/* Left Column: Brand Typography & Primary Actions */}
            <div className="lg:col-span-6 xl:col-span-6 text-left">
              {/* Top Eyebrow: Gold Line - PREMIUM QUALITY • TRUSTED SOLUTIONS - Gold Line */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-5"
              >
                <span className="w-8 sm:w-12 md:w-14 h-[1.5px] bg-[#D99A16]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0B2A63] uppercase">
                  PREMIUM QUALITY
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A16]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0B2A63] uppercase">
                  TRUSTED SOLUTIONS
                </span>
                <span className="w-8 sm:w-12 md:w-14 h-[1.5px] bg-[#D99A16]" />
              </motion.div>

              {/* Main Serif Title */}
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif font-bold text-[#0B2A63] text-[42px] sm:text-[54px] md:text-[60px] lg:text-[64px] xl:text-[72px] leading-[1.04] tracking-[-0.015em]"
              >
                Al Qaim Traders
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2.5 sm:mt-3 text-xl sm:text-2xl lg:text-[27px] xl:text-[31px] font-bold leading-snug text-[#0B2A63]"
              >
                A Project of{' '}
                <span className="text-[#D99A16]">Al Qaim Doors Factory</span>
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] lg:text-[18px] leading-relaxed text-[#0B2A63]/85 max-w-[500px] font-medium"
              >
                Delivering premium quality doors and related products with excellence,
                trust and innovation.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
              >
                <Button
                  variant="primary"
                  onClick={() => onNavigate('products')}
                  className="px-6 sm:px-8 py-3.5 text-[14.5px] sm:text-[15px]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => onNavigate('about')}
                  className="px-6 sm:px-8 py-3.5 text-[14.5px] sm:text-[15px]"
                >
                  <Play className="w-3.5 h-3.5 fill-[#0B2A63] text-[#0B2A63]" />
                  <span>About Us</span>
                </Button>
              </motion.div>
            </div>

            {/* Right Column: Prominent 3D Logo with Cinematic Golden Aura */}
            <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end">
              <HeroLogo />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Feature Strip + Layered Architectural Wave */}
      <div className="relative z-20 pt-2">
        <div className="-mb-6 sm:-mb-8 md:-mb-10 relative z-30">
          <FeatureStrip />
        </div>
        <DecorativeWave />
      </div>
    </section>
  );
};
