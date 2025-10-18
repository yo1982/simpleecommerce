import React from 'react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from './ProductsPage';
import { Product } from '../types';

interface OffersPageProps {
  onAddToCart: (product: Product) => void;
}

const OffersPage: React.FC<OffersPageProps> = ({ onAddToCart }) => {
  const onSaleProducts = MOCK_PRODUCTS.filter(p => p.salePrice);

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">Special Offers</h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Grab these amazing deals before they're gone!
        </p>
      </div>
      {onSaleProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {onSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg text-gray-500">No special offers available at the moment. Please check back later!</p>
        </div>
      )}
    </div>
  );
};

export default OffersPage;
