import React from 'react';
import { ArrowRight, Code2, ShoppingBag, Layers, TrendingUp, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import { scrollToSection } from '../utils/scrollToSection';

const CAPABILITY_PILLS = [
  { label: 'Website Development', Icon: Code2 },
  { label: 'E-commerce Solutions', Icon: ShoppingBag },
  { label: 'Custom Web Apps', Icon: Layers },
  { label: 'Digital Marketing', Icon: TrendingUp },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FC]/60 to-[#F5F8FC]"
    >
      {/* Subtle architectural background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#0A9BFF]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#E5202B]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-7">
            <div className="animate-hero-in inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E5202B]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0A2540]">
                Digital Engineering &amp; Growth Partner
              </span>
            </div>

            <h1 className="animate-hero-in-delay-1 text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#0A2540] leading-[1.12] tracking-tight">
              Transform Your Business with{' '}
              <span className="text-[#0A9BFF]">Digital Innovation</span>
            </h1>

            <p className="animate-hero-in-delay-2 mt-6 text-base sm:text-lg text-[#33475B] leading-relaxed max-w-2xl">
              We help businesses grow through innovative web development, powerful
              e-commerce solutions, and result-driven digital marketing strategies.
            </p>

            <div className="animate-hero-in-delay-3 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="justify-center"
              >
                <span>Let&apos;s Talk Business</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('services')}
                className="justify-center"
              >
                Explore Our Services
              </Button>
            </div>

            <div className="animate-hero-in-delay-3 mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CAPABILITY_PILLS.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A2540]"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#0A9BFF]/10 text-[#0A9BFF] flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none animate-hero-in-delay-2">
              <div className="relative rounded-2xl bg-[#0A2540] p-6 sm:p-7 shadow-2xl shadow-[#0A2540]/15 border border-slate-800/70">
                {/* Top Window Chrome */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5202B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0A9BFF]" />
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/logo/avandra-icon.svg"
                      alt=""
                      className="w-5 h-5"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-300">
                      Digital Architecture
                    </span>
                  </div>
                </div>

                {/* Inner Modular Cards */}
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl bg-[#113152] p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-slate-300">
                        Unified Web &amp; Commerce Stack
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0A9BFF]/20 text-[#0A9BFF]">
                        Scalable
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 320 96"
                      className="w-full h-24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="84" x2="320" y2="84" stroke="#1E466E" strokeWidth="1" />
                      <line x1="0" y1="52" x2="320" y2="52" stroke="#1E466E" strokeDasharray="4 4" strokeWidth="1" />
                      <line x1="0" y1="20" x2="320" y2="20" stroke="#1E466E" strokeDasharray="4 4" strokeWidth="1" />
                      <path
                        d="M8 78 C58 72, 92 56, 138 46 C184 36, 224 40, 308 14 L308 84 L8 84 Z"
                        fill="#0A9BFF"
                        fillOpacity="0.18"
                      />
                      <path
                        d="M8 78 C58 72, 92 56, 138 46 C184 36, 224 40, 308 14"
                        stroke="#0A9BFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="138" cy="46" r="4.5" fill="#FFFFFF" stroke="#0A9BFF" strokeWidth="2.5" />
                      <circle cx="308" cy="14" r="5" fill="#E5202B" stroke="#FFFFFF" strokeWidth="2" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Web &amp; Apps
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-white">
                        Custom Engineered
                      </p>
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-[#0A9BFF]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Responsive UI</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Digital Growth
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-white">
                        Search &amp; Paid
                      </p>
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-[#E5202B]" />
                        <span>Targeted Strategy</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Brand Mark Card */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-6 rounded-xl bg-white px-4 py-3 shadow-lg shadow-slate-900/10 border border-slate-200/80 animate-float-slow">
                <img
                  src="/images/logo/avandra-icon.png"
                  alt=""
                  className="w-8 h-8 object-contain"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-[#0A2540]">AVANDRA TECHNOLOGIES</p>
                  <p className="text-[11px] text-[#33475B]">Web • E-commerce • Marketing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
