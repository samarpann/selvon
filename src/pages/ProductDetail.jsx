import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { products } from "../data/products";
import ProductCard from "../components/ui/ProductCard";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen">
        <h1 className="text-4xl font-bold text-dark mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary hover:underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral pt-24 pb-16">
      <Helmet>
        <title>
          {product.name} | Precision Control Instruments Instruments
        </title>
        <meta name="description" content={product.shortDesc} />
      </Helmet>

      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>{" "}
          &gt;{" "}
          <Link to="/products" className="hover:text-primary">
            Products
          </Link>{" "}
          &gt; <span className="text-dark font-medium">{product.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="bg-gray-100 rounded-xl overflow-hidden aspect-[4/3] relative group">
              {product.images && product.images.length > 0 ? (
                product.images.length === 1 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    className="w-full h-full"
                  >
                    {product.images.map((img, i) => (
                      <SwiperSlide key={i}>
                        <img
                          src={img}
                          alt={`${product.name} - View ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image Available
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 w-max">
                {product.category}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark mb-6">
                {product.name}
              </h1>
              <p className="text-xl text-gray-600 mb-8">{product.shortDesc}</p>

              <div className="prose prose-blue mb-8">
                <p>{product.fullDesc}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <a
                  href={product.cataloguePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-dark py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Download Catalogue
                </a>
                <Link
                  to={`/enquire?product=${product.slug}`}
                  className="flex-1 text-center bg-accent hover:bg-accent-light text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <AnimatedSection>
          <h3 className="text-2xl font-bold text-dark mb-8">
            Related Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </PageTransition>
  );
};

export default ProductDetail;
