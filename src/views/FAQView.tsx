import React from 'react';
import { HelpCircle, ArrowRight, MessageSquare, Phone, Calendar } from 'lucide-react';
import { PageId } from '../types';
import { FAQ_ITEMS } from '../data/mockData';
import { FAQAccordion } from '../components/FAQAccordion';

interface FAQViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const FAQView: React.FC<FAQViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Knowledge Center
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Frequently Asked Questions.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Find immediate clarity on our onboarding workflow, document security protocols, billing structures, and tax planning deliverables.
          </p>
        </div>

        {/* Full FAQ Accordion with category tabs and search */}
        <div className="mb-16">
          <FAQAccordion items={FAQ_ITEMS} showCategories={true} />
        </div>

        {/* Still Have Questions Banner */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif font-bold text-xl text-navy-900">
              Have a specific question not covered here?
            </h3>
            <p className="text-xs text-slate-600">
              Our advisory team provides direct, conversational answers during our initial consultation.
            </p>
          </div>

          <div className="flex gap-3 w-full sm:w-auto shrink-0">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              <span>Ask an Advisor Directly</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
