
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-light">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p className="mt-1">A demo e-commerce site built with React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
