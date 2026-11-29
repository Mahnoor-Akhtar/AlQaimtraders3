import React from 'react';
import { Check, Layers, MapPin, ShieldCheck } from 'lucide-react';
import type { ProductCategoryItem } from '../../data/products';
import { WhatsAppButton } from './WhatsAppButton';

interface ProductInfoProps {
  product: ProductCategoryItem;
  onContactClick: () => void;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  onContactClick,
}) => {
  return (
    <div className="mt-12 sm:mt-14 space-y-8">
      {/* Category Summary + Primary WhatsApp Conversion Strip */}
      <div className="rounded-[24px] bg-[#07152B]/90 backdrop-blur-md border border-[#D99A16]/25 p-6 sm:p-8 lg:p-10 shadow-[0_20px_54px_rgba(0,0,0,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-[680px]">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F2B52B] mb-2.5">
            <span className="w-8 h-[1.5px] bg-[#D99A16]" />
            <span>Contact for Details</span>
          </div>

          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white">
            {product.name}
          </h2>

          {product.subLabel && (
            <div className="mt-2 inline-block text-xs sm:text-[13px] font-semibold text-[#F2B52B] bg-[#D99A16]/15 border border-[#D99A16]/35 rounded-full px-3.5 py-1">
              {product.subLabel}
            </div>
          )}

          <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-slate-300/90">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5 shrink-0">
          <WhatsAppButton message={product.whatsappMessage} />
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center rounded-full border border-[#D99A16]/45 bg-transparent hover:bg-[#D99A16]/15 px-6 py-3 text-sm font-semibold text-[#F2B52B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
          >
            Contact for Details
          </button>
        </div>
      </div>

      {/* 3-Column Architectural Detail Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Key Features */}
        <div className="rounded-[22px] bg-[#07152B]/80 backdrop-blur-md border border-[#D99A16]/20 p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#D99A16]/15 border border-[#D99A16]/30 flex items-center justify-center text-[#F2B52B]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-xl text-white">
              Key Features
            </h3>
          </div>

          <ul className="space-y-3">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-slate-300/90 leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#F2B52B] shrink-0 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Applications */}
        <div className="rounded-[22px] bg-[#07152B]/80 backdrop-blur-md border border-[#D99A16]/20 p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#D99A16]/15 border border-[#D99A16]/30 flex items-center justify-center text-[#F2B52B]">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-xl text-white">
              Applications
            </h3>
          </div>

          <ul className="space-y-3">
            {product.applications.map((app) => (
              <li
                key={app}
                className="flex items-start gap-2.5 text-sm text-slate-300/90 leading-relaxed"
              >
                <Check className="w-4 h-4 text-[#F2B52B] shrink-0 mt-1" />
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Available Options */}
        <div className="rounded-[22px] bg-[#07152B]/80 backdrop-blur-md border border-[#D99A16]/20 p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#D99A16]/15 border border-[#D99A16]/30 flex items-center justify-center text-[#F2B52B]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-xl text-white">
              Available Options
            </h3>
          </div>

          <ul className="space-y-3">
            {product.availableOptions.map((option) => (
              <li
                key={option}
                className="flex items-center gap-2.5 text-sm font-medium text-white bg-[#0A1E3D]/70 border border-[#D99A16]/25 rounded-xl px-4 py-3"
              >
                <span className="w-2 h-2 rounded-full bg-[#F2B52B] shrink-0" />
                <span>{option}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
