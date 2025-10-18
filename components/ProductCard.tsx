import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCartClick = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
        />
        {product.salePrice && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              SALE
            </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm text-gray-500">{product.category}</h3>
        <p className="mt-1 text-lg font-medium text-primary flex-grow">{product.name}</p>
        <div className="mt-2 flex items-center justify-between">
          {product.salePrice ? (
            <div className="flex items-baseline">
                <p className="text-xl font-bold text-red-600">${product.salePrice.toFixed(2)}</p>
                <p className="ml-2 text-sm text-gray-500 line-through">${product.price.toFixed(2)}</p>
            </div>
          ) : (
            <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
          )}
        </div>
         <button 
            onClick={handleAddToCartClick}
            disabled={isAdded}
            className={`mt-4 w-full text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent ${
              isAdded 
                ? 'bg-green-500 cursor-not-allowed' 
                : 'bg-accent hover:bg-teal-500'
            }`}
          >
            {isAdded ? 'Added!' : 'Add to Cart'}
          </button>
      </div>
    </div>
  );
};

export default ProductCard;
