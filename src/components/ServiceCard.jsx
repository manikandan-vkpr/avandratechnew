import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { iconMap } from '../utils/iconMap';

const ACCENT_STYLES = {
  red: {
    iconWrap: 'bg-[#E5202B]/10 text-[#E5202B] group-hover:bg-[#E5202B] group-hover:text-white',
    topBar: 'group-hover:border-t-[#E5202B]',
  },
  blue: {
    iconWrap: 'bg-[#0A9BFF]/10 text-[#0A9BFF] group-hover:bg-[#0A9BFF] group-hover:text-white',
    topBar: 'group-hover:border-t-[#0A9BFF]',
  },
  navy: {
    iconWrap: 'bg-[#0A2540]/8 text-[#0A2540] group-hover:bg-[#0A2540] group-hover:text-white',
    topBar: 'group-hover:border-t-[#0A2540]',
  },
};

export default function ServiceCard({ service, onLearnMore }) {
  const Icon = iconMap[service.icon] || iconMap.Globe;
  const style = ACCENT_STYLES[service.accent] || ACCENT_STYLES.blue;

  return (
    <article
      className={`group flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 border-t-4 border-t-transparent p-7 sm:p-8 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300 ${style.topBar}`}
    >
      <div>
        <div
          className={`inline-flex items-center justify-center w-13 h-13 rounded-xl transition-colors duration-300 ${style.iconWrap}`}
        >
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>

        <h3 className="mt-6 text-xl font-bold text-[#0A2540]">
          {service.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base text-[#33475B] leading-relaxed">
          {service.description}
        </p>

        {Array.isArray(service.offerings) && service.offerings.length > 0 && (
          <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
            {service.offerings.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#33475B]">
                <Check
                  className="w-4 h-4 text-[#0A9BFF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-7 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onLearnMore?.(service.title)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A9BFF] hover:text-[#0A2540] transition-colors cursor-pointer group/link"
        >
          <span>Learn More</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
