import React from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";
import AnimatedSection from "../ui/AnimatedSection";

const FeaturedProducts = () => {
  // Let's feature the first 4 products on the home page or all of them
  const featured = products.slice(0, 4);

  return (
    <section className="py-20 bg-neutral">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">
            Our Capabilities
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-dark mb-6">
            Featured Products
          </h3>
          <p className="max-w-2xl mx-auto text-gray-600">
            Discover our range of advanced power conditioning solutions
            engineered for industrial and commercial reliability.
          </p>
        </AnimatedSection>

        <AnimatedSection
          stagger={true}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatedSection>

        <AnimatedSection className="text-center mt-12" delay={0.4}>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-md font-semibold transition-colors"
          >
            View All Products
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FeaturedProducts;
