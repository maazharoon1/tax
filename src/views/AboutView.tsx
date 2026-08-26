import React from 'react';
import { 
  ShieldCheck, Award, Users, Compass, CheckCircle2, 
  ArrowRight, HeartHandshake, Eye, Lock, Sparkles, TrendingUp 
} from 'lucide-react';
import { PageId } from '../types';
import { TrustSection } from '../components/TrustSection';

interface AboutViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const values = [
    {
      title: 'Integrity',
      desc: 'We operate with uncompromising ethical discipline, adhering strictly to fiduciary duties and IRS Circular 230 standards in every client filing.',
      icon: ShieldCheck,
    },
    {
      title: 'Precision',
      desc: 'Financial advisory permits zero tolerance for approximation. Every journal entry, general ledger line, and tax return is reconciled with meticulous rigor.',
      icon: Award,
    },
    {
      title: 'Transparency',
      desc: 'No hidden billable hours or surprise year-end invoices. All services operate under agreed scopes of work and clear upfront engagement fees.',
      icon: Eye,
    },
    {
      title: 'Confidentiality',
      desc: 'We protect your sensitive corporate records and personal returns using enterprise-grade 256-bit encryption and strict SOC2 vault protocols.',
      icon: Lock,
    },
    {
      title: 'Long-Term Thinking',
      desc: 'Tax compliance is a tactical snapshot; strategic advisory is a multi-year horizon. We structure entities and assets to compound wealth across generations.',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            The Vantage Philosophy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
            Built Around Better Financial Decisions.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            We bridge complex tax code with clear, proactive strategy—transforming annual filing obligations into actionable advantages for individuals and growing enterprises.
          </p>
        </div>

        {/* Story & Mission Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* Our Story */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm space-y-4">
            <span className="text-xs font-mono uppercase text-gold-600 font-bold tracking-wider">
              Our Origin
            </span>
            <h2 className="text-2xl font-serif font-bold text-navy-900">
              Founded on the Principle of Proactive Guidance.
            </h2>
            <div className="text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                Vantage Tax & Advisory was established to solve a fundamental frustration in traditional accounting: the reactive year-end scramble. For too long, individuals and business founders received static tax returns long after opportunities to structure deductions, defer income, or optimize entity classifications had passed.
              </p>
              <p>
                We engineered a new standard—pairing cloud-enabled bookkeeping and real-time controllership with year-round strategic tax counsel. Today, our credentialed advisors manage over 2,500 client relationships nationwide with unwavering commitment to clarity.
              </p>
            </div>
          </div>

          {/* Our Mission */}
          <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
                Our Purpose
              </span>
              <h2 className="text-2xl font-serif font-bold text-white">
                Our Mission & Client Commitment.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                To deliver clarity in every number, eliminate tax compliance anxiety, and empower founders, executives, and families to compound their wealth through transparent, forward-looking financial advisory.
              </p>
            </div>

            <div className="pt-6 border-t border-navy-800 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                <span>Dedicated partner assignment for every account</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                <span>24-hour response SLA on all client inquiries</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                <span>100% cloud-reconciled financial infrastructure</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Core Values Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
              Foundational Principles
            </span>
            <h2 className="text-3xl font-serif font-bold text-navy-900">
              The Values That Guide Every Calculation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200 shadow-2xs hover:shadow-md transition duration-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-navy-900 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-navy-900">
                    {v.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Consultative Approach Showcase */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 mb-20 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono uppercase text-gold-600 font-bold tracking-wider">
                The Consultative Difference
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                Not Just Tax Fillers. Strategic Financial Partners.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Automated tax software and commoditized tax preparers only record the past. Our advisors look forward—analyzing upcoming cash flows, entity transitions, capital investments, and multi-state developments to protect your earnings before tax liabilities lock in.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('team')}
                  className="bg-navy-900 hover:bg-navy-800 text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
                >
                  <span>Meet Our Advisory Leadership</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </button>
                <button
                  onClick={onOpenBooking}
                  className="bg-slate-100 hover:bg-slate-200 text-navy-900 px-6 py-3 rounded-xl text-xs font-semibold transition"
                >
                  <span>Schedule Introductory Call</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 text-xs text-slate-700">
              <div className="font-serif font-bold text-sm text-navy-900 mb-2">
                What to Expect as a Client:
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>Quarterly check-ins to review estimated tax vouchers</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>Immediate alerts on state & federal regulatory shifts</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>Seamless handoffs between monthly books and year-end returns</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                <span>Single encrypted client vault for all financial documents</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Trust Embed */}
        <TrustSection onOpenBooking={onOpenBooking} />
      </div>
    </div>
  );
};
