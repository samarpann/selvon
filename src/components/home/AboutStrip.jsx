import React from 'react';
import { company } from '../../data/companyInfo';
import StatCounter from '../ui/StatCounter';
import AnimatedSection from '../ui/AnimatedSection';

const AboutStrip = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          <AnimatedSection className="lg:w-1/2">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight">
              Powering Industries Since {company.founded}
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                {company.name} has been at the forefront of providing robust and reliable power conditioning solutions for over {company.experience} years.
              </p>
              <p>
                Our rigorous quality standards and innovative engineering have made us the preferred choice for industrial, commercial, and government sectors across India and globally.
              </p>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="lg:w-1/2" delay={0.2}>
            <div className="relative">
              <div className="aspect-video rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="/src/assets/images/hero/DSC_2367.JPG" 
                  alt="Selvon Manufacturing Facility" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-lg shadow-xl hidden md:block">
                <div className="text-4xl font-bold mb-1">{company.experience}</div>
                <div className="text-sm font-semibold uppercase tracking-wider">Years of<br/>Trust</div>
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
              suffix={stat.label === "Years of Experience" ? "+" : (stat.label === "Trusted Clients" ? "K+" : "+")} 
            />
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutStrip;
