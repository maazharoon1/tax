import React, { useState } from 'react';
import { 
  CheckCircle2, ArrowRight, ShieldCheck, FileText, Compass, 
  Building2, Calculator, Receipt, Users, TrendingUp, Sparkles, Filter, X 
} from 'lucide-react';
import { PageId, ServiceItem } from '../types';
import { CORE_SERVICES } from '../data/mockData';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  selectedServiceModal: ServiceItem | null;
  onCloseModal: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onOpenBooking,
  selectedServiceModal,
  onCloseModal,
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'tax' | 'accounting' | 'advisory'>('all');

  const filteredServices = CORE_SERVICES.filter((svc) => {
    if (activeCategory === 'all') return true;
    return svc.category === activeCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Practice Disciplines
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Complete Financial & Tax Capabilities.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            From meticulous tax filing and forward-looking strategic planning to full-cycle corporate bookkeeping, our credentialed advisors deliver precision at every turn.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 inline-flex p-1 bg-white rounded-xl border border-slate-200 shadow-2xs">
            {[
              { id: 'all', label: 'All Services (8)' },
              { id: 'tax', label: 'Taxation & Planning' },
              { id: 'accounting', label: 'Accounting & Payroll' },
              { id: 'advisory', label: 'Strategic Advisory' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                  activeCategory === tab.id
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((svc) => (
            <ServiceCard
              key={svc.id}
              service={svc}
              onSelect={(s) => onSelectService(s)}
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 bg-navy-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
              Need a Custom Engagement Scope?
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              We structure multi-discipline solutions for complex entities.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Combine monthly bookkeeping, multi-state corporate tax preparation, and executive quarterly reviews under one flat-rate retainer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={onOpenBooking}
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-6 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('pricing')}
              className="bg-navy-800 hover:bg-navy-750 text-slate-200 border border-slate-700 px-6 py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center transition"
            >
              <span>View Pricing Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-navy-900 text-white p-6 flex items-start justify-between border-b border-navy-800">
              <div>
                <span className="text-[10px] font-mono uppercase text-gold-400 font-bold tracking-widest block mb-1">
                  {selectedServiceModal.category.toUpperCase()} PRACTICE
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">
                  {selectedServiceModal.title}
                </h3>
              </div>
              <button
                onClick={onCloseModal}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Overview & Scope
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedServiceModal.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Target Audience & Entity Types
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedServiceModal.targetAudience.map((aud, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-100 text-slate-800 rounded-lg text-xs font-medium border border-slate-200"
                    >
                      {aud}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Core Engagement Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedServiceModal.deliverables.map((del, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                {selectedServiceModal.startingPrice && (
                  <div className="text-xs text-slate-500">
                    Pricing: <strong className="text-navy-900 font-mono font-bold text-sm">{selectedServiceModal.startingPrice}</strong>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onCloseModal();
                    onOpenBooking();
                  }}
                  className="px-5 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <span>Book This Service</span>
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
