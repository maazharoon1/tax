import React from 'react';
import { Calculator, ShieldCheck, AlertCircle, Sparkles, BookOpen, ArrowRight, HelpCircle } from 'lucide-react';
import { PageId } from '../types';
import { TaxCalculator } from '../components/TaxCalculator';

interface CalculatorViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Baseline Modeling Tool
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Interactive Federal Tax Calculator.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Model your estimated baseline federal liability, compare standard versus itemized deductions, and see the immediate tax benefits of retirement contributions.
          </p>
        </div>

        {/* Embedded Calculator */}
        <div className="mb-16">
          <TaxCalculator onBookConsultation={onOpenBooking} />
        </div>

        {/* Educational Cards for Tax Planning */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-navy-900 flex items-center justify-center border border-slate-200">
              <Sparkles className="w-5 h-5 text-gold-600" />
            </div>
            <h3 className="font-serif font-bold text-base text-navy-900">
              Marginal vs. Effective Rate
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your <strong>marginal rate</strong> is the tax paid on your highest dollar of income, whereas your <strong>effective rate</strong> is the true blended percentage of total tax divided by gross income.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-navy-900 flex items-center justify-center border border-slate-200">
              <BookOpen className="w-5 h-5 text-gold-600" />
            </div>
            <h3 className="font-serif font-bold text-base text-navy-900">
              Above-the-Line Adjustments
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Traditional 401(k), SEP-IRA, and HSA contributions reduce your Adjusted Gross Income (AGI) dollar-for-dollar, lowering your taxable base before standard or itemized deductions are applied.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-navy-900 flex items-center justify-center border border-slate-200">
              <ShieldCheck className="w-5 h-5 text-gold-600" />
            </div>
            <h3 className="font-serif font-bold text-base text-navy-900">
              Self-Employment FICA Taxes
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Freelancers and solo proprietors pay 15.3% Self-Employment Tax (Social Security & Medicare) on net earnings. Forming an S-Corporation can often optimize distribution splits legally.
            </p>
          </div>
        </div>

        {/* Advisory CTA Banner */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Want a comprehensive, personalized tax review?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our CPAs review your actual W-2s, 1099s, K-1s, and investment statements to discover tax credits and legal deductions that automated software misses.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95 shrink-0 shadow-md"
          >
            <span>Book Personalized Review</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
