import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, FileText, BookOpen, HelpCircle, Users, ArrowRight, CornerDownLeft, Sparkles, Building2 } from 'lucide-react';
import { CORE_SERVICES, BLOG_ARTICLES, RESOURCES, FAQ_ITEMS, TEAM_MEMBERS } from '../data/mockData';
import { PageId } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, extraId?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle will be handled outside if needed
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results: {
      type: 'Service' | 'Article' | 'Resource' | 'FAQ' | 'Team';
      title: string;
      subtitle: string;
      page: PageId;
      id: string;
    }[] = [];

    // Search services
    CORE_SERVICES.forEach((s) => {
      if (s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
        results.push({
          type: 'Service',
          title: s.title,
          subtitle: s.shortDesc,
          page: 'services',
          id: s.id,
        });
      }
    });

    // Search blog
    BLOG_ARTICLES.forEach((b) => {
      if (b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q) || b.tags.some(t => t.toLowerCase().includes(q))) {
        results.push({
          type: 'Article',
          title: b.title,
          subtitle: `${b.category} · ${b.readTime}`,
          page: 'blog',
          id: b.id,
        });
      }
    });

    // Search resources
    RESOURCES.forEach((r) => {
      if (r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)) {
        results.push({
          type: 'Resource',
          title: r.title,
          subtitle: `${r.type} · ${r.downloadFormat}`,
          page: 'resources',
          id: r.id,
        });
      }
    });

    // Search FAQ
    FAQ_ITEMS.forEach((f) => {
      if (f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) {
        results.push({
          type: 'FAQ',
          title: f.question,
          subtitle: f.category,
          page: 'faq',
          id: f.id,
        });
      }
    });

    // Search Team
    TEAM_MEMBERS.forEach((t) => {
      if (t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q) || t.specialization.toLowerCase().includes(q)) {
        results.push({
          type: 'Team',
          title: t.name,
          subtitle: `${t.role} (${t.credentials})`,
          page: 'team',
          id: t.id,
        });
      }
    });

    return results.slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (page: PageId, id: string) => {
    onNavigate(page, id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-navy-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search services, tax guides, FAQs, advisors, pricing..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 px-1.5 py-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Results or Suggestions */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim() === '' ? (
            <div className="space-y-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2 block">
                Recommended Searches
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { text: 'Tax Estimate Calculator', page: 'calculator' as PageId, icon: FileText },
                  { text: 'Business Bookkeeping Packages', page: 'bookkeeping' as PageId, icon: Building2 },
                  { text: 'Year-End Preparation Checklist', page: 'resources' as PageId, icon: BookOpen },
                  { text: 'Consultation Appointment Booking', page: 'booking' as PageId, icon: ArrowRight },
                  { text: 'Tax Planning for Business Owners', page: 'tax-solutions' as PageId, icon: Sparkles },
                  { text: 'Advisory Leadership Team', page: 'team' as PageId, icon: Users },
                ].map((rec, i) => {
                  const Icon = rec.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(rec.page, '')}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 transition text-left text-xs font-medium text-slate-700 group"
                    >
                      <Icon className="w-4 h-4 text-gold-600 group-hover:text-navy-900 transition-colors" />
                      <span className="truncate">{rec.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2 pb-2 block">
                Found {searchResults.length} Match{searchResults.length > 1 ? 'es' : ''}
              </span>
              {searchResults.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(item.page, item.id)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 transition text-left group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 group-hover:bg-white text-navy-900 font-semibold border border-slate-200 shrink-0">
                      {item.type}
                    </span>
                    <div className="truncate">
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-gold-600 transition-colors truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-900 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500 text-sm">
              No direct matches found for "{query}". Try searching "Tax", "Bookkeeping", "Deductions", or "Advisory".
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[10px] font-mono shadow-2xs">ESC</kbd>
            <span>to close</span>
          </div>
          <div className="flex items-center gap-1">
            <CornerDownLeft className="w-3 h-3 text-slate-400" />
            <span>Select to jump directly to section</span>
          </div>
        </div>
      </div>
    </div>
  );
};
