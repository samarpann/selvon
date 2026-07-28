import React from "react";
import { Helmet } from "react-helmet-async";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { clients } from "../data/clients";
import { testimonials } from "../data/testimonials";
import AnimatedSection from "../components/ui/AnimatedSection";
import ClientsStrip from "../components/home/ClientsStrip";
import PageTransition from "../components/ui/PageTransition";

const Clients = () => {
  return (
    <PageTransition className="flex flex-col min-h-screen bg-neutral">
      <Helmet>
        <title>Our Clients | Precision Control Instruments Instruments</title>
        <meta
          name="description"
          content="Trusted by leading organizations across industrial, commercial, and government sectors."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-primary text-white text-center">
        <AnimatedSection
          animationType="scaleUp"
          className="container mx-auto px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Valued Clients
          </h1>
          <p className="text-lg md:text-xl text-primary-light max-w-2xl mx-auto">
            Proudly powering the operations of major enterprises globally.
          </p>
        </AnimatedSection>
      </section>

      {/* Main Content */}
      <main className="flex-grow py-16">
        {/* Full Clients Strip */}
        <AnimatedSection animationType="fadeUp" className="mb-20">
          <ClientsStrip />
        </AnimatedSection>

        <div className="container mx-auto px-4">
          {/* Client Logo Grid (Static representation of top clients) */}
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark">
              Trusted by Industry Leaders
            </h2>
          </AnimatedSection>

          <AnimatedSection
            stagger={true}
            animationType="fadeUp"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-24"
          >
            {clients.map((client) => (
              <div
                key={client.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center aspect-square grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                {client.logo ? (
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "block";
                    }}
                  />
                ) : null}
                <div
                  className="font-bold text-gray-400 text-center"
                  style={{ display: client.logo ? "none" : "block" }}
                >
                  {client.name}
                </div>
              </div>
            ))}
          </AnimatedSection>

          {/* Testimonial Carousel */}
          <AnimatedSection
            animationType="slideRight"
            className="bg-white rounded-3xl shadow-xl overflow-hidden mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3">
              <div className="bg-dark text-white p-12 flex flex-col justify-center">
                <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">
                  Testimonials
                </h2>
                <h3 className="text-3xl font-bold mb-6">
                  What Our Clients Say
                </h3>
                <p className="text-gray-400">
                  We measure our success by the satisfaction of our clients and
                  the reliability of their operations.
                </p>
              </div>

              <div className="lg:col-span-2 p-12 bg-gray-50 flex items-center">
                <div className="w-full">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    pagination={{
                      clickable: true,
                      bulletActiveClass: "bg-primary",
                    }}
                    className="pb-12"
                  >
                    {testimonials.map((testimonial) => (
                      <SwiperSlide key={testimonial.id}>
                        <div className="p-4">
                          <div className="flex gap-1 mb-6">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <svg
                                key={i}
                                className="w-6 h-6 text-accent"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <p className="text-2xl text-dark font-medium italic mb-8 leading-relaxed">
                            "{testimonial.quote}"
                          </p>
                          <div>
                            <div className="font-bold text-lg text-primary">
                              {testimonial.name}
                            </div>
                            <div className="text-gray-500">
                              {testimonial.company}
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </PageTransition>
  );
};

export default Clients;
