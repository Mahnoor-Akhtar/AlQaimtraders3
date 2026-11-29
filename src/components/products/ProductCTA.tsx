import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

interface ProductCTAProps {
  whatsappMessage: string;
  onContactClick: () => void;
}

export const ProductCTA: React.FC<ProductCTAProps> = ({
  whatsappMessage,
  onContactClick,
}) => {
  return (
    <section className="mt-16 sm:mt-20 relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#0A1E3D] via-[#07152B] to-[#050B16] border border-[#D99A16]/30 p-8 sm:p-12 lg:p-14 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
      {/* Gold ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(242,181,43,0.18)_0%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(217,154,22,0.14)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-[620px]">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-10 h-[1.5px] bg-[#D99A16]" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2B52B]">
              Project Consultation
            </span>
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-white leading-tight">
            Looking for the Right Solution?
          </h2>

          <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-slate-300/90">
            Get in touch with Al Qaim Traders to discuss your requirements and explore
            the right product for your project.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D99A16] via-[#E8AA22] to-[#D99A16] px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <WhatsAppButton message={whatsappMessage} label="WhatsApp Us" />
        </div>
      </div>
    </section>
  );
};
