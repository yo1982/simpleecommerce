
import React from 'react';
import { Page } from '../types';

interface HeroProps {
  setCurrentPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setCurrentPage }) => {
  return (
    <div className="relative bg-gray-800 rounded-lg overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/1600/600"
          alt="Modern furniture"
        />
        <div className="absolute inset-0 bg-gray-900 bg-opacity-60"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">New Arrivals Are Here</h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-indigo-100">
          Discover our latest collection of premium products, designed to elevate your lifestyle.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <button
            onClick={() => setCurrentPage('products')}
            className="w-full sm:w-auto bg-accent text-white font-semibold py-3 px-8 rounded-md hover:bg-teal-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-accent"
          >
            Shop Collection
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
