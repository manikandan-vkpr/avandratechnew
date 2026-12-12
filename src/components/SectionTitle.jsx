import React from 'react';

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E5202B]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A9BFF]">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#33475B] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
