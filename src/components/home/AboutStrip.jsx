import React from "react";
import { motion } from "framer-motion";
import { company } from "../../data/companyInfo";
import StatCounter from "../ui/StatCounter";
import AnimatedSection from "../ui/AnimatedSection";

const AboutStrip = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
          <AnimatedSection className="lg:w-1/2" stagger={true}>
            <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-dark mb-8 leading-tight tracking-tight">
              Powering Industries Since <span className="text-primary">{company.founded}</span>
            </h3>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                {company.name} is a leading Servo Voltage Stabilizer
                Manufacturer. We are a 3 decade old production house with a main
                focus on manufacturing Servo Voltage Stabilizers & other Power
                line equipments and are well known for quality products &
                excellent services.
              </p>
              <p>
                We offer a wide range of electronic instruments as per the
                industry set norms and regulations. Our Engineers and
                Technicians make use of the latest machinery and equipment.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection className="lg:w-1/2" delay={0.2} animationType="slideLeft">
            <div className="relative group perspective-1000">
              <motion.div 
                whileHover={{ rotateY: -5, rotateX: 5, scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="aspect-video rounded-2xl overflow-hidden shadow-2xl relative z-10"
              >
                <img
                  src="/images/hero/DSC_2367.JPG"
                  alt="Precision Control Instruments Manufacturing Facility"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
              
              {/* Floating Stat Badge */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="absolute -bottom-8 -left-8 bg-primary text-white p-8 rounded-2xl shadow-2xl hidden md:block z-20 border border-white/10 glass-dark"
              >
                <div className="text-5xl font-extrabold mb-2 text-accent">
                  {company.experience}+
                </div>
                <div className="text-sm font-bold uppercase tracking-widest text-gray-300">
                  Years of<br />Excellence
                </div>
              </motion.div>
              
              {/* Decorative dots pattern */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:16px_16px] -z-10"></div>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats Row */}
        <AnimatedSection stagger={true} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-gray-100">
          {company.stats.map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl hover:bg-neutral transition-colors duration-300">
              <StatCounter
                value={stat.value}
                label={stat.label}
                suffix={
                  stat.label === "Years of Experience"
                    ? "+"
                    : stat.label === "Trusted Clients"
                      ? "K+"
                      : "+"
                }
              />
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutStrip;
