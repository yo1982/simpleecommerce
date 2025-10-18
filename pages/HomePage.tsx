import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Page, Product } from '../types';
import { MOCK_PRODUCTS } from './ProductsPage';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
  onAddToCart: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage, onAddToCart }) => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-12">
      <Hero setCurrentPage={setCurrentPage} />
      
      <section>
        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl text-center">Featured Products</h2>
        <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-gray-500">
          Check out some of our most popular items.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
