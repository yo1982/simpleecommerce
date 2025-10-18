
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">About ShopSphere</h1>
          <p className="mt-4 text-gray-600 text-lg">
            Welcome to ShopSphere, your number one source for all things cool. We're dedicated to giving you the very best of products, with a focus on quality, customer service, and uniqueness.
          </p>
          <p className="mt-4 text-gray-600">
            Founded in 2024, ShopSphere has come a long way from its beginnings. When we first started out, our passion for providing the best equipment for our fellow enthusiasts drove us to do intense research, and gave us the impetus to turn hard work and inspiration into to a booming online store. We now serve customers all over the world, and are thrilled to be a part of the quirky wing of the e-commerce industry.
          </p>
          <p className="mt-4 text-gray-600">
            We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
          </p>
        </div>
        <div className="w-full h-64 md:h-auto rounded-lg overflow-hidden">
          <img 
            src="https://picsum.photos/800/600" 
            alt="Our team" 
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
