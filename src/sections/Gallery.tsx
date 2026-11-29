import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { HERO_IMAGE } from '../utils/assets';

interface GalleryCard {
  id: string;
  title: string;
  category: string;
  caption: string;
  objectPosition: string;
  scaleClass: string;
}

const GALLERY_ITEMS: GalleryCard[] = [
  {
    id: 'grand-entrance',
    title: 'Illuminated Double Main Portal',
    category: 'Main Doors',
    caption:
      'Double-leaf walnut entrance framed in marble with recessed warm architectural lighting and tall brass pull handles.',
    objectPosition: '82% center',
    scaleClass: 'scale-100',
  },
  {
    id: 'brass-hardware',
    title: 'Signature Vertical Brass Inlay',
    category: 'Architectural Detail',
    caption:
      'Precision-milled vertical metallic inlays and elongated custom pull bars balanced for commanding symmetry.',
    objectPosition: '74% 52%',
    scaleClass: 'scale-125',
  },
  {
    id: 'stone-threshold',
    title: 'Marble & Timber Threshold Integration',
    category: 'Turnkey Installation',
    caption:
      'Weather-sealed floor transitions pairing backlit stone steps with factory-fitted hardwood jambs.',
    objectPosition: '68% 78%',
    scaleClass: 'scale-110',
  },
];

export const Gallery: React.FC = () => {
  const [activeItem, setActiveItem] = useState<GalleryCard | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-[1.5px] bg-[#D99A16]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D99A16]">
                Showcase Gallery
              </span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#0B2A63] leading-tight">
              Craftsmanship in Architectural Context
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#0B2A63]/75 max-w-[430px]">
            Explore detailed views of our signature entrance geometry, timber grain
            finishing, and precision hardware alignment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setActiveItem(item)}
              className="group relative text-left rounded-[24px] overflow-hidden bg-[#061D49] shadow-[0_16px_42px_rgba(6,29,73,0.12)] border border-[#0B2A63]/10 h-[340px] sm:h-[380px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A16]"
            >
              {HERO_IMAGE && (
                <img
                  src={HERO_IMAGE}
                  alt={item.title}
                  style={{ objectPosition: item.objectPosition }}
                  className={`w-full h-full object-cover ${item.scaleClass} transition-transform duration-700 group-hover:scale-110`}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061D49]/90 via-[#061D49]/25 to-transparent"
              />

              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#0B2A63] flex items-center justify-center opacity-90 group-hover:bg-[#D99A16] group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              <div className="absolute bottom-5 left-5 right-5">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B52B]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif font-bold text-xl text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/80 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-[#061D49]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[820px] w-full rounded-[28px] overflow-hidden bg-white shadow-2xl border border-white/20"
            >
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-[#0B2A63] hover:bg-[#D99A16] hover:text-white transition-colors flex items-center justify-center shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-[300px] sm:h-[420px] bg-[#061D49] overflow-hidden">
                {HERO_IMAGE && (
                  <img
                    src={HERO_IMAGE}
                    alt={activeItem.title}
                    style={{ objectPosition: activeItem.objectPosition }}
                    className={`w-full h-full object-cover ${activeItem.scaleClass}`}
                  />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#D99A16]">
                  {activeItem.category}
                </div>
                <h3 className="mt-1 font-serif font-bold text-2xl text-[#0B2A63]">
                  {activeItem.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#0B2A63]/80 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
