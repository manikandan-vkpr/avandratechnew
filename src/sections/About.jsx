import React from 'react';
import { Compass, Eye, Workflow } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { useReveal } from '../hooks/useReveal';

const PILLARS = [
  {
    title: 'Our Mission',
    description:
      'To empower businesses with reliable web platforms, seamless e-commerce experiences, custom software, and strategic digital marketing that support measurable business outcomes.',
    Icon: Compass,
    accent: 'text-[#0A9BFF] bg-[#0A9BFF]/10',
  },
  {
    title: 'Our Vision',
    description:
      'To be a trusted technology partner known for clean engineering, thoughtful user experience, and practical digital solutions that help organizations grow with confidence.',
    Icon: Eye,
    accent: 'text-[#E5202B] bg-[#E5202B]/10',
  },
  {
    title: 'Our Approach',
    description:
      'We listen closely to business requirements, design clear architectures, build with modern maintainable technologies, and collaborate transparently from planning to launch.',
    Icon: Workflow,
    accent: 'text-[#0A2540] bg-[#0A2540]/8',
  },
];

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#F5F8FC] border border-slate-200/80 p-7 sm:p-9 overflow-hidden">
              <div
                className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#0A9BFF]/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-[#E5202B]/8"
                aria-hidden="true"
              />

              <div className="relative space-y-5">
                <div className="flex items-center gap-3.5 bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs">
                  <img
                    src="/images/logo/avandra-icon.png"
                    alt="Avandra Technologies Emblem"
                    className="w-10 h-10 object-contain shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0A2540]">AVANDRA TECHNOLOGIES</p>
                    <p className="text-xs text-[#33475B]">
                      Strategy, Design &amp; Full-Stack Delivery
                    </p>
                  </div>
                </div>

                {/* Process Blueprint */}
                <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0A9BFF] mb-4">
                    How We Deliver Solutions
                  </p>
                  <div className="space-y-3.5">
                    {[
                      {
                        step: '01',
                        label: 'Discovery & Strategy',
                        detail: 'Aligning technology with business objectives',
                      },
                      {
                        step: '02',
                        label: 'UX & System Architecture',
                        detail: 'Intuitive interfaces and maintainable foundations',
                      },
                      {
                        step: '03',
                        label: 'Custom Engineering',
                        detail: 'Clean, responsive code built for performance',
                      },
                      {
                        step: '04',
                        label: 'Launch & Ongoing Support',
                        detail: 'Deployment readiness and continuous improvement',
                      },
                    ].map((item) => (
                      <div key={item.step} className="flex items-start gap-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0A2540] text-white text-[11px] font-bold shrink-0">
                          {item.step}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0A2540]">{item.label}</p>
                          <p className="text-xs text-[#33475B]">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7">
            <SectionTitle
              align="left"
              eyebrow="About Us"
              title="Building Digital Experiences That Drive Growth"
            />

            <p className="mt-6 text-base sm:text-lg text-[#33475B] leading-relaxed">
              At Avandra Technologies, we help businesses establish, strengthen, and grow
              their digital presence through innovative technology solutions. From
              professional websites and e-commerce platforms to custom web applications
              and digital marketing, we combine creativity, technology, and strategic
              thinking to deliver meaningful business outcomes.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4">
              {PILLARS.map(({ title, description, Icon, accent }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-[#F5F8FC]/60 p-5 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 transition-all duration-200"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${accent}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0A2540]">{title}</h3>
                    <p className="mt-1 text-sm text-[#33475B] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
