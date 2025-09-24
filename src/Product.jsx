// src/Product.jsx
import React from 'react';
import shoppingImage from './assets/shopping.webp';

const Product = () => {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <img 
        src={shoppingImage}
        alt="Wireless Headphones"
        className="w-full h-48 object-cover"
      />
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">Headphones</h3>
          <span className="text-2xl font-bold text-blue-600">$99.99</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4">High Base Clear Sound</p>
        
        <p className="text-gray-700 mb-6 text-sm">
          The flagship-level battery life for the all-new OnePlus Nord Buds 2r delivers up to 38 hrs of non-stop music on a single charge.
        </p>
        
        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 hover:scale-105 transform">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Product;