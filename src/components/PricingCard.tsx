import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PricingItem, BookkeepingPackage } from '../types';

interface PricingCardProps {
  item: PricingItem;
  onSelect: (item: PricingItem) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ item, onSelect }) => {
  const isPopular = item.badge === 'Popular' || item.badge === 'Strategic';

  return (
    <div
      className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 relative ${
        isPopular
          ? 'bg-white border-2 border-navy-900 shadow-xl'
          : 'bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-lg'
      }`}
    >
      {item.badge && (
        <div className="absolute -top-3 right-6">
          <span
            className={`text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs ${
              isPopular
                ? 'bg-navy-900 text-gold-400 border border-navy-800'
                : 'bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {item.badge}
          </span>
        </div>
      )}

      <div>
        <span className="text-xs font-mono uppercase text-slate-500 tracking-wider font-semibold block mb-1">
          {item.category}
        </span>
        <h3 className="text-xl font-serif font-bold text-navy-900 mb-2">
          {item.title}
        </h3>
        <p className="text-xs text-slate-600 mb-6 leading-relaxed">
          {item.description}
        </p>

        {/* Price display */}
        <div className="mb-6 pb-6 border-b border-slate-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              {item.price}
            </span>
            {item.cadence && (
              <span className="text-xs text-slate-500 font-medium">
                / {item.cadence}
              </span>
            )}
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            * Illustrative baseline pricing
          </span>
        </div>

        {/* Feature List */}
        <div className="space-y-2.5 mb-8 text-xs text-slate-700">
          {item.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" />
              </div>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(item)}
        className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
          isPopular
            ? 'bg-navy-900 hover:bg-navy-800 text-white shadow-md'
            : 'bg-slate-100 hover:bg-slate-200 text-navy-900'
        }`}
      >
        <span>{item.buttonText}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const BookkeepingPackageCard: React.FC<{
  pkg: BookkeepingPackage;
  onSelect: (pkg: BookkeepingPackage) => void;
}> = ({ pkg, onSelect }) => {
  return (
    <div
      className={`bg-white rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 relative border ${
        pkg.popular
          ? 'border-2 border-navy-900 shadow-2xl ring-4 ring-navy-900/5'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'
      }`}
    >
      {pkg.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="bg-gold-500 text-navy-950 text-[11px] font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
            Most Popular Package
          </span>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-serif font-bold text-navy-900">
            {pkg.name}
          </h3>
          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
            {pkg.transactionLimit}
          </span>
        </div>

        <p className="text-xs text-slate-600 mb-5 leading-relaxed">
          {pkg.description}
        </p>

        {/* Pricing */}
        <div className="mb-5 pb-5 border-b border-slate-100">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-serif font-bold text-navy-900">
              ${pkg.price}
            </span>
            <span className="text-xs text-slate-500 font-medium">/ month</span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            Ideal for: {pkg.idealFor}
          </span>
        </div>

        {/* Feature List */}
        <div className="space-y-3 mb-8 text-xs text-slate-700">
          {pkg.features.map((feat, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" />
              </div>
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(pkg)}
        className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
          pkg.popular
            ? 'bg-navy-900 hover:bg-navy-800 text-white shadow-md'
            : 'bg-slate-100 hover:bg-slate-200 text-navy-900'
        }`}
      >
        <span>Choose {pkg.name} Plan</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
