import React, { useState } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign, Wallet, PieChart, ShieldCheck, CheckCircle, RefreshCw } from 'lucide-react';

export const FinancialDashboardVisual: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pnl' | 'cashflow' | 'reserves'>('pnl');

  const monthlyData = [
    { month: 'Oct', revenue: 84000, expenses: 54000, netProfit: 30000, margin: '35.7%' },
    { month: 'Nov', revenue: 92000, expenses: 57000, netProfit: 35000, margin: '38.0%' },
    { month: 'Dec', revenue: 108000, expenses: 62000, netProfit: 46000, margin: '42.5%' },
    { month: 'Jan', revenue: 96000, expenses: 58000, netProfit: 38000, margin: '39.5%' },
    { month: 'Feb', revenue: 104000, expenses: 60000, netProfit: 44000, margin: '42.3%' },
    { month: 'Mar (Proj)', revenue: 115000, expenses: 63000, netProfit: 52000, margin: '45.2%' },
  ];

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
      {/* Top Header */}
      <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold text-xs">
            VA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white tracking-wide">Client Portal Financial Suite</span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Live Reconciled
              </span>
            </div>
            <span className="text-xs text-slate-400">Illustrative Client Management View · Q1 Financial Reporting</span>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('pnl')}
            className={`px-3 py-1 rounded-md transition ${activeTab === 'pnl' ? 'bg-gold-500 text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'}`}
          >
            P&L Overview
          </button>
          <button
            onClick={() => setActiveTab('cashflow')}
            className={`px-3 py-1 rounded-md transition ${activeTab === 'cashflow' ? 'bg-gold-500 text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'}`}
          >
            Cash Flow
          </button>
          <button
            onClick={() => setActiveTab('reserves')}
            className={`px-3 py-1 rounded-md transition ${activeTab === 'reserves' ? 'bg-gold-500 text-navy-950 font-semibold' : 'text-slate-400 hover:text-white'}`}
          >
            Tax Reserves
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 border-b border-slate-800/80 bg-slate-900/50">
        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Trailing 6-Mo Revenue</span>
            <span className="text-emerald-400 flex items-center text-[11px] font-semibold">
              <ArrowUpRight className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-white">$599,000</div>
          <span className="text-[11px] text-slate-500">100% reconciled via Vantage</span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Operating Expenses</span>
            <span className="text-slate-300 flex items-center text-[11px]">
              -3.1% vs budget
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-slate-200">$354,000</div>
          <span className="text-[11px] text-slate-500">Across 18 categorized accounts</span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Net Operating Margin</span>
            <span className="text-gold-400 font-semibold text-[11px]">Above Target</span>
          </div>
          <div className="text-2xl font-bold font-mono text-gold-400">40.9%</div>
          <span className="text-[11px] text-slate-500">Industry avg: 26.4%</span>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Quarterly Tax Reserve</span>
            <span className="text-emerald-400 flex items-center text-[11px]">
              <CheckCircle className="w-3 h-3 mr-0.5" /> Funded
            </span>
          </div>
          <div className="text-2xl font-bold font-mono text-white">$61,250</div>
          <span className="text-[11px] text-slate-500">Set aside for Apr 15 filing</span>
        </div>
      </div>

      {/* Main Visual Chart Bar Graph */}
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between mb-6 gap-2">
          <div>
            <h4 className="text-base font-semibold text-white">Monthly Revenue vs. Net Operating Profit</h4>
            <p className="text-xs text-slate-400">Illustrative automated monthly financial close statements</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-navy-600"></span>
              <span className="text-slate-300">Gross Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-gold-500"></span>
              <span className="text-slate-300">Net Profit</span>
            </div>
          </div>
        </div>

        {/* Bar Chart Visualization */}
        <div className="space-y-4">
          <div className="grid grid-cols-6 gap-3 sm:gap-6 items-end h-48 sm:h-56 pt-6 border-b border-slate-800">
            {monthlyData.map((item, idx) => {
              const maxVal = 120000;
              const revHeight = (item.revenue / maxVal) * 100;
              const profitHeight = (item.netProfit / maxVal) * 100;

              return (
                <div key={idx} className="flex flex-col items-center h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 sm:gap-2 h-full">
                    {/* Revenue Bar */}
                    <div
                      style={{ height: `${revHeight}%` }}
                      className="w-1/2 bg-slate-700 group-hover:bg-blue-600 rounded-t-md transition-all duration-300 relative"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-950 text-[10px] text-slate-200 px-1.5 py-0.5 rounded border border-slate-700 whitespace-nowrap z-10">
                        ${(item.revenue / 1000).toFixed(0)}k
                      </div>
                    </div>
                    {/* Profit Bar */}
                    <div
                      style={{ height: `${profitHeight}%` }}
                      className="w-1/2 bg-gold-500/80 group-hover:bg-gold-400 rounded-t-md transition-all duration-300 relative"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-950 text-[10px] text-gold-300 px-1.5 py-0.5 rounded border border-slate-700 whitespace-nowrap z-10 font-bold">
                        ${(item.netProfit / 1000).toFixed(0)}k
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium mt-2 block">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Breakdown Row */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="flex items-center gap-3 bg-slate-800/40 p-3 rounded-lg border border-slate-700/40">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-medium block">Audit-Ready Books</span>
              <span className="text-slate-400 text-[11px]">Reconciled through close of last month</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/40 p-3 rounded-lg border border-slate-700/40">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-medium block">Working Capital Health</span>
              <span className="text-slate-400 text-[11px]">3.4x current short-term liabilities</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-800/40 p-3 rounded-lg border border-slate-700/40">
            <div className="w-8 h-8 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-medium block">Deduction Categorization</span>
              <span className="text-slate-400 text-[11px]">100% verified against tax schedules</span>
            </div>
          </div>
        </div>
      </div>

      {/* Illustrative Footer Tag */}
      <div className="bg-slate-950 px-6 py-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span>* Financial metrics and charts represent illustrative demo client reporting data.</span>
        <span className="font-mono text-slate-500">Vantage Analytics Engine v4.2</span>
      </div>
    </div>
  );
};
