import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProductMediaItem } from '../../utils/productVisuals';

interface ProductGalleryProps {
  images: ProductMediaItem[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const primaryImage = images[selectedIndex] ?? images[0];
  const secondaryImages = images.slice(0, 3);

  const openLightbox = (index: number) => {
    setIsZoomed(false);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsZoomed(false);
  }, []);

  const showNext = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  const showPrev = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  if (images.length === 0) return null;

  const hasSecondaryImages = images.length > 1;
  const sideImages = secondaryImages.filter((_, idx) => idx !== selectedIndex).slice(0, 2);

  return (
    <>
      {/* Desktop: Full-width when 1 image; Primary left + 1 or 2 stacked right when 2-3 images */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-5">
        {/* Primary Featured Image */}
        <button
          type="button"
          onClick={() => openLightbox(selectedIndex)}
          className={`group relative ${
            hasSecondaryImages ? 'lg:col-span-8 h-[480px] xl:h-[520px]' : 'lg:col-span-12 h-[500px] xl:h-[560px]'
          } rounded-[24px] overflow-hidden bg-[#050B16] border border-[#D99A16]/30 hover:border-[#F2B52B]/70 shadow-[0_22px_56px_rgba(0,0,0,0.5)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]`}
        >
          {primaryImage && (
            <img
              src={primaryImage.src}
              alt={primaryImage.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050B16]/75 via-transparent to-transparent"
          />

          <span className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#050B16]/75 backdrop-blur-md border border-[#D99A16]/40 px-3.5 py-2 text-xs font-semibold text-[#F2B52B] opacity-90 group-hover:bg-[#D99A16] group-hover:text-[#050B16] transition-colors">
            <Expand className="w-3.5 h-3.5" />
            <span>View Fullscreen</span>
          </span>

          {primaryImage && (
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-white/90">
                {primaryImage.caption}
              </span>
              <span className="text-xs font-bold tracking-[0.14em] text-[#F2B52B] uppercase shrink-0">
                {selectedIndex + 1} / {images.length}
              </span>
            </div>
          )}
        </button>

        {/* Stacked Secondary Gallery Column */}
        {hasSecondaryImages && (
          <div className="lg:col-span-4 flex flex-col gap-5">
            {sideImages.map((img) => {
              const originalIndex = images.indexOf(img);
              return (
                <div
                  key={img.alt}
                  className={`group relative flex-1 ${
                    sideImages.length === 1 ? 'min-h-[480px] xl:min-h-[520px]' : 'min-h-[228px]'
                  } rounded-[20px] overflow-hidden bg-[#050B16] border border-[#D99A16]/25 hover:border-[#F2B52B]/65 shadow-[0_16px_40px_rgba(0,0,0,0.45)]`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(originalIndex)}
                    aria-label={`Select ${img.alt}`}
                    className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050B16]/75 via-transparent to-transparent"
                    />
                  </button>

                  <button
                    type="button"
                    aria-label={`Open ${img.alt} in fullscreen`}
                    onClick={() => openLightbox(originalIndex)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#050B16]/75 backdrop-blur-md border border-[#D99A16]/40 text-[#F2B52B] hover:bg-[#D99A16] hover:text-[#050B16] transition-colors flex items-center justify-center"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobile & Tablet: Large primary image -> Thumbnails below */}
      <div className="lg:hidden space-y-4">
        <button
          type="button"
          onClick={() => openLightbox(selectedIndex)}
          className="group relative w-full h-[270px] sm:h-[380px] rounded-[20px] overflow-hidden bg-[#050B16] border border-[#D99A16]/30 shadow-[0_16px_40px_rgba(0,0,0,0.45)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
        >
          {primaryImage && (
            <img
              src={primaryImage.src}
              alt={primaryImage.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050B16]/70 via-transparent to-transparent"
          />
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#050B16]/75 backdrop-blur-md border border-[#D99A16]/40 px-3 py-1.5 text-[11px] font-semibold text-[#F2B52B]">
            <Expand className="w-3.5 h-3.5" />
            <span>Expand</span>
          </span>
        </button>

        {images.length > 1 && (
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={img.alt}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative h-20 sm:h-28 rounded-xl overflow-hidden bg-[#050B16] border transition-all ${
                    isSelected
                      ? 'border-[#F2B52B] ring-2 ring-[#F2B52B]/40'
                      : 'border-[#D99A16]/25 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Image Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} fullscreen gallery`}
            className="fixed inset-0 z-[110] bg-[#040812]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          >
            {/* Top Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 z-10"
            >
              <div className="text-xs sm:text-sm font-semibold text-[#F2B52B] tracking-[0.12em] uppercase">
                {productName} &bull; {lightboxIndex + 1} / {images.length}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label={isZoomed ? 'Zoom out image' : 'Zoom in image'}
                  onClick={() => setIsZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1E3D] border border-[#D99A16]/40 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#F2B52B] hover:text-[#F2B52B] transition-colors"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-4 h-4" />
                      <span className="hidden sm:inline">Reset Zoom</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-4 h-4" />
                      <span className="hidden sm:inline">Zoom</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  aria-label="Close fullscreen viewer"
                  onClick={closeLightbox}
                  className="w-10 h-10 rounded-full bg-[#0A1E3D] border border-[#D99A16]/40 text-white hover:bg-[#D99A16] hover:text-[#050B16] transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            >
              {images.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={showPrev}
                  className="absolute left-1 sm:left-4 z-20 w-11 h-11 rounded-full bg-[#07152B]/85 border border-[#D99A16]/40 text-white hover:bg-[#D99A16] hover:text-[#050B16] transition-colors flex items-center justify-center"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: isZoomed ? 1.55 : 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setIsZoomed((z) => !z)}
                className="max-w-[1120px] max-h-[75vh] w-full flex items-center justify-center cursor-zoom-in"
              >
                <img
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
                  className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-[#D99A16]/35 shadow-2xl object-contain"
                />
              </motion.div>

              {images.length > 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={showNext}
                  className="absolute right-1 sm:right-4 z-20 w-11 h-11 rounded-full bg-[#07152B]/85 border border-[#D99A16]/40 text-white hover:bg-[#D99A16] hover:text-[#050B16] transition-colors flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Bottom Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="text-center text-xs sm:text-sm text-slate-300"
            >
              {images[lightboxIndex].caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
