import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { industries } from "../data/industries";
import PageTransition from "../components/ui/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import ClientsStrip from "../components/home/ClientsStrip";

// Premium Inline SVGs for precise rendering
const IndustryIcon = ({ name, className }) => {
  switch (name) {
    case "shield":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case "building":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      );
    case "factory":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case "cross":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.827m11.479-8.23l1.15-.827M8.14 21.27l.707-1.03m6.304-9.18l.707-1.03M12 3v1.5m0 15V21m-2.122-12.878l.513 1.411m7.218 5.13l.513 1.411m-10.742.827l.827-1.15m8.23-8.23l.827-1.15m-5.13 14.095l.707-.707m-5.656-5.656l.707-.707" />
        </svg>
      );
    case "food":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
      );
    case "signal":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.05 3.636a8.959 8.959 0 0113.9 0M7.778 6.364a5.959 5.959 0 018.444 0M10.5 9.136a2.959 2.959 0 013 0m-1.5 5.864h.01M12 21V13" />
        </svg>
      );
    default:
      return null;
  }
};

const Industries = () => {
  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>Industries We Serve | Precision Control Instruments</title>
        <meta
          name="description"
          content="Serving critical sectors globally with premium industrial power conditioners, stabilizers, and isolation transformers since 1986."
        />
      </Helmet>

      {/* Page Header Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-primary-dark text-white text-center">
        {/* Background Overlay Graphic */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-accent/20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/30 blur-3xl"></div>

        <AnimatedSection animationType="scaleUp" className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 tracking-tight">
            Industries We Serve
          </h1>
          <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full"></div>
          <p className="text-lg md:text-xl text-accent-light max-w-3xl mx-auto font-body font-light leading-relaxed">
            Our engineered power products solve high-demand electrical fluctuations across key strategic, industrial, and clinical sectors.
          </p>
        </AnimatedSection>
      </section>

      {/* Industries Grid */}
      <main className="flex-grow py-20 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <AnimatedSection
            stagger={true}
            animationType="fadeUp"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {industries.map((industry) => (
              <motion.div
                key={industry.id}
                whileHover={{ y: -8 }}
                className="group relative h-96 rounded-2xl overflow-hidden bg-dark shadow-lg border border-gray-800 transition-all duration-500"
              >
                {/* Background Image Container */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-40 group-hover:opacity-60"
                  />
                  {/* Subtle Colored Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                  {/* Card Header (Icon & Card Number) */}
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 backdrop-blur-md border border-accent/20 flex items-center justify-center text-accent group-hover:text-neutral group-hover:bg-primary transition-all duration-300">
                      <IndustryIcon name={industry.icon} className="w-7 h-7" />
                    </div>
                    <span className="text-4xl font-heading font-black text-gray-700/50 group-hover:text-accent/60 transition-colors duration-300 select-none">
                      {industry.number}
                    </span>
                  </div>

                  {/* Card Description */}
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-neutral mb-3 tracking-tight group-hover:text-accent transition-colors duration-300">
                      {industry.title}
                    </h3>
                    <p className="text-sm font-body text-gray-300 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {industry.description}
                    </p>
                  </div>
                </div>

                {/* Accent bottom border lightup */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </main>

      {/* Trust Banner with dynamic clients strip */}
      <div className="bg-white border-t border-gray-100">
        <ClientsStrip />
      </div>
    </PageTransition>
  );
};

export default Industries;
