import React, { useState } from 'react';
import { 
  Building2, CheckCircle2, TrendingUp, ArrowRight, 
  BarChart3, ShieldCheck, Sparkles, Filter 
} from 'lucide-react';
import { PageId, CaseStudy } from '../types';
import { CASE_STUDIES } from '../data/mockData';

interface CaseStudiesViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const industries = ['All', 'SaaS & Technology', 'Professional Services', 'E-Commerce & Retail'];

  const filteredCases = CASE_STUDIES.filter((cs) => {
    if (selectedIndustry === 'All') return true;
    return cs.industry === selectedIndustry;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Measurable Client Outcomes
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Case Studies in Financial Precision.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Real-world demonstrations of how our structured tax planning, multi-state bookkeeping, and financial modeling solve intricate business challenges.
          </p>

          {/* Industry Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedIndustry === ind
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Detailed Cards */}
        <div className="space-y-12 mb-20">
          {filteredCases.map((cs) => (
            <div
              key={cs.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition p-8 sm:p-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-6 mb-8 gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-gold-600">
                    {cs.industry} · {cs.clientType}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 mt-1">
                    {cs.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200 font-semibold">
                    Multi-Discipline Engagement
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      The Operational Challenge
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                      {cs.challenge}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Strategic Implementation
                    </h3>
                    <div className="space-y-2">
                      {cs.approach.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Business Outcome & Value Delivered
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {cs.outcome}
                    </p>
                  </div>
                </div>

                {/* Metrics Box */}
                <div className="lg:col-span-5 bg-navy-900 text-white rounded-2xl p-6 sm:p-7 space-y-6 shadow-md">
                  <span className="text-xs font-mono uppercase text-gold-400 tracking-wider font-bold block">
                    Illustrative Impact Summary
                  </span>
                  <div className="space-y-4">
                    {cs.illustrativeMetrics.map((m, idx) => (
                      <div key={idx} className="bg-navy-850 p-4 rounded-xl border border-navy-750">
                        <span className="text-xs text-slate-400 block mb-1">{m.label}</span>
                        <span className="text-2xl font-serif font-bold text-gold-400">{m.value}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed border-t border-navy-800 pt-3">
                    * Metrics reflect historical client scenario benchmarks and illustrative re-engineering results.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl space-y-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Achieve similar clarity for your enterprise.
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Book a confidential discovery review with a senior partner to assess your current tax structure.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-sm shadow-md transition active:scale-95"
            >
              <span>Schedule Case Discovery Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
