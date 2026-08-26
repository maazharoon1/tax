import React from 'react';
import { Calendar, Clock, ArrowRight, BookOpen, Download, CheckSquare, FileText } from 'lucide-react';
import { BlogArticle, ResourceItem } from '../types';

export const BlogCard: React.FC<{
  article: BlogArticle;
  onSelect: (article: BlogArticle) => void;
}> = ({ article, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(article)}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
    >
      <div>
        {/* Article Image */}
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <img
            src={article.image}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-navy-900/90 backdrop-blur-xs text-gold-400 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
              {article.category}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          <div className="flex items-center gap-3 text-[11px] text-slate-500 mb-2.5">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h3 className="font-serif text-lg font-bold text-navy-900 group-hover:text-gold-600 transition-colors line-clamp-2 mb-2.5">
            {article.title}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700 truncate">{article.author}</span>
        <span className="font-semibold text-navy-900 group-hover:text-gold-600 flex items-center gap-1 transition">
          <span>Read Article</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </article>
  );
};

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
