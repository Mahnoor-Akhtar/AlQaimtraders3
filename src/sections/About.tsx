import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Building2, CheckCircle2, Layers } from 'lucide-react';
import { Button } from '../components/Button';
import { HERO_IMAGE } from '../utils/assets';

interface AboutProps {
  onNavigate: (sectionId: string) => void;
}

const HIGHLIGHTS = [
  'Direct manufacturing backing from Al Qaim Doors Factory',
  'Kiln-seasoned solid timber & high-density architectural cores',
  'Precision CNC joinery with artisan hand-finished detailing',
  'Tailored dimensions for luxury residences & commercial towers',
];

const STATS = [
  { value: '100%', label: 'Factory Quality Inspected', icon: Award },
  { value: 'Custom', label: 'Architectural Sizing & Finishes', icon: Layers },
  { value: 'Turnkey', label: 'Residential & Commercial Supply', icon: Building2 },
];

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <section id="about" className="relative bg-[#FFFFFF] overflow-hidden">
      {/* Seamless architectural navy-to-white top transition matching Hero's DecorativeWave */}
      <div className="bg-[#061D49] h-6 sm:h-8 w-full" aria-hidden="true" />
      <div className="bg-gradient-to-b from-[#061D49] via-[#0B2A63]/10 to-transparent h-10 w-full" aria-hidden="true" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Architectural Image Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(6,29,73,0.14)] border border-[#0B2A63]/10 bg-[#061D49]">
              {HERO_IMAGE && (
                <img
                  src={HERO_IMAGE}
                  alt="Architectural wooden double entrance crafted by Al Qaim Traders"
                  className="w-full h-[360px] sm:h-[440px] object-cover object-right"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061D49]/80 via-[#061D49]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-5 border border-white shadow-lg">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D99A16]">
                  Manufacturing Heritage
                </div>
                <div className="font-serif font-bold text-lg text-[#0B2A63] mt-0.5">
                  A Project of Al Qaim Doors Factory
                </div>
              </div>
            </div>

            {/* Subtle gold corner accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -z-10 -bottom-4 -left-4 w-44 h-44 rounded-[28px] border-2 border-[#D99A16]/45"
            />
          </motion.div>

          {/* Right: Editorial Corporate Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1.5px] bg-[#D99A16]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D99A16]">
                About Al Qaim Traders
              </span>
            </div>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#0B2A63] leading-[1.12]">
              Crafted for Architectural Presence &amp; Lasting Strength
            </h2>

            <p className="mt-5 text-[16px] leading-relaxed text-[#0B2A63]/80">
              Backed by the manufacturing strength of{' '}
              <strong className="font-semibold text-[#0B2A63]">
                Al Qaim Doors Factory
              </strong>
              , Al Qaim Traders bridges precision factory engineering with refined
              architectural styling. Every door leaf, frame, and hardware assembly is
              built to elevate residential villas, corporate headquarters, and hospitality
              interiors.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {HIGHLIGHTS.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F9FC] border border-[#0B2A63]/[0.08]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D99A16] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#0B2A63]/90 leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Key Value Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#D99A16]/25">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0B2A63]/5 flex items-center justify-center text-[#0B2A63] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-serif font-bold text-lg text-[#0B2A63]">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-[#0B2A63]/70">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button variant="primary" onClick={() => onNavigate('products')}>
                <span>Explore Product Range</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
