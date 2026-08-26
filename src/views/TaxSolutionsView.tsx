import React, { useState } from 'react';
import { 
  FileText, ShieldCheck, CheckCircle2, ArrowRight, UserCheck, 
  Building2, Compass, Calendar, AlertCircle, Sparkles, TrendingUp 
} from 'lucide-react';
import { PageId } from '../types';
import { TaxCalculator } from '../components/TaxCalculator';

interface TaxSolutionsViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const TaxSolutionsView: React.FC<TaxSolutionsViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [activeTab, setActiveTab] = useState<'individual' | 'business' | 'planning'>('individual');

  const individualSegments = [
    {
      title: 'Salaried Employees & Executives',
      desc: 'Form 1040 filings including complex equity compensation (RSUs, ISOs, ESPPs) and multi-state wage allocations.',
      items: ['Equity compensation reporting', 'Multi-state W-2 allocations', 'Pre-tax retirement deduction modeling']
    },
    {
      title: 'Freelancers & Independent Contractors',
      desc: 'Schedule C preparation, home office deduction audits, quarterly estimated tax schedules, and 1099-NEC consolidation.',
      items: ['Schedule C expense categorization', 'Mileage & vehicle deductions', 'Self-Employment Tax (SE) optimization']
    },
    {
      title: 'Self-Employed Professionals & Solo Practitioners',
      desc: 'Medical, legal, and financial independent practitioners transitioning from sole proprietorship to pass-through entities.',
      items: ['Entity structure suitability reviews', 'Solo 401(k) / SEP-IRA contributions', 'Audit-resistant expense logs']
    },
    {
      title: 'Active Investors & Real Estate Owners',
      desc: 'Schedule D capital gain/loss matching, Form 8949 reporting, Schedule E rental real estate depreciation, and 1031 exchanges.',
      items: ['Rental property depreciation schedules', 'Cost segregation alignment', 'Loss carryforward tracking']
    },
    {
      title: 'High-Income & Private Wealth Individuals',
      desc: 'Bespoke high-bracket strategies, Alternative Minimum Tax (AMT) avoidance, charitable trust allocations, and gift returns.',
      items: ['Alternative Minimum Tax planning', 'Donor-Advised Fund (DAF) structuring', 'Family wealth transfer coordination']
    }
  ];

  const businessSegments = [
    {
      title: 'Small & Mid-Sized Businesses (SMBs)',
      desc: 'Complete federal and state tax filings for operational businesses with inventory, local payroll, and physical facilities.',
      items: ['Form 1120 / 1120-S filings', 'State and local sales tax coordination', 'Tangible property expensing']
    },
    {
      title: 'General & Limited Partnerships',
      desc: 'Form 1065 compliance, capital account maintenance, special allocation rules, and prompt Schedule K-1 distribution to partners.',
      items: ['Form 1065 partnership filings', 'Partner capital accounts reconciliation', 'Timely Schedule K-1 generation']
    },
    {
      title: 'Corporations (C-Corps & S-Corps)',
      desc: 'Corporate income tax returns, officer reasonable compensation studies, retained earnings analysis, and state nexus audits.',
      items: ['Reasonable compensation documentation', 'Multi-state nexus determinations', 'Corporate franchise tax filings']
    },
    {
      title: 'Early-Stage Tech Startups & Seed Ventures',
      desc: 'Section 83(b) elections, R&D tax credit payroll offsets, SAFEs/convertible notes tax treatment, and QSBS eligibility reviews.',
      items: ['R&D Tax Credit payroll offsets', 'Section 83(b) election tracking', 'Qualified Small Business Stock (QSBS) review']
    },
    {
      title: 'Scaling Multi-Entity Enterprises',
      desc: 'Parent-subsidiary holding structures, intercompany transfer pricing, consolidated filings, and state apportionments.',
      items: ['Consolidated tax returns', 'Intercompany expense allocation', 'Apportionment factor optimization']
    }
  ];

  const planningDisciplines = [
    {
      title: 'Annual Strategic Tax Planning',
      desc: 'Forward-looking multi-year projection models designed to forecast upcoming liabilities before tax deadlines lock in.',
      icon: Calendar
    },
    {
      title: 'Business Structure & Entity Review',
      desc: 'Evaluating whether operating as an LLC, S-Corp, C-Corp, or Partnership yields optimal tax and liability posture.',
      icon: Building2
    },
    {
      title: 'Deduction & Credit Analysis',
      desc: 'Rigorous line-by-line review of legitimate operational deductions, Section 179 depreciation, and state tax credits.',
      icon: FileText
    },
    {
      title: 'Financial Forecasting & Scenario Modeling',
      desc: 'Simulating the tax impact of major capital investments, hiring plans, owner distributions, and real estate purchases.',
      icon: TrendingUp
    },
    {
      title: 'Year-End Strategic Planning Checkpoints',
      desc: 'Structured Q4 advisory sessions to execute time-sensitive retirement contributions, loss harvesting, and expense timing.',
      icon: Compass
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Tax Solutions & Strategy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Strategic Taxation for Every Profile.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Whether managing complex executive personal compensation or multi-state corporate tax compliance, our advisory team brings rigorous precision and proactive planning.
          </p>

          {/* Section Navigation Pills */}
          <div className="mt-8 inline-flex p-1 bg-white rounded-2xl border border-slate-200 shadow-2xs">
            <button
              onClick={() => setActiveTab('individual')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'individual'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Individual Tax
            </button>
            <button
              onClick={() => setActiveTab('business')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'business'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Business Tax
            </button>
            <button
              onClick={() => setActiveTab('planning')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'planning'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Strategic Tax Planning
            </button>
          </div>
        </div>

        {/* 1. INDIVIDUAL TAX TAB */}
        {activeTab === 'individual' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
              <div className="max-w-2xl mb-8">
                <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
                  Personal Tax Disciplines
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                  Individual Tax Preparation & Protection
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  Tailored filing support designed to ensure accuracy, eliminate filing penalties, and capture every legitimate credit.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {individualSegments.map((seg, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-md transition"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center font-serif font-bold text-xs mb-3">
                        0{idx + 1}
                      </div>
                      <h3 className="font-serif font-bold text-base text-navy-900 mb-2">
                        {seg.title}
                      </h3>
                      <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                        {seg.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 space-y-1.5">
                      {seg.items.map((it, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                          <span>{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. BUSINESS TAX TAB */}
        {activeTab === 'business' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
              <div className="max-w-2xl mb-8">
                <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
                  Corporate & Entity Tax
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                  Business Tax Strategy & Compliance
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  Comprehensive entity filing support across startups, LLCs, S-Corporations, C-Corporations, and partnerships.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {businessSegments.map((seg, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-md transition"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center font-serif font-bold text-xs mb-3">
                        0{idx + 1}
                      </div>
                      <h3 className="font-serif font-bold text-base text-navy-900 mb-2">
                        {seg.title}
                      </h3>
                      <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                        {seg.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 space-y-1.5">
                      {seg.items.map((it, iIdx) => (
                        <div key={iIdx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                          <span>{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. TAX PLANNING TAB */}
        {activeTab === 'planning' && (
          <div className="space-y-12 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
              <div className="max-w-2xl mb-8">
                <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
                  Forward-Looking Advisory
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                  Strategic Tax Planning
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  Proactive consultation designed to help individuals and businesses make informed, compliant financial decisions throughout the year.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {planningDisciplines.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-md transition"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-4">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif font-bold text-base text-navy-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-200 text-[11px] text-slate-500 font-mono">
                        Scheduled Review Included
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Embedded Interactive Tax Calculator */}
        <div className="mt-16">
          <TaxCalculator onBookConsultation={onOpenBooking} />
        </div>

        {/* Speak with a Tax Advisor Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl border border-navy-800">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
              Advisory Readiness
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Speak With a Senior Tax Advisor Today.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Review your upcoming filing requirements, explore multi-year deductions, and receive a clear, upfront engagement estimate.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full md:w-auto bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-sm flex items-center justify-center gap-2.5 shadow-xl transition active:scale-95 shrink-0"
          >
            <span>Speak With a Tax Advisor</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
