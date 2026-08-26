import React, { useState } from 'react';
import { 
  Calendar, Clock, ArrowRight, User, Share2, Sparkles, 
  Bookmark, ChevronLeft, CheckCircle2, MessageSquare, X 
} from 'lucide-react';
import { PageId, BlogArticle } from '../types';
import { BLOG_ARTICLES } from '../data/mockData';
import { BlogCard } from '../components/BlogCard';

interface BlogViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
}

export const BlogView: React.FC<BlogViewProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Tax Strategy' | 'Business Advisory' | 'Bookkeeping' | 'Compliance'>('All');

  const categories = ['All', 'Tax Strategy', 'Business Advisory', 'Bookkeeping', 'Compliance'];

  const filteredArticles = BLOG_ARTICLES.filter((art) => {
    if (activeCategory === 'All') return true;
    return art.category === activeCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* If viewing a single article */}
        {selectedArticle ? (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
            {/* Back Button */}
            <button
              onClick={() => setSelectedArticle(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 transition mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to all insights</span>
            </button>

            {/* Article Container */}
            <article className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              {/* Header Image */}
              <div className="relative h-72 sm:h-96 w-full">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="bg-gold-500 text-navy-950 font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                    {selectedArticle.category}
                  </span>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
                    {selectedArticle.title}
                  </h1>
                </div>
              </div>

              {/* Meta strip */}
              <div className="px-6 sm:px-10 py-4 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-navy-900 text-gold-400 font-bold flex items-center justify-center text-[10px]">
                      {selectedArticle.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-semibold text-slate-900">{selectedArticle.author}</span>
                  </div>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedArticle.date}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {selectedArticle.tags.map((t, idx) => (
                    <span key={idx} className="bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded text-[10px] font-mono">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-10 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
                <p className="text-lg font-serif italic text-slate-900 border-l-4 border-gold-500 pl-4 py-1">
                  {selectedArticle.excerpt}
                </p>

                <div className="space-y-4 pt-2">
                  <p>
                    Effective financial governance requires balancing current regulatory compliance with long-range capital positioning. When business owners and high-bracket individuals treat tax planning as an annual retrospective rather than a proactive quarterly discipline, they routinely surrender valuable deductions, credits, and timing advantages.
                  </p>
                  
                  <h3 className="text-xl font-serif font-bold text-navy-900 pt-4">
                    Key Advisory Takeaways
                  </h3>

                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 space-y-2.5 my-4">
                    <div className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>Establish weekly or bi-weekly bank reconciliation routines to prevent month-end backlogs.</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>Conduct quarterly estimated tax reviews to avoid Underpayment of Estimated Tax penalties.</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>Evaluate pass-through entity structures (e.g. S-Corp elections) once net income consistently exceeds reasonable salary benchmarks.</span>
                    </div>
                  </div>

                  <p>
                    Whether your organization is expanding into multiple state jurisdictions or seeking to optimize owner distribution splits, partnering with a credentialed advisory team ensures that your financial strategies are both aggressive in capturing incentives and bulletproof against regulatory scrutiny.
                  </p>
                </div>

                {/* Author Bio Box */}
                <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 font-serif font-bold text-lg flex items-center justify-center shrink-0">
                      VA
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy-900">Vantage Advisory Practice</h4>
                      <p className="text-xs text-slate-500">
                        Published by the senior tax counsel and corporate advisory partners of Vantage Tax & Advisory.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={onOpenBooking}
                    className="bg-navy-900 hover:bg-navy-800 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition shrink-0"
                  >
                    <span>Discuss This Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        ) : (
          <div>
            {/* Page Header */}
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
                Executive Insights & Commentary
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
                Vantage Tax & Financial Journal.
              </h1>
              <p className="text-base text-slate-600 mt-4 leading-relaxed">
                Clear, actionable analysis on tax regulatory changes, corporate cash flow strategies, and financial controllership.
              </p>

              {/* Category Pills */}
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      activeCategory === cat
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {filteredArticles.map((art) => (
                <BlogCard
                  key={art.id}
                  article={art}
                  onSelect={(a) => {
                    setSelectedArticle(a);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>

            {/* Newsletter CTA Strip */}
            <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
              <div className="max-w-xl space-y-2">
                <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider">
                  Quarterly Regulatory Brief
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Stay ahead of changing tax codes.
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Receive our executive newsletter covering IRS rule adjustments, pass-through entity updates, and state tax nexus rulings.
                </p>
              </div>

              <button
                onClick={onOpenBooking}
                className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95 shrink-0 shadow-md"
              >
                <span>Book a Strategic Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
