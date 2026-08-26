import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { Testimonial } from '../types';

export const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-7 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between relative">
      <div>
        {/* Star Rating & Quote Icon */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-gold-500">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
            ))}
          </div>
          <Quote className="w-6 h-6 text-slate-200" />
        </div>

        {/* Main Quote */}
        <p className="text-sm sm:text-base font-serif italic text-slate-800 mb-6 leading-relaxed">
          "{testimonial.quote}"
        </p>
      </div>

      {/* Author & Context */}
      <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
        <img
          src={testimonial.avatar}
          alt={testimonial.author}
          referrerPolicy="no-referrer"
          className="w-10 h-10 rounded-full object-cover border border-slate-200"
        />
        <div>
          <div className="text-xs font-bold text-navy-900">{testimonial.author}</div>
          <div className="text-[11px] text-slate-500">{testimonial.role} · {testimonial.companyType}</div>
          <div className="text-[10px] font-mono text-gold-700 mt-0.5">{testimonial.serviceReceived}</div>
        </div>
      </div>
    </div>
  );
};
