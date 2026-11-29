import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_DROPDOWN_ITEMS } from '../data/siteData';

interface ProductDropdownProps {
  isOpen: boolean;
  onSelectCategory: (slug: string) => void;
  onViewAll: () => void;
  onClose: () => void;
}

export const ProductDropdown: React.FC<ProductDropdownProps> = ({
  isOpen,
  onSelectCategory,
  onViewAll,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          role="menu"
          aria-label="Our Products categories"
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3.5 w-[310px] rounded-2xl bg-[#07152B]/95 backdrop-blur-xl border border-[#D99A16]/30 shadow-[0_24px_60px_rgba(0,0,0,0.65)] p-2 z-50"
        >
          <div className="px-3 pt-1.5 pb-2 border-b border-[#D99A16]/25 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B52B]">
              Product Catalogue
            </span>
            <button
              type="button"
              onClick={() => {
                onViewAll();
                onClose();
              }}
              className="text-[11px] font-semibold text-white/90 hover:text-[#F2B52B] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="mt-1.5 max-h-[360px] overflow-y-auto space-y-0.5 pr-0.5">
            {PRODUCT_DROPDOWN_ITEMS.map((item) => (
              <button
                key={item.slug}
                type="button"
                role="menuitem"
                onClick={() => {
                  onSelectCategory(item.slug);
                  onClose();
                }}
                className="group w-full text-left px-3 py-2 rounded-xl transition-all duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white group-hover:text-[#F2B52B] transition-colors">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-300/70 truncate mt-0.5">
                    {item.description}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#F2B52B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
