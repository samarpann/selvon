import React from "react";
import { Helmet } from "react-helmet-async";
import { company } from "../data/companyInfo";
import AnimatedSection from "../components/ui/AnimatedSection";

const Contact = () => {
  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>Contact Us | Precision Control Instruments Instruments</title>
        <meta
          name="description"
          content="Get in touch with Precision Control Instruments Instruments. Find our factory location, phone numbers, and email addresses."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-primary-light max-w-2xl mx-auto">
            We're here to help you find the right power conditioning solution.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4">
          {/* Info Cards Row */}
          <AnimatedSection
            stagger={true}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="text-xl font-bold text-dark mb-4">
                Visit Our Factory
              </h3>
              <p className="text-gray-600">{company.address}</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="text-xl font-bold text-dark mb-4">Call Us</h3>
              <div className="text-gray-600 space-y-2">
                {company.phones.map((phone, i) => (
                  <p key={i}>{phone}</p>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">✉️</span>
              </div>
              <h3 className="text-xl font-bold text-dark mb-4">Email Us</h3>
              <div className="text-gray-600 space-y-2">
                {company.emails.map((email, i) => (
                  <p key={i}>{email}</p>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Map Section */}
          <AnimatedSection className="bg-white rounded-2xl shadow-sm overflow-hidden p-2">
            {/* 
              Using an iframe to embed Google Maps based on the address.
              C-48, Sector-63, Noida-201301
            */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1385493035384!2d77.38202537549914!3d28.625611675668612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce545a4a58b8f%3A0xc3f835fa9e924d55!2sSector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Precision Control Instruments Instruments Factory Location"
            ></iframe>
          </AnimatedSection>
        </div>
      </main>
    </PageTransition>
  );
};

export default Contact;
