import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import company from '../data/company.json';
import { useReveal } from '../hooks/useReveal';

const SOCIAL_META = [
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
];

export default function Contact({ selectedService }) {
  const { ref, isVisible } = useReveal();

  const configuredSocials = SOCIAL_META.filter(({ key }) => {
    const url = company.socialLinks?.[key];
    return typeof url === 'string' && url.trim().length > 0;
  });

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F5F8FC]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <SectionTitle
              align="left"
              eyebrow="Contact Us"
              title="Let's Build Something Great Together"
              subtitle="Have a project in mind? Tell us about your business requirements, and let's explore how we can help you achieve your digital goals."
            />

            <div className="mt-8 space-y-4">
              {company.email && (
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-start gap-4 rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:border-[#0A9BFF]/50 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A9BFF]/10 text-[#0A9BFF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Us
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-bold text-[#0A2540] break-all">
                      {company.email}
                    </p>
                  </div>
                </a>
              )}

              {company.phone && company.phone.trim() && (
                <a
                  href={`tel:${company.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-4 rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:border-[#0A9BFF]/50 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A9BFF]/10 text-[#0A9BFF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Call Us
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-bold text-[#0A2540]">
                      {company.phone}
                    </p>
                  </div>
                </a>
              )}

              {company.address && company.address.trim() && (
                <div className="flex items-start gap-4 rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs">
                  <div className="w-11 h-11 rounded-xl bg-[#0A2540]/8 text-[#0A2540] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-[#0A2540]">
                      {company.address}
                    </p>
                  </div>
                </div>
              )}

              {configuredSocials.length > 0 && (
                <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Connect With Us
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {configuredSocials.map(({ key, label, Icon }) => (
                      <a
                        key={key}
                        href={company.socialLinks[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F5F8FC] text-xs font-semibold text-[#0A2540] hover:bg-[#0A9BFF] hover:text-white transition-colors"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <ContactForm preselectedService={selectedService} />
          </div>
        </div>
      </div>
    </section>
  );
}
