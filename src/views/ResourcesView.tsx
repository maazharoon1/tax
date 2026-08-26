import React, { useState } from 'react';
import { 
  BookOpen, CheckSquare, Download, FileSpreadsheet, ArrowRight, 
  CheckCircle2, Printer, Sparkles, Filter, X, FileText 
} from 'lucide-react';
import { PageId, ResourceItem } from '../types';
import { RESOURCES, FAQ_ITEMS } from '../data/mockData';
import { ResourceCard } from '../components/ResourceCard';
import { FAQAccordion } from '../components/FAQAccordion';

interface ResourcesViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [filterType, setFilterType] = useState<'All' | 'Guide' | 'Checklist' | 'Template'>('All');

  const filteredResources = RESOURCES.filter((res) => {
    if (filterType === 'All') return true;
    return res.type === filterType;
  });

  const toggleCheck = (idx: number) => {
    if (!selectedResource) return;
    const key = `${selectedResource.id}-${idx}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getCompletedCount = () => {
    if (!selectedResource || !selectedResource.checklistItems) return 0;
    return selectedResource.checklistItems.filter((_, idx) => !!checkedItems[`${selectedResource.id}-${idx}`]).length;
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Advisory Vault & Guides
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Financial Knowledge & Preparation Tools.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Access curated checklists, guides, and tax planning frameworks created by our senior CPAs to help you organize records and prepare for filings.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 inline-flex p-1 bg-white rounded-xl border border-slate-200 shadow-2xs">
            {['All', 'Guide', 'Checklist', 'Template'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type as any)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                  filterType === type
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {type === 'All' ? 'All Resources (6)' : `${type}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredResources.map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpen={(r) => setSelectedResource(r)}
            />
          ))}
        </div>

        {/* Interactive Calculator Promo Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 mb-20 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono uppercase text-gold-600 font-bold tracking-wider">
              Interactive Financial Modeling
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
              Try our baseline Federal Tax Estimate Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Instantly test how varying your pre-tax retirement contributions, gross revenue, or filing status affects your estimated federal bracket and total liability.
            </p>
          </div>

          <button
            onClick={() => onNavigate('calculator')}
            className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-7 py-4 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition shrink-0"
          >
            <span>Launch Tax Calculator</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </button>
        </div>

        {/* FAQ Preview Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-1">
                Immediate Answers
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900">
                Frequently Asked Tax & Advisory Questions
              </h2>
            </div>

            <button
              onClick={() => onNavigate('faq')}
              className="text-xs font-semibold text-navy-900 hover:text-gold-600 flex items-center gap-1 transition"
            >
              <span>View All 10+ FAQ Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <FAQAccordion items={FAQ_ITEMS.slice(0, 5)} showCategories={false} />
        </div>
      </div>

      {/* Interactive Resource / Checklist Modal */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-navy-900 text-white p-6 flex items-start justify-between border-b border-navy-800">
              <div>
                <span className="text-[10px] font-mono uppercase text-gold-400 font-bold tracking-widest block mb-1">
                  {selectedResource.type} · {selectedResource.downloadFormat}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  {selectedResource.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedResource(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {selectedResource.description}
              </p>

              {/* If checklist items exist, render interactive checkboxes */}
              {selectedResource.checklistItems && selectedResource.checklistItems.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                      Interactive Preparation Steps
                    </h4>
                    <span className="text-xs font-mono font-bold text-gold-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      {getCompletedCount()} of {selectedResource.checklistItems.length} Complete
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gold-500 h-full transition-all duration-300 rounded-full"
                      style={{
                        width: `${(getCompletedCount() / selectedResource.checklistItems.length) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <div className="space-y-2">
                    {selectedResource.checklistItems.map((item, idx) => {
                      const isChecked = !!checkedItems[`${selectedResource.id}-${idx}`];
                      return (
                        <div
                          key={idx}
                          onClick={() => toggleCheck(idx)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                            isChecked
                              ? 'bg-emerald-50/60 border-emerald-300 text-emerald-950'
                              : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="mt-0.5 h-4 w-4 rounded text-navy-900 focus:ring-navy-900 border-slate-300 cursor-pointer"
                          />
                          <span className={`text-xs leading-relaxed ${isChecked ? 'line-through opacity-80' : 'font-medium'}`}>
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                    Document Topics Covered
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-600" />
                      <span>Regulatory IRS circular updates & compliance timelines</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-600" />
                      <span>Best practices for record retention & document archiving</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-600" />
                      <span>Executive tax planning scenarios and worksheets</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="bg-slate-50 p-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 shadow-2xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Checklist</span>
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedResource(null)}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedResource(null);
                    onOpenBooking();
                  }}
                  className="px-5 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <span>Book Review With Advisor</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
