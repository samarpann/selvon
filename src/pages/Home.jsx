import React from "react";
import { Helmet } from "react-helmet-async";
import HeroCarousel from "../components/home/HeroCarousel";
import AboutStrip from "../components/home/AboutStrip";
import FeaturedProducts from "../components/home/FeaturedProducts";
import ClientsStrip from "../components/home/ClientsStrip";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>
          Home | Precision Control Instruments Instruments Pvt. Ltd.
        </title>
        <meta
          name="description"
          content="India's Leading Manufacturer of Power Conditioning Equipment. Over 35 years of experience."
        />
      </Helmet>

      <main className="flex-grow pt-16">
        <HeroCarousel />
        <AboutStrip />
        <FeaturedProducts />
        <ClientsStrip />
      </main>
    </div>
  );
};

export default Home;
