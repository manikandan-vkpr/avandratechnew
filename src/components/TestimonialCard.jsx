import React from 'react';
import { Quote, Star } from 'lucide-react';

function getInitials(name) {
  return String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function TestimonialCard({ testimonial }) {
  const hasRating =
    typeof testimonial.rating === 'number' &&
    testimonial.rating >= 1 &&
    testimonial.rating <= 5;
  const hasImage =
    typeof testimonial.image === 'string' && testimonial.image.trim().length > 0;

  return (
    <article className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 shadow-xs hover:shadow-lg transition-shadow duration-300">
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#0A9BFF]/10 text-[#0A9BFF] flex items-center justify-center">
            <Quote className="w-5 h-5" aria-hidden="true" />
          </div>

          {hasRating && (
            <div
              className="flex items-center gap-1"
              aria-label={`Rated ${testimonial.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={`w-4 h-4 ${
                    index < Math.round(testimonial.rating)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-200'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          )}
        </div>

        <blockquote className="text-sm sm:text-base text-[#33475B] leading-relaxed">
          &ldquo;{testimonial.message}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
        {hasImage ? (
          <img
            src={testimonial.image}
            alt={testimonial.name}
            loading="lazy"
            className="w-11 h-11 rounded-full object-cover border border-slate-200"
          />
        ) : (
          <div
            className="w-11 h-11 rounded-full bg-[#0A2540] text-white text-xs font-bold flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            {getInitials(testimonial.name)}
          </div>
        )}

        <div>
          <p className="text-sm font-bold text-[#0A2540]">{testimonial.name}</p>
          <p className="text-xs text-[#33475B]">
            {[testimonial.designation, testimonial.company].filter(Boolean).join(', ')}
          </p>
        </div>
      </footer>
    </article>
  );
}
