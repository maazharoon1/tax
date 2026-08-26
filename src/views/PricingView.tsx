import React, { useState } from 'react';
import { 
  Check, ArrowRight, ShieldCheck, HelpCircle, AlertCircle, 
  Sparkles, DollarSign, Calculator, FileText 
} from 'lucide-react';
import { PageId, PricingItem } from '../types';
import { PRICING_ITEMS } from '../data/mockData';
import { PricingCard } from '../components/PricingCard';

interface PricingViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onSelectPricingItem: (item: PricingItem) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectPricingItem,
}) => {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Individual' | 'Business' | 'Advisory'>('All');

  const filteredItems = PRICING_ITEMS.filter((item) => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Individual') return item.category.toLowerCase().includes('individual') || item.category.toLowerCase().includes('tax');
    if (filterCategory === 'Business') return item.category.toLowerCase().includes('business') || item.category.toLowerCase().includes('bookkeeping');
    if (filterCategory === 'Advisory') return item.category.toLowerCase().includes('advisory') || item.category.toLowerCase().includes('planning');
    return true;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Transparent Advisory Engagements
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Clear, Predictable Pricing Without Surprises.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            We believe in upfront, transparent pricing. Every engagement begins with a clear scope of work and agreed-upon milestones.
          </p>

          {/* Illustrative Notice Pill */}
          <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-gold-600 shrink-0" />
            <span>Pricing models shown are illustrative baseline tiers and reflect standard entity complexity.</span>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-8 inline-flex p-1 bg-white rounded-xl border border-slate-200 shadow-2xs">
            {['All', 'Individual', 'Business', 'Advisory'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat as any)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                  filterCategory === cat
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {cat} Plans
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards Grid (5 Core Plans) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredItems.map((item) => (
            <PricingCard
              key={item.id}
              item={item}
              onSelect={(p) => onSelectPricingItem(p)}
            />
          ))}
        </div>

        {/* Custom Corporate Scope Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 mb-20 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-mono uppercase text-gold-600 font-bold tracking-wider">
                Multi-Entity & Enterprise Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                Operating multi-tiered holding companies or multi-state subsidiaries?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We craft custom master services agreements that bundle cross-entity tax preparation, multi-state payroll withholdings, automated accounts payable, and quarterly board presentations.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={onOpenBooking}
                className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
              >
                <span>Request Enterprise Scope</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </button>
              <button
                onClick={() => onNavigate('calculator')}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <Calculator className="w-4 h-4 text-gold-600" />
                <span>Estimate Personal Tax</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing FAQ Section */}
        <div className="bg-slate-100/70 rounded-3xl border border-slate-200 p-8 sm:p-12">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
              Billing Transparency
            </span>
            <h3 className="text-2xl font-serif font-bold text-navy-900">
              Frequently Asked Questions About Fees
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-serif font-bold text-sm text-navy-900">
                Are there surprise fees during tax season?
              </h4>
              <p className="text-slate-600 leading-relaxed">
                No. If additional complexity is discovered (e.g. undisclosed multi-state real estate K-1s), we provide a written estimate and obtain your approval before proceeding.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-serif font-bold text-sm text-navy-900">
                Are bookkeeping plans locked into long-term contracts?
              </h4>
              <p className="text-slate-600 leading-relaxed">
                All monthly bookkeeping packages operate on a flexible 30-day notice agreement. You retain 100% ownership of your cloud accounting data at all times.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-serif font-bold text-sm text-navy-900">
                Does tax planning include preparation?
              </h4>
              <p className="text-slate-600 leading-relaxed">
                Our Strategic Tax Planning engagement is an intensive consultative roadmap. When you file with Vantage, a credit from your planning engagement is applied to your filing fee.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <h4 className="font-serif font-bold text-sm text-navy-900">
                What payment methods are accepted?
              </h4>
              <p className="text-slate-600 leading-relaxed">
                We accept major corporate credit cards, automated ACH direct debits, and verified wire transfers through our secure client portal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
