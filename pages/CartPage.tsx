import React from 'react';
import { CartItem, Page } from '../types';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
  setCurrentPage: (page: Page) => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdateQuantity, onRemoveFromCart, setCurrentPage }) => {
  const subtotal = cart.reduce((sum, item) => {
    const price = item.salePrice ?? item.price;
    return sum + price * item.quantity;
  }, 0);

  const shipping = 5.00; // Mock shipping cost
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-primary mb-4">Your Cart is Empty</h1>
        <p className="text-lg text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button
          onClick={() => setCurrentPage('products')}
          className="bg-accent text-white font-semibold py-3 px-8 rounded-md hover:bg-teal-500 transition-colors duration-300"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
              <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
              <div className="flex-grow ml-4">
                <h2 className="font-bold text-lg text-primary">{item.name}</h2>
                <p className="text-sm text-gray-500">{item.category}</p>
                <div className="flex items-baseline mt-1">
                  <p className={`font-bold text-md ${item.salePrice ? 'text-red-600' : 'text-primary'}`}>
                    ${(item.salePrice ?? item.price).toFixed(2)}
                  </p>
                  {item.salePrice && <p className="ml-2 text-sm text-gray-500 line-through">${item.price.toFixed(2)}</p>}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">+</button>
              </div>
              <div className="ml-6 text-right">
                <p className="font-bold text-lg text-primary">${((item.salePrice ?? item.price) * item.quantity).toFixed(2)}</p>
                <button onClick={() => onRemoveFromCart(item.id)} className="text-sm text-red-500 hover:text-red-700 font-medium mt-1">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-primary border-b pb-4">Order Summary</h2>
            <div className="space-y-4 my-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-lg text-primary border-t pt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="mt-6 w-full bg-accent text-white font-semibold py-3 px-4 rounded-md hover:bg-teal-500 transition-colors duration-300">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
