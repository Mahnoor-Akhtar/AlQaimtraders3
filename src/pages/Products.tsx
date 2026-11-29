import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DarkAtmosphere } from '../components/products/DarkAtmosphere';
import { ProductCTA } from '../components/products/ProductCTA';
import { ProductGrid } from '../components/products/ProductGrid';
import { PRODUCT_CATALOGUE } from '../data/products';

interface ProductsPageProps {
  onContactNavigate: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onContactNavigate,
}) => {
  const generalWhatsAppMessage = [
    'Hello Al Qaim Traders,',
    '',
    'I am interested in exploring your product range.',
    '',
    'I would like to get more details and discuss my requirements.',
    '',
    'Thank you.',
  ].join('\n');

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen bg-[#050B16] text-white pt-28 sm:pt-32 lg:pt-36 pb-20 overflow-hidden"
    >
      <DarkAtmosphere />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Clickable Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300/80">
            <li>
              <Link
                to="/"
                className="hover:text-[#F2B52B] transition-colors font-medium"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-[#D99A16]" />
            </li>
            <li className="text-[#F2B52B] font-semibold">Products</li>
          </ol>
        </nav>

        {/* Catalogue Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[780px] mx-auto"
        >
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#D99A16]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B52B]">
              OUR PRODUCTS
            </span>
            <span className="w-8 sm:w-10 h-[1.5px] bg-[#D99A16]" />
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-[52px] text-white leading-[1.1]">
            Premium Products. Built to Last.
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-5 mb-5 w-28 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#F2B52B] to-transparent"
          />

          <p className="text-[15.5px] sm:text-[17px] leading-relaxed text-slate-300/85">
            Explore our complete range of premium doors, frames, cabinets, sheets and
            outdoor solutions — designed with quality, durability and modern
            craftsmanship in mind.
          </p>
        </motion.div>

        {/* All 8 Categories */}
        <div className="mt-12 sm:mt-14">
          <ProductGrid products={PRODUCT_CATALOGUE} />
        </div>

        {/* Bottom Consultation CTA */}
        <ProductCTA
          whatsappMessage={generalWhatsAppMessage}
          onContactClick={onContactNavigate}
        />
      </div>
    </motion.div>
  );
};
