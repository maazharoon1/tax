import React from 'react';
import { 
  FileSpreadsheet, Receipt, DollarSign, BarChart3, ShieldCheck, 
  ArrowRight, CheckCircle2, PieChart, Layers, Clock 
} from 'lucide-react';
import { PageId } from '../types';
import { FinancialDashboardVisual } from '../components/FinancialDashboardVisual';

interface AccountingViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const AccountingView: React.FC<AccountingViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const accountingModules = [
    {
      title: 'Full-Cycle Bookkeeping',
      desc: 'Systematic transaction tracking, general ledger maintenance, and chart-of-accounts structuring adhering to GAAP guidelines.',
      icon: Receipt,
      items: ['Weekly bank & credit reconciliations', 'Custom chart of accounts', 'Audit-ready digital receipts archive']
    },
    {
      title: 'GAAP Financial Statements',
      desc: 'Compilation of formal Income Statements (P&L), Balance Sheets, and Cash Flow Statements ready for board members and lenders.',
      icon: FileSpreadsheet,
      items: ['Accrual and cash-basis reporting', 'Balance sheet account schedules', 'Lender-ready compliance packs']
    },
    {
      title: 'Accounts Receivable (AR)',
      desc: 'Prompt invoicing, client payment tracking, automated reminders, and aging reports to accelerate cash collection cycles.',
      icon: DollarSign,
      items: ['Automated invoice workflows', '30/60/90-day aging diagnostics', 'Payment gateway reconciliation']
    },
    {
      title: 'Accounts Payable (AP)',
      desc: 'Vendor bill management, approval workflows, 1099 compliance logging, and cash disbursement scheduling to maximize float.',
      icon: Layers,
      items: ['Vendor invoice approvals', '1099-NEC contractor tracking', 'Cash outflow forecasting']
    },
    {
      title: 'Monthly Executive Reporting',
      desc: 'Comprehensive monthly financial review packages with visual KPI summaries, budget vs. actual variance, and gross margin trends.',
      icon: BarChart3,
      items: ['Monthly closing by 5th business day', 'Executive visual summaries', 'Direct CPA commentary']
    }
  ];

  const benefits = [
    {
      title: 'Better Cash Flow Visibility',
      desc: 'Know exactly when customer receivables arrive and when vendor payables depart with rolling 13-week projections.',
      icon: PieChart
    },
    {
      title: 'Audit-Ready Financial Records',
      desc: 'Every journal entry is tied to verifiable source documentation, eliminating year-end audit panic and CPA tax prep delays.',
      icon: ShieldCheck
    },
    {
      title: 'Accurate Real-Time Profit Tracking',
      desc: 'Track margins by service line, product category, or project to pinpoint your most lucrative revenue channels.',
      icon: BarChart3
    },
    {
      title: 'Reduced Administrative Burden',
      desc: 'Reclaim 15–20 hours each month previously lost to invoice chasing, receipt hunting, and spreadsheet formulas.',
      icon: Clock
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Accounting & Controllership
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Precision Accounting for Modern Enterprise.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Eliminate financial blind spots with systematic bookkeeping, punctual month-end closes, and board-level financial reporting.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-7 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition"
            >
              <span>Schedule Accounting Consultation</span>
              <ArrowRight className="w-4 h-4 text-gold-400" />
            </button>
            <button
              onClick={() => onNavigate('bookkeeping')}
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition"
            >
              <span>Explore Bookkeeping Packages</span>
            </button>
          </div>
        </div>

        {/* 5 Core Accounting Disciplines */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {accountingModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-2xs hover:shadow-lg hover:border-slate-300 transition duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-navy-900 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-navy-900 mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {mod.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {mod.items.map((it, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                      <span>{it}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Live Financial Dashboard Showcase */}
        <div className="mb-20">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-1">
              Sample Financial Package
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Interactive Controllership Demonstration
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Explore how our accounting suite tracks revenue momentum, cash reserves, and accounts receivable aging.
            </p>
          </div>

          <FinancialDashboardVisual />
        </div>

        {/* Core Benefits Grid */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 mb-20 shadow-sm">
          <div className="max-w-2xl mb-10">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
              Measurable Advantage
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Why Businesses Switch to Vantage Accounting
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-navy-900">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Strip */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Ready to automate your financial back-office?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              We transition your historical books seamlessly into an organized, cloud-reconciled ledger within 10 business days.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95 shrink-0"
          >
            <span>Book Accounting Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
