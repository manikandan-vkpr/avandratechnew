import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { iconMap } from '../utils/iconMap';
import { useReveal } from '../hooks/useReveal';

const STRENGTHS = [
  {
    title: 'Business-Focused Solutions',
    description:
      'Every website, application, and campaign is structured around clear business goals, usability, and long-term value.',
    icon: 'Target',
  },
  {
    title: 'Modern Technology',
    description:
      'We build with proven, up-to-date web technologies and clean architecture for dependable performance and maintainability.',
    icon: 'Cpu',
  },
  {
    title: 'Customized Development',
    description:
      'Solutions tailored to your workflows, brand identity, and operational requirements rather than rigid one-size-fits-all templates.',
    icon: 'SlidersHorizontal',
  },
  {
    title: 'Responsive and User-Friendly Design',
    description:
      'Intuitive, mobile-first interfaces crafted to deliver a seamless experience across desktops, tablets, and smartphones.',
    icon: 'Smartphone',
  },
  {
    title: 'Quality-Driven Development',
    description:
      'Careful attention to code structure, accessibility, security best practices, and cross-device testing before every release.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Ongoing Technical Support',
    description:
      'Dedicated post-launch assistance, updates, and guidance to keep your digital platforms running smoothly as you grow.',
    icon: 'Headphones',
  },
];

export default function WhyChooseUs() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="why-choose-us" className="py-20 sm:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionTitle
          eyebrow="Why Choose Us"
          title="A Dependable Partner for Digital Execution"
          subtitle="We focus on engineering reliability, clear communication, and practical digital craftsmanship."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {STRENGTHS.map((item) => {
            const Icon = iconMap[item.icon] || iconMap.ShieldCheck;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/90 bg-[#F5F8FC]/55 p-7 hover:bg-white hover:border-[#0A9BFF]/40 hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 text-[#0A9BFF] group-hover:bg-[#0A9BFF] group-hover:text-white group-hover:border-[#0A9BFF] flex items-center justify-center shadow-xs transition-colors duration-300">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0A2540]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#33475B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
