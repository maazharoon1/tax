import React from 'react';
import { 
  Building2, Receipt, Users, BarChart3, TrendingUp, DollarSign, 
  ShieldCheck, ArrowRight, CheckCircle2, Award, Sparkles 
} from 'lucide-react';
import { PageId } from '../types';
import { CASE_STUDIES } from '../data/mockData';
import { FinancialDashboardVisual } from '../components/FinancialDashboardVisual';

interface BusinessViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const BusinessView: React.FC<BusinessViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const businessServices = [
    {
      title: 'Business Tax Preparation',
      desc: 'Form 1120, 1120-S, 1065 corporate filings, multi-state sales tax nexus compliance, and state apportionment optimization.',
      icon: Building2,
      deliverable: 'Audit-ready annual return packages'
    },
    {
      title: 'Full-Cycle Bookkeeping',
      desc: 'Weekly transaction categorization, automated bank reconciliations, receipt matching, and clean balance sheet maintenance.',
      icon: Receipt,
      deliverable: 'Accurate general ledgers in real-time'
    },
    {
      title: 'Multi-State Payroll Support',
      desc: 'Automated direct deposits, tax withholdings, contractor 1099 disbursements, and quarterly 941/940 payroll compliance.',
      icon: Users,
      deliverable: 'Zero-error payroll runs on schedule'
    },
    {
      title: 'Financial Reporting',
      desc: 'GAAP-standard monthly Profit & Loss statements, balance sheets, cash flow summaries, and custom KPI dashboards.',
      icon: BarChart3,
      deliverable: 'Delivered by the 5th of each month'
    },
    {
      title: 'Cash Flow Planning',
      desc: 'Rolling 13-week cash forecasting models, working capital management, and runway calculations tied to live accounts receivable.',
      icon: DollarSign,
      deliverable: 'Eliminate liquidity bottlenecks'
    },
    {
      title: 'Budgeting & Variance Analysis',
      desc: 'Annual departmental budget creation, monthly actual-vs-budget variance reports, and margin analysis per revenue line.',
      icon: TrendingUp,
      deliverable: 'Executive budget control frameworks'
    },
    {
      title: 'Business Advisory',
      desc: 'Strategic counsel for expansion, capital expenditure evaluations, owner compensation structuring, and partner equity plans.',
      icon: ShieldCheck,
      deliverable: 'Quarterly executive strategy sessions'
    }
  ];

  const featuredCase = CASE_STUDIES[0];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Corporate & Commercial Advisory
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
            Financial Clarity for Growing Businesses.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            We deliver the financial back-office infrastructure, tax strategy, and executive insights required to scale your business with confidence.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-7 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition"
            >
              <span>Schedule a Business Consultation</span>
              <ArrowRight className="w-4 h-4 text-gold-400" />
            </button>
            <button
              onClick={() => onNavigate('bookkeeping')}
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition"
            >
              <span>View Bookkeeping Packages</span>
            </button>
          </div>
        </div>

        {/* 7 Core Business Services Grid */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-navy-900">
              Integrated Business Solutions
            </h2>
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider hidden sm:inline">
              7 Structured Disciplines
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {businessServices.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-lg hover:border-slate-300 transition duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-navy-900 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-bold text-base text-navy-900 mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-gold-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span>{svc.deliverable}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Interactive Financial Visual */}
        <div className="mb-20">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-1">
              Executive Reporting Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Real-Time Visibility Into Every Dollar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              How Vantage delivers monthly financial statements, operating margin diagnostics, and quarterly tax reserve funding.
            </p>
          </div>

          <FinancialDashboardVisual />
        </div>

        {/* Fictional Business Growth Story / Case Example */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-md">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
              Featured Client Growth Story
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              {featuredCase.title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
              <span>Client: {featuredCase.clientType}</span>
              <span>·</span>
              <span>Industry: {featuredCase.industry}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  The Operational Challenge
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {featuredCase.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Our Strategic Approach
                </h4>
                <div className="space-y-2">
                  {featuredCase.approach.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Business Outcome
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {featuredCase.outcome}
                </p>
              </div>
            </div>

            {/* Illustrative Metrics Box */}
            <div className="lg:col-span-5 bg-navy-900 text-white p-6 sm:p-7 rounded-2xl space-y-6">
              <span className="text-xs font-mono uppercase text-gold-400 tracking-wider font-bold block">
                Illustrative Measurable Impact
              </span>
              <div className="space-y-4">
                {featuredCase.illustrativeMetrics.map((m, mIdx) => (
                  <div key={mIdx} className="bg-navy-850 p-4 rounded-xl border border-navy-750">
                    <span className="text-xs text-slate-400 block mb-1">{m.label}</span>
                    <span className="text-2xl font-serif font-bold text-gold-400">{m.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                * Case study metrics illustrate outcomes from structured financial re-engineering and regular reconciliation cadences.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center space-y-4">
          <h3 className="text-2xl font-serif font-bold text-navy-900">
            Let's structure your business for its next stage of growth.
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Book an introductory session to review your current books and evaluate your tax posture.
          </p>
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold px-8 py-4 rounded-xl text-sm shadow-md transition"
          >
            <span>Schedule a Business Consultation</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
