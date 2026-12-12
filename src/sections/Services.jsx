import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import services from '../data/services.json';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scrollToSection';

export default function Services({ onSelectService }) {
  const { ref, isVisible } = useReveal();

  const handleLearnMore = (serviceTitle) => {
    onSelectService?.(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F5F8FC]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionTitle
          eyebrow="Our Services"
          title="End-to-End Digital Solutions for Your Business"
          subtitle="From building a strong online foundation to scaling operations with custom software and targeted marketing, we deliver focused solutions tailored to your goals."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onLearnMore={handleLearnMore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
