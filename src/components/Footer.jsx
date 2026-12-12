import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import company from '../data/company.json';
import services from '../data/services.json';
import { scrollToSection } from '../utils/scrollToSection';

const SOCIAL_META = [
  { key: 'linkedin', label: 'LinkedIn', Icon: Linkedin },
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
];

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Our Projects' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const configuredSocials = SOCIAL_META.filter(({ key }) => {
    const url = company.socialLinks?.[key];
    return typeof url === 'string' && url.trim().length > 0;
  });

  return (
    <footer className="bg-[#0A2540] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BFF] rounded-lg"
            >
              <img
                src="/images/logo/avandra-logo-white.png"
                alt={company.name}
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-slate-300/90 max-w-sm">
              {company.description}
            </p>

            {configuredSocials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {configuredSocials.map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={company.socialLinks[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0A9BFF] text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-slate-300 hover:text-[#0A9BFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="text-slate-300 hover:text-[#0A9BFF] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              {company.email && (
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-start gap-2.5 text-slate-300 hover:text-[#0A9BFF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#0A9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{company.email}</span>
                  </a>
                </li>
              )}

              {company.phone && company.phone.trim() && (
                <li>
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-2.5 text-slate-300 hover:text-[#0A9BFF] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0A9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{company.phone}</span>
                  </a>
                </li>
              )}

              {company.address && company.address.trim() && (
                <li className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="w-4 h-4 text-[#0A9BFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{company.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {company.name}. All rights reserved.
          </p>
          <p>Digital Marketing &amp; Web Development</p>
        </div>
      </div>
    </footer>
  );
}
