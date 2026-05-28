import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {product.images && product.images[0] ? (
          <img 
            src={product.images[0]} 
            alt={product.name} 
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {product.category}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-6 line-clamp-3 text-sm flex-grow">
          {product.shortDesc}
        </p>
        
        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto">
          <Link 
            to={`/products/${product.slug}`} 
            className="flex-1 text-center bg-gray-100 hover:bg-primary hover:text-white text-dark py-2.5 rounded-lg font-semibold transition-colors text-sm"
          >
            Read More
          </Link>
          <Link 
            to={`/enquire?product=${product.slug}`}
            className="flex-1 text-center bg-accent hover:bg-accent-light text-white py-2.5 rounded-lg font-semibold transition-colors text-sm"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
