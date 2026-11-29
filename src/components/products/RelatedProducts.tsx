import React from 'react';
import type { ProductCategoryItem } from '../../data/products';
import { ProductCard } from './ProductCard';

interface RelatedProductsProps {
  products: ProductCategoryItem[];
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({ products }) => {
  if (products.length === 0) return null;

  return (
    <section className="mt-16 sm:mt-20 pt-14 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
        <div>
          <div className="inline-flex items-center gap-3 mb-2.5">
            <span className="w-9 h-[1.5px] bg-[#D99A16]" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2B52B]">
              Explore Further
            </span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
            You May Also Like
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {products.map((product, index) => (
          <ProductCard key={product.slug} product={product} index={index} />
        ))}
      </div>
    </section>
  );
};
