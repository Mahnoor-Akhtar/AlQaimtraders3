import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DarkAtmosphere } from '../components/products/DarkAtmosphere';
import { ProductGrid } from '../components/products/ProductGrid';
import { PRODUCT_CATALOGUE } from '../data/products';

export const Products: React.FC = () => {
  return (
    <section
      id="products"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#050B16] text-white overflow-hidden"
    >
      <DarkAtmosphere />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[780px] mx-auto"
        >
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#D99A16]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B52B]">
              OUR PRODUCTS
            </span>
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#D99A16]" />
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[48px] text-white leading-[1.12] tracking-[-0.01em]">
            Premium Products. Built to Last.
          </h2>

          {/* Expanding Gold Decorative Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 mb-5 w-28 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#F2B52B] to-transparent"
          />

          <p className="text-[15.5px] sm:text-[17px] leading-relaxed text-slate-300/85 max-w-[680px] mx-auto">
            Explore our complete range of premium doors, frames, cabinets, sheets and
            outdoor solutions — designed with quality, durability and modern
            craftsmanship in mind.
          </p>
        </motion.div>

        {/* 8 Category Cards Grid */}
        <div className="mt-12 sm:mt-14">
          <ProductGrid products={PRODUCT_CATALOGUE} />
        </div>

        {/* Dedicated Catalogue Page Link */}
        <div className="mt-12 text-center">
          <Link
            to="/products"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A1E3D]/90 border border-[#D99A16]/40 hover:border-[#F2B52B] px-7 py-3.5 text-sm font-semibold text-[#F2B52B] shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_12px_36px_rgba(217,154,22,0.2)] hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
          >
            <span>Open Full Product Catalogue</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
