import React from "react";
import { company } from "../../data/companyInfo";
import StatCounter from "../ui/StatCounter";
import AnimatedSection from "../ui/AnimatedSection";

const AboutStrip = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          <AnimatedSection className="lg:w-1/2">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">
              About Us
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight">
              Powering Industries Since {company.founded}
            </h3>
            <div className="space-y-4 text-gray-600">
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
                Technicians make use of the latest machinery and equipment. Our
                Power Line Equipments are known for their rich attributes such
                as less heating, high efficiency, and low power consumption.
              </p>
              <p>
                We have a proven track record of more than {company.experience}{" "}
                years in manufacturing highly reliable and efficient Servo
                Voltage Stabilizers and other Power-line equipment. Our motto is
                total commitment towards customer satisfaction.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection className="lg:w-1/2" delay={0.2}>
            <div className="relative">
              <div className="aspect-video rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hero/DSC_2367.JPG"
                  alt="Precision Control Instruments Manufacturing Facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-lg shadow-xl hidden md:block">
                <div className="text-4xl font-bold mb-1">
                  {company.experience}
                </div>
                <div className="text-sm font-semibold uppercase tracking-wider">
                  Years of
                  <br />
                  Trust
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats Row */}
        <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-100">
          {company.stats.map((stat, index) => (
            <StatCounter
              key={index}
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
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutStrip;
