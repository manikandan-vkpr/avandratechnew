import React from 'react';
import { MessageSquareQuote, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import testimonials from '../data/testimonials.json';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scrollToSection';

export default function Testimonials() {
  const { ref, isVisible } = useReveal();
  const hasTestimonials = Array.isArray(testimonials) && testimonials.length > 0;

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionTitle
          eyebrow="Client Feedback"
          title="Trusted Partnerships, Built on Delivery"
          subtitle="Verified client reviews are published here as projects are completed and feedback is shared."
        />

        {hasTestimonials ? (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>
        ) : (
          <div className="mt-12 max-w-2xl mx-auto rounded-2xl border border-slate-200/90 bg-[#F5F8FC] p-8 sm:p-10 text-center">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#0A9BFF] flex items-center justify-center mx-auto shadow-xs">
              <MessageSquareQuote className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-[#0A2540]">
              Client Testimonials Coming Soon
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#33475B] leading-relaxed">
              We only feature authentic feedback directly from our clients. Start a
              conversation with us to discuss your upcoming project.
            </p>
            <div className="mt-6">
              <Button
                variant="secondary"
                size="md"
                onClick={() => scrollToSection('contact')}
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
