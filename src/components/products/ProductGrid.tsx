import React from 'react';
import type { ProductCategoryItem } from '../../data/products';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: ProductCategoryItem[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} index={index} />
      ))}
    </div>
  );
};
