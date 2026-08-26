import React, { useState } from 'react';
import { Check, X, ShieldCheck, HelpCircle, ArrowRight, Sparkles, Clock, AlertCircle } from 'lucide-react';
import { PageId, BookkeepingPackage } from '../types';
import { BOOKKEEPING_PACKAGES } from '../data/mockData';
import { BookkeepingPackageCard } from '../components/PricingCard';

interface BookkeepingViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onSelectPackage: (pkg: BookkeepingPackage) => void;
}

export const BookkeepingView: React.FC<BookkeepingViewProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectPackage,
}) => {
  const comparisonMatrix = [
    { feature: 'Monthly Transaction Capacity', essential: 'Up to 75', pro: 'Up to 250', plus: 'Up to 600+' },
    { feature: 'Bank & Credit Card Accounts', essential: '2 Accounts', pro: 'Up to 5 Accounts', plus: 'Unlimited Accounts' },
    { feature: 'Reconciliation Cadence', essential: 'Monthly', pro: 'Bi-Weekly', plus: 'Weekly Real-Time' },
    { feature: 'GAAP Financial Statements (P&L, Balance Sheet)', essential: true, pro: true, plus: true },
    { feature: 'Accounts Receivable & Invoicing Support', essential: false, pro: true, plus: true },
    { feature: 'Accounts Payable & Bill Pay Management', essential: false, pro: 'Up to 10 bills/mo', plus: 'Unlimited Bills' },
    { feature: 'Multi-State Payroll Journal Sync', essential: false, pro: true, plus: true },
    { feature: 'Dedicated Senior CPA Controller', essential: false, pro: true, plus: true },
    { feature: 'Executive Strategic Video Advisory Reviews', essential: false, pro: 'Quarterly', plus: 'Monthly 60-Min' },
    { feature: 'Year-End CPA Tax Ready Hand-off', essential: true, pro: true, plus: true },
    { feature: '24/7 Encrypted Client Vault Access', essential: true, pro: true, plus: true },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Structured Monthly Plans
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Bookkeeping Packages for Growing Enterprises.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Eliminate transaction backlogs with reliable, recurring monthly bookkeeping delivered by credentialed financial professionals.
          </p>

          <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-gold-600 shrink-0" />
            <span>Pricing models shown are illustrative baseline tiers and adapt to custom multi-entity needs.</span>
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {BOOKKEEPING_PACKAGES.map((pkg) => (
            <BookkeepingPackageCard
              key={pkg.id}
              pkg={pkg}
              onSelect={(p) => onSelectPackage(p)}
            />
          ))}
        </div>

        {/* Deep Feature Comparison Matrix Table */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm mb-20 overflow-hidden">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
              Detailed Deliverables Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Package Capability Matrix
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-mono uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-4 font-semibold text-slate-700">Capabilities</th>
                  <th className="py-4 px-4 font-semibold text-navy-900 text-center">Essential ($199/mo)</th>
                  <th className="py-4 px-4 font-semibold text-navy-900 text-center bg-slate-50 rounded-t-xl">
                    Professional ($399/mo)
                  </th>
                  <th className="py-4 px-4 font-semibold text-navy-900 text-center">Business Plus ($699/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {row.feature}
                    </td>

                    {/* Essential Col */}
                    <td className="py-3.5 px-4 text-center text-slate-600">
                      {typeof row.essential === 'boolean' ? (
                        row.essential ? (
                          <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span>{row.essential}</span>
                      )}
                    </td>

                    {/* Professional Col (Highlighted) */}
                    <td className="py-3.5 px-4 text-center text-slate-900 font-semibold bg-slate-50/90">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span>{row.pro}</span>
                      )}
                    </td>

                    {/* Business Plus Col */}
                    <td className="py-3.5 px-4 text-center text-slate-600">
                      {typeof row.plus === 'boolean' ? (
                        row.plus ? (
                          <Check className="w-4 h-4 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span>{row.plus}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transition Guarantee Banner */}
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl space-y-2">
            <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
              Seamless 10-Day Onboarding
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Switching from messy spreadsheets or another firm?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our onboarding team handles the migration of your historical ledgers, chart of accounts, and bank syncs at zero disruption to your daily operations.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition shrink-0 shadow-md"
          >
            <span>Book Onboarding Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
