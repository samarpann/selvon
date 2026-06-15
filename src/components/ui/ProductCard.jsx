import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      whileHover={{ y: -12, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-2xl relative"
    >
      {/* Decorative gradient blur behind card on hover */}
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-xl"></div>
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50 p-4">
        {product.images && product.images[0] ? (
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 rounded-xl">
            No Image
          </div>
        )}
        <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg backdrop-blur-sm bg-primary/90">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow relative z-10 bg-white">
        <h3 className="text-xl font-extrabold text-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors tracking-tight">
          {product.name}
        </h3>
        <p className="text-gray-500 mb-6 line-clamp-3 text-sm flex-grow leading-relaxed">
          {product.shortDesc}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-4 mt-auto">
          <Link
            to={`/products/${product.slug}`}
            className="flex-1 text-center bg-gray-50 hover:bg-dark text-dark hover:text-white py-3 rounded-xl font-bold transition-all duration-300 text-sm shadow-sm hover:shadow-md"
          >
            Details
          </Link>
          <Link
            to={`/enquire?product=${product.slug}`}
            className="flex-1 text-center bg-accent hover:bg-accent-light text-dark py-3 rounded-xl font-bold transition-all duration-300 text-sm shadow-md hover:shadow-lg relative overflow-hidden group/btn"
          >
            <span className="relative z-10">Enquire</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
