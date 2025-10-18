import React from 'react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Ergonomic Office Chair', category: 'Furniture', description: 'A comfortable and supportive chair.', price: 299.99, imageUrl: 'https://picsum.photos/id/10/400/400' },
  { id: 2, name: 'Wireless Mechanical Keyboard', category: 'Electronics', description: 'RGB backlit keyboard for gaming.', price: 129.99, salePrice: 99.99, imageUrl: 'https://picsum.photos/id/20/400/400' },
  { id: 3, name: '4K Ultra HD Monitor', category: 'Electronics', description: 'A 27-inch monitor with crisp details.', price: 449.50, imageUrl: 'https://picsum.photos/id/30/400/400' },
  { id: 4, name: 'Modern Oak Desk', category: 'Furniture', description: 'A minimalist desk for your workspace.', price: 350.00, imageUrl: 'https://picsum.photos/id/40/400/400' },
  { id: 5, name: 'Noise-Cancelling Headphones', category: 'Audio', description: 'Immerse yourself in sound.', price: 199.99, salePrice: 149.99, imageUrl: 'https://picsum.photos/id/50/400/400' },
  { id: 6, name: 'Smart LED Desk Lamp', category: 'Lighting', description: 'Adjustable color temperature and brightness.', price: 59.99, imageUrl: 'https://picsum.photos/id/60/400/400' },
  { id: 7, name: 'Portable SSD 1TB', category: 'Storage', description: 'Fast and reliable external storage.', price: 89.99, imageUrl: 'https://picsum.photos/id/70/400/400' },
  { id: 8, name: 'HD Webcam with Ring Light', category: 'Electronics', description: 'Perfect for streaming and video calls.', price: 79.00, salePrice: 65.00, imageUrl: 'https://picsum.photos/id/80/400/400' },
  { id: 9, name: 'Standing Desk Converter', category: 'Furniture', description: 'Switch between sitting and standing easily.', price: 180.00, imageUrl: 'https://picsum.photos/id/90/400/400' },
  { id: 10, name: 'Bluetooth Speaker', category: 'Audio', description: 'Compact and powerful portable speaker.', price: 69.99, imageUrl: 'https://picsum.photos/id/100/400/400' },
  { id: 11, name: 'Laptop Stand', category: 'Accessories', description: 'Ergonomic stand for better posture.', price: 34.50, imageUrl: 'https://picsum.photos/id/110/400/400' },
  { id: 12, name: 'Smartwatch Series X', category: 'Wearables', description: 'Track your fitness and stay connected.', price: 250.00, salePrice: 220.00, imageUrl: 'https://picsum.photos/id/120/400/400' },
];

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onAddToCart }) => {
  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">Our Products</h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Browse our curated collection of high-quality items.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {MOCK_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
