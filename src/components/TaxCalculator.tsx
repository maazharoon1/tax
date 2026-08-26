import React, { useState, useMemo } from 'react';
import { Calculator, Info, ShieldAlert, ArrowRight, RotateCcw, CheckCircle2, TrendingDown } from 'lucide-react';

interface TaxCalculatorProps {
  onBookConsultation?: () => void;
  compact?: boolean;
}

type FilingStatus = 'single' | 'married_joint' | 'married_separate' | 'head_of_household';

const STANDARD_DEDUCTIONS: Record<FilingStatus, number> = {
  single: 14600,
  married_joint: 29200,
  married_separate: 14600,
  head_of_household: 21900,
};

// 2025/2026 illustrative federal income tax brackets
const TAX_BRACKETS: Record<FilingStatus, { max: number; rate: number }[]> = {
  single: [
    { max: 11925, rate: 0.10 },
    { max: 48475, rate: 0.12 },
    { max: 103350, rate: 0.22 },
    { max: 197300, rate: 0.24 },
    { max: 250525, rate: 0.32 },
    { max: 626350, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  married_joint: [
    { max: 23850, rate: 0.10 },
    { max: 96950, rate: 0.12 },
    { max: 206700, rate: 0.22 },
    { max: 394600, rate: 0.24 },
    { max: 501050, rate: 0.32 },
    { max: 751600, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  married_separate: [
    { max: 11925, rate: 0.10 },
    { max: 48475, rate: 0.12 },
    { max: 103350, rate: 0.22 },
    { max: 197300, rate: 0.24 },
    { max: 250525, rate: 0.32 },
    { max: 375800, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { max: 17000, rate: 0.10 },
    { max: 64850, rate: 0.12 },
    { max: 103350, rate: 0.22 },
    { max: 197300, rate: 0.24 },
    { max: 250500, rate: 0.32 },
    { max: 626350, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
};

export const TaxCalculator: React.FC<TaxCalculatorProps> = ({ onBookConsultation, compact = false }) => {
  const [annualIncome, setAnnualIncome] = useState<number>(95000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [deductionType, setDeductionType] = useState<'standard' | 'itemized'>('standard');
  const [customDeduction, setCustomDeduction] = useState<number>(18000);
  const [otherIncome, setOtherIncome] = useState<number>(5000);
  const [retirementContrib, setRetirementContrib] = useState<number>(4000);

  const standardDeduction = STANDARD_DEDUCTIONS[filingStatus];
  const effectiveDeduction = deductionType === 'standard' ? standardDeduction : Math.max(0, customDeduction);

  const calculations = useMemo(() => {
    const grossIncome = Math.max(0, annualIncome) + Math.max(0, otherIncome);
    const adjustedGrossIncome = Math.max(0, grossIncome - Math.max(0, retirementContrib));
    const taxableIncome = Math.max(0, adjustedGrossIncome - effectiveDeduction);

    const brackets = TAX_BRACKETS[filingStatus];
    let remainingTaxable = taxableIncome;
    let totalTax = 0;
    let marginalRate = 0.10;
    let prevBracketMax = 0;

    for (const bracket of brackets) {
      if (remainingTaxable <= 0) break;
      const bracketRange = bracket.max - prevBracketMax;
      const taxableInBracket = Math.min(remainingTaxable, bracketRange);
      totalTax += taxableInBracket * bracket.rate;
      marginalRate = bracket.rate;
      remainingTaxable -= taxableInBracket;
      prevBracketMax = bracket.max;
    }

    const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;
    const monthlyEstimated = totalTax / 12;
    const takeHomeEstimated = grossIncome - totalTax;

    return {
      grossIncome,
      adjustedGrossIncome,
      taxableIncome,
      totalTax: Math.round(totalTax),
      effectiveRate: Math.min(100, Math.max(0, effectiveRate)),
      marginalRate: marginalRate * 100,
      monthlyEstimated: Math.round(monthlyEstimated),
      takeHomeEstimated: Math.round(takeHomeEstimated),
    };
  }, [annualIncome, otherIncome, retirementContrib, effectiveDeduction, filingStatus]);

  const loadPreset = (income: number, status: FilingStatus, other: number, contrib: number) => {
    setAnnualIncome(income);
    setFilingStatus(status);
    setOtherIncome(other);
    setRetirementContrib(contrib);
    setDeductionType('standard');
  };

  const resetCalculator = () => {
    setAnnualIncome(95000);
    setFilingStatus('single');
    setDeductionType('standard');
    setCustomDeduction(18000);
    setOtherIncome(5000);
    setRetirementContrib(4000);
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <div id="tax-estimate-calculator" className="bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-200/50 overflow-hidden">
      {/* Header Bar */}
      <div className="bg-navy-900 text-white px-6 py-5 border-b border-navy-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-serif font-bold text-white tracking-wide">
              Interactive Tax Estimate Calculator
            </h3>
            <p className="text-xs text-slate-300">
              Illustrative federal baseline calculation for general scenario planning
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetCalculator}
            className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Preset Quick Chips */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">Quick Scenarios:</span>
        <button
          onClick={() => loadPreset(65000, 'single', 0, 3000)}
          className="text-xs bg-white hover:bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200 shadow-2xs transition"
        >
          $65k Single Professional
        </button>
        <button
          onClick={() => loadPreset(145000, 'married_joint', 8000, 12000)}
          className="text-xs bg-white hover:bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200 shadow-2xs transition"
        >
          $145k Married Dual Income
        </button>
        <button
          onClick={() => loadPreset(275000, 'married_joint', 35000, 23000)}
          className="text-xs bg-white hover:bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200 shadow-2xs transition"
        >
          $275k Executive / Investor
        </button>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs Section */}
        <div className="lg:col-span-7 space-y-6">
          {/* Annual Income */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="input-annual-income" className="text-sm font-semibold text-slate-800">
                Annual Primary Income (W-2, Business, or 1099)
              </label>
              <span className="text-sm font-mono font-bold text-navy-900">
                {formatCurrency(annualIncome)}
              </span>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
              <input
                id="input-annual-income"
                type="number"
                min="0"
                step="1000"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(Number(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-navy-900 focus:border-navy-900 font-medium"
              />
            </div>
            <input
              type="range"
              min="0"
              max="500000"
              step="2500"
              value={annualIncome}
              onChange={(e) => setAnnualIncome(Number(e.target.value))}
              className="w-full mt-2 accent-navy-900 cursor-pointer"
            />
          </div>

          {/* Filing Status */}
          <div>
            <label htmlFor="select-filing-status" className="block text-sm font-semibold text-slate-800 mb-2">
              Filing Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'single', label: 'Single' },
                { id: 'married_joint', label: 'Married Joint' },
                { id: 'married_separate', label: 'Married Sep.' },
                { id: 'head_of_household', label: 'Head of House' },
              ].map((status) => (
                <button
                  key={status.id}
                  type="button"
                  onClick={() => setFilingStatus(status.id as FilingStatus)}
                  className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all text-center ${
                    filingStatus === status.id
                      ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          {/* Deductions & Retirement Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Other Income */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="input-other-income" className="text-xs font-semibold text-slate-700">
                  Other Income (Dividends, Rental, etc.)
                </label>
                <span className="text-xs font-mono text-slate-600">{formatCurrency(otherIncome)}</span>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                <input
                  id="input-other-income"
                  type="number"
                  min="0"
                  step="500"
                  value={otherIncome}
                  onChange={(e) => setOtherIncome(Number(e.target.value) || 0)}
                  className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
                />
              </div>
            </div>

            {/* Retirement Contribution */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="input-retirement" className="text-xs font-semibold text-slate-700">
                  Pre-Tax 401(k) / IRA / HSA
                </label>
                <span className="text-xs font-mono text-slate-600">{formatCurrency(retirementContrib)}</span>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                <input
                  id="input-retirement"
                  type="number"
                  min="0"
                  step="500"
                  value={retirementContrib}
                  onChange={(e) => setRetirementContrib(Number(e.target.value) || 0)}
                  className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Deductions Selector */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Deduction Method
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setDeductionType('standard')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition ${
                    deductionType === 'standard'
                      ? 'bg-navy-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Standard ({formatCurrency(standardDeduction)})
                </button>
                <button
                  type="button"
                  onClick={() => setDeductionType('itemized')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition ${
                    deductionType === 'itemized'
                      ? 'bg-navy-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Itemized
                </button>
              </div>
            </div>

            {deductionType === 'itemized' && (
              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="input-custom-deduction" className="text-xs text-slate-600">
                    Total Estimated Itemized Deductions (Mortgage, State Taxes, Charity):
                  </label>
                  <span className="text-xs font-mono font-bold text-slate-800">{formatCurrency(customDeduction)}</span>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                  <input
                    id="input-custom-deduction"
                    type="number"
                    min="0"
                    step="500"
                    value={customDeduction}
                    onChange={(e) => setCustomDeduction(Number(e.target.value) || 0)}
                    className="w-full pl-7 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Output Results Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-navy-950 text-white p-6 rounded-2xl flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                Summary Results
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-gold-500/10 text-gold-300 border border-gold-500/20">
                Federal Baseline
              </span>
            </div>

            {/* Big Primary Metric */}
            <div className="my-6">
              <span className="text-xs text-slate-400 font-medium block mb-1">
                Estimated Federal Tax Liability
              </span>
              <div className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-tight">
                {formatCurrency(calculations.totalTax)}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-slate-300">
                  Approx. <strong className="text-white font-mono">{formatCurrency(calculations.monthlyEstimated)}</strong> / month
                </span>
              </div>
            </div>

            {/* Key Rates & Sub-metrics */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block mb-0.5">Estimated Effective Rate</span>
                <span className="text-xl font-bold font-mono text-gold-400">
                  {calculations.effectiveRate.toFixed(1)}%
                </span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <span className="text-[11px] text-slate-400 block mb-0.5">Marginal Top Bracket</span>
                <span className="text-xl font-bold font-mono text-white">
                  {calculations.marginalRate.toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Income Breakdown List */}
            <div className="space-y-2 text-xs border-t border-slate-800 pt-4">
              <div className="flex justify-between text-slate-300">
                <span>Gross Income</span>
                <span className="font-mono text-white">{formatCurrency(calculations.grossIncome)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Deductions Applied</span>
                <span className="font-mono text-emerald-400">-{formatCurrency(effectiveDeduction)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Estimated Taxable Income</span>
                <span className="font-mono font-bold text-white">{formatCurrency(calculations.taxableIncome)}</span>
              </div>
              <div className="flex justify-between text-slate-300 pt-2 border-t border-slate-800/80">
                <span className="text-slate-400">Est. Take-Home After Federal</span>
                <span className="font-mono font-semibold text-white">{formatCurrency(calculations.takeHomeEstimated)}</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          {onBookConsultation && (
            <div className="mt-6 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={onBookConsultation}
                className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition duration-150 shadow-md group"
              >
                <span>Optimize This Strategy With an Advisor</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mandatory Prominent Disclaimer */}
      <div className="bg-amber-50/70 border-t border-amber-200/80 px-6 py-4 flex items-start gap-3 text-xs text-amber-900/90 leading-relaxed">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold text-amber-950">Disclaimer: </strong>
          This calculator provides a general estimate for informational purposes only and does not constitute tax advice. Actual tax obligations may vary based on state regulations, local surtaxes, credits, AMT, and individual circumstances. Consult a qualified Vantage advisor for formal tax guidance.
        </div>
      </div>
    </div>
  );
};
