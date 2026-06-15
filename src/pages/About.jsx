import React from "react";
import { Helmet } from "react-helmet-async";
import { company } from "../data/companyInfo";
import AboutStrip from "../components/home/AboutStrip";
import AnimatedSection from "../components/ui/AnimatedSection";
import PageTransition from "../components/ui/PageTransition";

const About = () => {
  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>About Us | Precision Control Instruments Instruments</title>
        <meta
          name="description"
          content={`Learn more about Precision Control Instruments Instruments, India's leading manufacturer of power conditioning equipment since ${company.founded}.`}
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg md:text-xl text-primary-light max-w-2xl mx-auto">
            {company.experience} Years of Excellence in Power Conditioning
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow">
        <AboutStrip />

        {/* Awards Section */}
        <section className="py-20 bg-neutral border-t border-gray-200">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center mb-12">
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">
                Recognition
              </h2>
              <h3 className="text-3xl font-bold text-dark mb-6">
                Awards & Felicitation
              </h3>
            </AnimatedSection>

            <AnimatedSection
              stagger={true}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {company.awards.map((award, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-center"
                >
                  <p className="font-semibold text-gray-800">{award}</p>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default About;
