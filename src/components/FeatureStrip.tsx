import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Handshake, Headset, ShieldCheck } from 'lucide-react';

interface FeatureItem {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: React.ComponentType<any>;
  title: string;
  subtitle?: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: Gem,
    title: 'Premium Quality',
    subtitle: 'Products',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted & Reliable',
    subtitle: 'Partner',
  },
  {
    icon: Handshake,
    title: 'Customer Focused',
    subtitle: 'Approach',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
  },
];

export const FeatureStrip: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 w-full max-w-[1160px] mx-auto px-4 sm:px-6"
    >
      <div className="relative overflow-hidden bg-[#07152B]/[0.92] backdrop-blur-xl rounded-2xl md:rounded-[20px] shadow-[0_22px_56px_rgba(0,0,0,0.48),0_0_28px_rgba(217,154,22,0.12)] border border-[#D99A16]/35 px-4 py-4 sm:px-7 sm:py-5 md:py-5">
        {/* Subtle metallic gold top edge reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B52B]/60 to-transparent"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 items-center">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="relative flex items-center justify-start sm:justify-center gap-3.5 px-2 lg:px-5 py-1"
              >
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#D99A16]/15 border border-[#D99A16]/30 text-[#F2B52B] shrink-0">
                  <Icon className="w-6 h-6 text-[#F2B52B]" strokeWidth={1.85} />
                </div>

                <div className="text-left leading-tight">
                  <div className="text-[14.5px] md:text-[15px] font-semibold text-white">
                    {feature.title}
                  </div>
                  {feature.subtitle && (
                    <div className="text-[13px] md:text-[13.5px] font-medium text-slate-300/80 mt-0.5">
                      {feature.subtitle}
                    </div>
                  )}
                </div>

                {idx < FEATURES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-10 bg-gradient-to-b from-transparent via-[#D99A16]/55 to-transparent"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
