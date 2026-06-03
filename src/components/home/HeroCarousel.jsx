import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Navigation,
  Pagination,
  Keyboard,
} from "swiper/modules";
import { Link } from "react-router-dom";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    image: "/images/hero/DSC_2367.JPG", // Ensure image exists or will gracefully fail
    eyebrow: "Established in 1986",
    headline: "India's Leading Manufacturer of Power Conditioning Equipment",
    subtext:
      "Delivering reliable, efficient, and robust power solutions for over 35 years.",
    cta1: "Our Products",
    cta1Link: "/products",
    cta2: "Enquire Now",
    cta2Link: "/enquire",
  },
  {
    id: 2,
    image: "/images/hero/DSC_2368.JPG",
    eyebrow: "Stringent Quality Standards",
    headline: "Servo Controlled Voltage Stabilizers",
    subtext:
      "Designed with heavy-section electrolytic grade materials for industrial reliability.",
    cta1: "View Range",
    cta1Link: "/products",
    cta2: "Contact Us",
    cta2Link: "/contact",
  },
  {
    id: 3,
    image: "/images/hero/DSC_2369.JPG",
    eyebrow: "Advanced Technology",
    headline: "Static Voltage Stabilizers & UPS",
    subtext:
      "State-of-the-art IGBT technology without moving parts for instantaneous correction.",
    cta1: "Explore Products",
    cta1Link: "/products",
    cta2: "Learn More",
    cta2Link: "/about",
  },
];

const HeroCarousel = () => {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full bg-dark">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination, Keyboard]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* Dark Overlay for Text Readability */}
                <div className="absolute inset-0 bg-black/60"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 flex h-full items-center justify-center text-center">
                <div className="container mx-auto px-4 sm:max-w-3xl">
                  <span
                    className="mb-4 inline-block text-accent font-semibold uppercase tracking-wider animate-fade-up"
                    style={{ animationDelay: "0.1s" }}
                  >
                    {slide.eyebrow}
                  </span>
                  <h1
                    className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl animate-fade-up"
                    style={{ animationDelay: "0.3s" }}
                  >
                    {slide.headline}
                  </h1>
                  <p
                    className="mb-8 text-lg text-neutral/90 md:text-xl animate-fade-up"
                    style={{ animationDelay: "0.5s" }}
                  >
                    {slide.subtext}
                  </p>
                  <div
                    className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-up"
                    style={{ animationDelay: "0.7s" }}
                  >
                    <Link
                      to={slide.cta1Link}
                      className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-md font-semibold transition-colors duration-300"
                    >
                      {slide.cta1}
                    </Link>
                    <Link
                      to={slide.cta2Link}
                      className="bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-white px-8 py-3 rounded-md font-semibold transition-colors duration-300"
                    >
                      {slide.cta2}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroCarousel;
