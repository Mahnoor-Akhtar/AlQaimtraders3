import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategoryItem } from '../../data/products';

interface ProductCardProps {
  product: ProductCategoryItem;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const images = product.getImages();
  const coverImage = images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <Link
        to={`/products/${product.slug}`}
        className="group relative flex flex-col justify-between h-full rounded-[24px] overflow-hidden bg-[#07152B]/85 backdrop-blur-md border border-[#D99A16]/25 hover:border-[#F2B52B]/70 shadow-[0_18px_46px_rgba(0,0,0,0.42)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_32px_rgba(217,154,22,0.18)] hover:-translate-y-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
      >
        {/* Subtle glass reflection highlight at top edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B52B]/45 to-transparent z-20"
        />

        {/* Large Architectural Image Preview Area */}
        <div className="relative h-[250px] sm:h-[270px] w-full overflow-hidden bg-[#050B16]">
          {coverImage && (
            <img
              src={coverImage.src}
              alt={coverImage.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}

          {/* Dark Architectural Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07152B] via-[#07152B]/25 to-transparent opacity-90"
          />

          {/* Subtle Gold Ambient Hover Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_60%,rgba(242,181,43,0.16)_0%,transparent_70%)]"
          />
        </div>

        {/* Category Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-between p-6 pt-3">
          <div>
            <h3 className="font-serif font-bold text-[22px] sm:text-2xl text-white tracking-[0.01em] group-hover:text-[#F2B52B] transition-colors duration-300">
              {product.name}
            </h3>

            {product.subLabel && (
              <div className="mt-1.5 inline-block text-[11.5px] font-semibold tracking-[0.06em] text-[#F2B52B]/95 bg-[#D99A16]/15 border border-[#D99A16]/30 rounded-full px-3 py-0.5">
                {product.subLabel}
              </div>
            )}

            <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-300/85">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#F2B52B]">
              Explore Products
            </span>
            <span className="w-8 h-8 rounded-full bg-[#D99A16]/15 border border-[#D99A16]/35 flex items-center justify-center text-[#F2B52B] group-hover:bg-[#D99A16] group-hover:text-[#050B16] transition-colors duration-300">
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
