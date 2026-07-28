import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { products } from "../data/products";
import ProductCard from "../components/ui/ProductCard";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Derive unique categories from products data
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products based on selected category
  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>
          Our Products | Precision Control Instruments Instruments Pvt. Ltd.
        </title>
        <meta
          name="description"
          content="Explore our complete range of power conditioning equipment including Servo Stabilizers, Isolation Transformers, and Online UPS systems."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg md:text-xl text-primary-light max-w-2xl mx-auto">
            Engineered for precision and built for industrial reliability.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-accent text-white shadow-md transform scale-105"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <AnimatedSection
            stagger={true}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-gray-500">
                No products found in this category.
              </div>
            )}
          </AnimatedSection>
        </div>
      </main>
    </PageTransition>
  );
};

export default Products;
