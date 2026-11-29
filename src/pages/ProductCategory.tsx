import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DarkAtmosphere } from '../components/products/DarkAtmosphere';
import { ProductCTA } from '../components/products/ProductCTA';
import { ProductGallery } from '../components/products/ProductGallery';
import { ProductInfo } from '../components/products/ProductInfo';
import { RelatedProducts } from '../components/products/RelatedProducts';
import { getProductBySlug, getRelatedProducts } from '../data/products';

interface ProductCategoryPageProps {
  onContactWithProduct: (productName: string) => void;
}

export const ProductCategoryPage: React.FC<ProductCategoryPageProps> = ({
  onContactWithProduct,
}) => {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="relative min-h-screen bg-[#050B16] text-white pt-36 pb-24 flex items-center justify-center overflow-hidden">
        <DarkAtmosphere />
        <div className="relative z-10 max-w-lg mx-auto px-6 text-center">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B52B] mb-3">
            Catalogue Category Not Found
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white">
            Product Category Unavailable
          </h1>
          <p className="mt-3 text-slate-300/80 text-sm sm:text-base">
            Please return to our product catalogue to explore all 8 Al Qaim Traders
            categories.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D99A16] to-[#E8AA22] px-7 py-3.5 text-sm font-semibold text-white shadow-gold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    );
  }

  const images = product.getImages();
  const related = getRelatedProducts(product);

  return (
    <motion.div
      key={product.slug}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen bg-[#050B16] text-white pt-28 sm:pt-32 lg:pt-36 pb-20 overflow-hidden"
    >
      <DarkAtmosphere />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb + Back to Products */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
          <nav aria-label="Breadcrumb">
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
              <li>
                <Link
                  to="/products"
                  className="hover:text-[#F2B52B] transition-colors font-medium"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5 text-[#D99A16]" />
              </li>
              <li className="text-[#F2B52B] font-semibold">{product.name}</li>
            </ol>
          </nav>

          <Link
            to="/products"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F2B52B] hover:text-white transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4 text-[#D99A16] transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Back to Products</span>
          </Link>
        </div>

        {/* Category Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[820px] mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-10 h-[1.5px] bg-[#D99A16]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B52B]">
              AL QAIM TRADERS CATALOGUE
            </span>
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-[54px] text-white tracking-[0.02em] leading-[1.08]">
            {product.uppercaseName}
          </h1>

          <p className="mt-3 text-lg sm:text-2xl font-medium text-[#F2B52B]">
            {product.supportingHeading}
          </p>

          {product.subLabel && (
            <div className="mt-3.5 inline-block text-xs sm:text-sm font-semibold text-white bg-[#D99A16]/20 border border-[#F2B52B]/40 rounded-full px-4 py-1.5">
              {product.subLabel}
            </div>
          )}

          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-300/85 max-w-[680px]">
            {product.description}
          </p>
        </motion.div>

        {/* Product Image Gallery + Fullscreen Lightbox */}
        <ProductGallery images={images} productName={product.name} />

        {/* Category Information & WhatsApp CTA */}
        <ProductInfo
          product={product}
          onContactClick={() => onContactWithProduct(product.name)}
        />

        {/* Related Products ("You May Also Like") */}
        <RelatedProducts products={related} />

        {/* Final Dark Architectural CTA */}
        <ProductCTA
          whatsappMessage={product.whatsappMessage}
          onContactClick={() => onContactWithProduct(product.name)}
        />
      </div>
    </motion.div>
  );
};
