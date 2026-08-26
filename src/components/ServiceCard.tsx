import React from 'react';
import { 
  FileText, Compass, Building2, Calculator, Receipt, Users, TrendingUp, ShieldCheck, 
  ArrowRight, CheckCircle2 
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  FileText,
  Compass,
  Building2,
  Calculator,
  Receipt,
  Users,
  TrendingUp,
  ShieldCheck,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  const IconComponent = iconMap[service.iconName] || FileText;

  return (
    <div
      onClick={() => onSelect(service)}
      className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 group cursor-pointer relative overflow-hidden"
    >
      {/* Top accent glow on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-gold-500 transition-colors"></div>

      <div>
        {/* Top Icon & Badge */}
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 group-hover:bg-navy-900 group-hover:border-navy-900 group-hover:text-gold-400 text-navy-900 flex items-center justify-center transition-all duration-200 shadow-2xs">
            <IconComponent className="w-6 h-6" />
          </div>
          {service.badge && (
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-gold-700 border border-amber-200">
              {service.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
          {service.title}
        </h3>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
          {service.shortDesc}
        </p>

        {/* Target Deliverables preview */}
        <div className="space-y-1.5 mb-6">
          {service.deliverables.slice(0, 2).map((del, i) => (
            <div key={i} className="flex items-start gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
              <span className="truncate">{del}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
        {service.startingPrice ? (
          <span className="text-slate-500 font-medium">
            From <strong className="text-navy-900 font-mono font-bold">{service.startingPrice}</strong>
          </span>
        ) : (
          <span className="text-slate-400">Custom Scope</span>
        )}

        <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900 group-hover:text-gold-600 transition-colors">
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </div>
  );
};
