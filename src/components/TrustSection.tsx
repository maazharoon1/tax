import React from 'react';
import { Award, Users, ThumbsUp, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';

interface TrustSectionProps {
  onOpenBooking?: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onOpenBooking }) => {
  const metrics = [
    {
      value: '15+ Years',
      label: 'Industry Experience',
      subtext: 'Guiding individuals & enterprises through changing tax codes',
      icon: Award,
    },
    {
      value: '2,500+',
      label: 'Clients Served',
      subtext: 'From solo professionals to high-growth corporate entities',
      icon: Users,
    },
    {
      value: '98%',
      label: 'Client Satisfaction',
      subtext: 'Long-term client retention backed by meticulous reviews',
      icon: ThumbsUp,
    },
    {
      value: '24/7',
      label: 'Secure Online Access',
      subtext: 'Direct access to your reconciled ledgers & tax returns',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="bg-navy-900 text-white py-16 sm:py-20 relative overflow-hidden">
      {/* Background Decorative Subtle Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-800/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-400 font-semibold block mb-2">
            Proven Advisory Track Record
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            Financial Confidence Built on Precision and Integrity.
          </h2>
          <p className="text-sm text-slate-300 mt-3 leading-relaxed">
            Our firm bridges intricate federal regulations with pragmatic, proactive strategies designed to protect and compound your financial assets.
          </p>
        </div>

        {/* 4 Metric Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="bg-navy-850/80 hover:bg-navy-800/90 border border-navy-750/70 p-6 sm:p-8 rounded-2xl transition duration-200 flex flex-col justify-between group hover:border-gold-500/40 shadow-lg"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight mb-1 group-hover:text-gold-300 transition-colors">
                    {m.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-200 mb-2">
                    {m.label}
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed border-t border-navy-750 pt-3">
                  {m.subtext}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee Strip */}
        <div className="mt-12 pt-8 border-t border-navy-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-gold-400" />
              <span>Full GAAP & IRS Circular 230 Adherence</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-gold-400" />
              <span>Year-Round Strategic Advisory Access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-gold-400" />
              <span>Comprehensive Multi-State Capabilities</span>
            </div>
          </div>

          {onOpenBooking && (
            <button
              onClick={onOpenBooking}
              className="text-xs font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1.5 underline underline-offset-4"
            >
              <span>Schedule an Introductory Review</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
