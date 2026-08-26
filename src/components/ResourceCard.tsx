import React from 'react';
import { BookOpen, CheckSquare, ArrowRight } from 'lucide-react';
import { ResourceItem } from '../types';

export const ResourceCard: React.FC<{
  resource: ResourceItem;
  onOpen: (resource: ResourceItem) => void;
}> = ({ resource, onOpen }) => {
  const isChecklist = resource.type === 'Checklist';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg hover:border-slate-300 transition duration-200 group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 text-navy-900 flex items-center justify-center group-hover:bg-navy-900 group-hover:text-gold-400 transition-colors">
            {isChecklist ? <CheckSquare className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
            {resource.type}
          </span>
        </div>

        <h3 className="font-serif text-base font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">
          {resource.title}
        </h3>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          {resource.description}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] text-slate-500 font-mono">
          {resource.downloadFormat}
        </span>
        <button
          type="button"
          onClick={() => onOpen(resource)}
          className="inline-flex items-center gap-1.5 font-bold text-navy-900 group-hover:text-gold-600 transition"
        >
          <span>{isChecklist ? 'Open Checklist' : 'View Guide'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
