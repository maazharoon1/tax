import React, { useState } from 'react';
import { MessageSquare, Search, Compass, Headphones, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ProcessSectionProps {
  onOpenBooking?: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenBooking }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      tag: 'CONSULT',
      title: 'Understand your financial situation.',
      desc: 'We begin with an in-depth conversation to understand your short-term filing needs, long-term wealth goals, entity relationships, and previous tax pain points.',
      deliverable: 'Initial Discovery Assessment & Custom Scope of Work',
      icon: MessageSquare,
      bullets: [
        'Review of prior 2 years tax returns',
        'Identification of immediate compliance deadlines',
        'Transparent flat-rate engagement terms'
      ]
    },
    {
      num: '02',
      tag: 'ANALYZE',
      title: 'Review your financial information.',
      desc: 'Our credentialed accountants and tax specialists perform a line-by-line review of your records, general ledgers, accounts, deductions, and state tax nexus.',
      deliverable: 'Comprehensive Financial & Tax Diagnostic Report',
      icon: Search,
      bullets: [
        'Audit-risk evaluation & variance check',
        'Unclaimed tax credits & depreciation audit',
        'Account & general ledger reconciliation'
      ]
    },
    {
      num: '03',
      tag: 'STRATEGIZE',
      title: 'Develop a personalized approach.',
      desc: 'We construct a customized strategy tailored to your entity or personal estate, structuring deductions, timing capital investments, and organizing clean filings.',
      deliverable: 'Tailored Tax & Advisory Strategic Roadmap',
      icon: Compass,
      bullets: [
        'Form 1040/1120/1065 filing execution',
        'Quarterly estimated tax schedule formulation',
        'Cash flow & retirement contribution optimization'
      ]
    },
    {
      num: '04',
      tag: 'SUPPORT',
      title: 'Provide ongoing guidance.',
      desc: 'Taxes and business growth don’t stop on April 15. We maintain continuous advisory channels, quarterly reviews, and on-demand document access year-round.',
      deliverable: 'Year-Round Client Portal & Quarterly Advisory Check-ins',
      icon: Headphones,
      bullets: [
        '24/7 access to digital document vault',
        'Mid-year and Q4 tax projection checkpoints',
        'Direct email and phone access to your dedicated advisor'
      ]
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
              Our Advisory Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              A Structured, 4-Step Path to Total Clarity.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Every client relationship follows a rigorous, repeatable process designed to eliminate guesswork and maximize precision.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;

            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className={`bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-200 cursor-pointer flex flex-col justify-between relative group ${
                  isSelected
                    ? 'border-navy-900 shadow-xl ring-2 ring-navy-900/10'
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Number & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl sm:text-4xl font-serif font-bold text-slate-300 group-hover:text-gold-500 transition-colors">
                      {step.num}
                    </span>
                    <span className="text-[11px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-slate-100 text-navy-900 border border-slate-200">
                      {step.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-serif font-bold text-navy-900 mb-2.5">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>

                {/* Bullets & Deliverable */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <div className="text-[11px] font-semibold text-slate-900 mb-1">
                    Key Outcomes:
                  </div>
                  {step.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Process CTA Bar */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-navy-900">
                Ready to begin with Step 01?
              </h4>
              <p className="text-xs text-slate-600">
                Initial consultations are conducted with a credentialed advisor, not a sales representative.
              </p>
            </div>
          </div>

          {onOpenBooking && (
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-sm"
            >
              <span>Schedule Step 01 Consultation</span>
              <ArrowRight className="w-4 h-4 text-gold-400" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
