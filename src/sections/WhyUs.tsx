import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Ruler, ShieldCheck, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Factory-Direct Accountability',
    description:
      'Every shipment is backed directly by Al Qaim Doors Factory quality control, ensuring authentic materials and consistent grading.',
  },
  {
    icon: Ruler,
    title: 'Precision Engineering & Fit',
    description:
      'Tight dimensional tolerances, kiln-dried timber stability, and seamless door-to-frame clearances reduce on-site installation delays.',
  },
  {
    icon: Sparkles,
    title: 'Architectural Finishes',
    description:
      'From satin natural wood veneers to warm metallic inlays and contemporary matte lacquers tailored to your elevation palette.',
  },
  {
    icon: Lock,
    title: 'Built for Long-Term Security',
    description:
      'Reinforced lock blocks, heavy-duty hinge support, and solid structural cores engineered for decades of daily operation.',
  },
];

export const WhyUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative py-20 sm:py-24 bg-[#061D49] text-white overflow-hidden"
    >
      {/* Subtle golden architectural ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(217,154,22,0.16)_0%,transparent_70%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(11,42,99,0.7)_0%,transparent_70%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[660px]">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-[1.5px] bg-[#F2B52B]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2B52B]">
                Why Choose Al Qaim Traders
              </span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] text-white leading-tight">
              The Standard Behind Every Doorway
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/75 max-w-[440px] leading-relaxed">
            Architects, contractors, and homeowners partner with us for dependable
            timelines, authentic timber craftsmanship, and responsive after-sales support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[22px] bg-[#0B2A63]/70 backdrop-blur-sm border border-white/10 hover:border-[#F2B52B]/45 p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#D99A16]/15 border border-[#F2B52B]/30 flex items-center justify-center text-[#F2B52B] mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
