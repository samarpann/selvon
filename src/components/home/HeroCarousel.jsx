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
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    image: "/images/hero/DSC_2367.JPG",
    eyebrow: "Established in 1986",
    headline: "India's Leading Manufacturer of Power Conditioning",
    subtext: "Delivering reliable, efficient, and robust power solutions for over 35 years.",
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
    subtext: "Designed with heavy-section electrolytic grade materials for industrial reliability.",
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
    subtext: "State-of-the-art IGBT technology without moving parts for instantaneous correction.",
    cta1: "Explore Products",
    cta1Link: "/products",
    cta2: "Learn More",
    cta2Link: "/about",
  },
];

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const titleReveal = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const textFade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const HeroCarousel = () => {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full bg-dark overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination, Keyboard]}
        effect="fade"
        speed={1500}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative h-full w-full overflow-hidden">
                {/* Parallax Background Image */}
                <motion.div
                  initial={{ scale: 1.2 }}
                  animate={{ scale: isActive ? 1 : 1.2 }}
                  transition={{ duration: 6, ease: "linear" }}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Glassmorphic Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80 backdrop-blur-[2px]"></div>
                </motion.div>

                {/* Content */}
                <div className="relative z-10 flex h-full items-center justify-center text-center">
                  <div className="container mx-auto px-4 sm:max-w-4xl">
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate={isActive ? "show" : "hidden"}
                    >
                      <motion.span
                        variants={textFade}
                        className="mb-4 inline-block text-accent font-bold uppercase tracking-[0.3em] text-sm md:text-base"
                      >
                        {slide.eyebrow}
                      </motion.span>
                      
                      <motion.h1
                        variants={titleReveal}
                        className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl drop-shadow-2xl"
                      >
                        {slide.headline}
                      </motion.h1>
                      
                      <motion.p
                        variants={textFade}
                        className="mb-10 text-lg text-gray-300 md:text-2xl font-light max-w-3xl mx-auto"
                      >
                        {slide.subtext}
                      </motion.p>
                      
                      <motion.div
                        variants={textFade}
                        className="flex flex-col sm:flex-row justify-center gap-6"
                      >
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Link
                            to={slide.cta1Link}
                            className="inline-block bg-primary hover:bg-white hover:text-primary text-white px-10 py-4 rounded-full font-bold transition-all duration-300 shadow-[0_0_20px_rgba(109,76,65,0.4)]"
                          >
                            {slide.cta1}
                          </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Link
                            to={slide.cta2Link}
                            className="inline-block bg-transparent border-2 border-white/50 text-white hover:bg-white hover:text-dark px-10 py-4 rounded-full font-bold transition-all duration-300 backdrop-blur-sm"
                          >
                            {slide.cta2}
                          </Link>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroCarousel;
