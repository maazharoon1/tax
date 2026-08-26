import React from 'react';
import { 
  ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, Calendar, 
  Sparkles, FileText, Compass, Award, BarChart3, Clock, ChevronRight 
} from 'lucide-react';
import { PageId, ServiceItem } from '../types';
import { CORE_SERVICES, TESTIMONIALS } from '../data/mockData';
import { ServiceCard } from '../components/ServiceCard';
import { TaxCalculator } from '../components/TaxCalculator';
import { ProcessSection } from '../components/ProcessSection';
import { TrustSection } from '../components/TrustSection';
import { TestimonialCard } from '../components/TestimonialCard';
import { FinancialDashboardVisual } from '../components/FinancialDashboardVisual';

interface HomeViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onSelectService: (service: ServiceItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenBooking,
  onSelectService,
}) => {
  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <section className="relative bg-navy-950 text-white pt-16 pb-24 sm:pt-24 sm:pb-32 overflow-hidden border-b border-navy-900">
        {/* Background Architectural Aesthetic Grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Subtle Radial Glow */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Trust Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-navy-750 text-xs text-gold-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                <span>Fiduciary Tax & Financial Advisory Services</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12]">
                Tax Strategy Without <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">
                  The Complexity.
                </span>
              </h1>

              {/* Supporting Text */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
                We help individuals and businesses make confident financial decisions through smarter tax planning, accounting, and advisory services.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={onOpenBooking}
                  className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-gold-500/20 transition duration-150 active:scale-95"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Consultation</span>
                </button>

                <button
                  onClick={() => onNavigate('services')}
                  className="bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold px-7 py-4 rounded-xl text-sm sm:text-base flex items-center justify-center gap-2 transition duration-150"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Indicators Strip */}
              <div className="pt-6 border-t border-navy-850 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-gold-400" />
                  Experienced Advisors
                </span>
                <span className="text-slate-600 hidden sm:inline">·</span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  Secure Process
                </span>
                <span className="text-slate-600 hidden sm:inline">·</span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  Personalized Strategy
                </span>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Visual Glass Framing */}
                <div className="bg-gradient-to-b from-slate-900/90 to-navy-950/90 border border-slate-700/60 rounded-3xl p-6 sm:p-7 shadow-2xl shadow-navy-950 backdrop-blur-md space-y-6">
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold font-serif text-sm">
                        VA
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Vantage Executive Advisory</h4>
                        <span className="text-[11px] text-slate-400">Quarterly Strategy Framework</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      Active
                    </span>
                  </div>

                  {/* Visual Stats Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="text-[11px] text-slate-400 block mb-1">Tax Liability Outlook</span>
                      <span className="text-xl font-bold font-mono text-white">Optimized</span>
                      <span className="text-[10px] text-emerald-400 block mt-0.5">100% deduction pass</span>
                    </div>
                    <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="text-[11px] text-slate-400 block mb-1">Reconciliation Cadence</span>
                      <span className="text-xl font-bold font-mono text-gold-400">Weekly</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Zero month-end backlog</span>
                    </div>
                  </div>

                  {/* Mini Visual Flow */}
                  <div className="bg-navy-900/60 p-4 rounded-xl border border-slate-800 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-gold-400" />
                        Entity Tax Preparation
                      </span>
                      <span className="text-emerald-400 font-medium">Ready to File</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-2">
                        <BarChart3 className="w-3.5 h-3.5 text-gold-400" />
                        Monthly Financial Statements
                      </span>
                      <span className="text-white font-mono">Delivered 3rd of mo.</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-2">
                        <Compass className="w-3.5 h-3.5 text-gold-400" />
                        Strategic Tax Planning
                      </span>
                      <span className="text-gold-400 font-medium">Q1 Review Booked</span>
                    </div>
                  </div>

                  {/* Interactive Quick Launch */}
                  <button
                    onClick={() => onNavigate('calculator')}
                    className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-between transition border border-slate-700 group"
                  >
                    <span>Launch Interactive Tax Estimate Calculator</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-gold-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION (8 Core Cards) */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
                Comprehensive Financial Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
                Tailored Services for Every Stage of Wealth.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition"
            >
              <span>View Full Service Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grid of 8 Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={(s) => onSelectService(s)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TAX CALCULATOR EMBED SECTION */}
      <section className="py-20 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
              Interactive Planning Tool
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              Estimate Your Baseline Federal Liability.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Adjust your parameters below to test scenario deductions, filing statuses, and retirement deferrals.
            </p>
          </div>

          <TaxCalculator onBookConsultation={onOpenBooking} />
        </div>
      </section>

      {/* 4. BUSINESS GROWTH & FINANCIAL DASHBOARD SHOWCASE */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block">
                Business Financial Clarity
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
                Turn Disorganized Books Into Clear Growth Milestones.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Growing businesses need more than year-end compliance. Our dedicated controllers provide clean, reconciled monthly management packs, working capital forecasts, and quarterly tax reserves so founders can focus on scaling.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <span><strong>Automated Month-End Closes:</strong> Reconciled reports delivered by the 5th of each month.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <span><strong>Quarterly Tax Reserve Frameworks:</strong> Eliminate year-end cash flow shock.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <span><strong>Executive Advisory Counsel:</strong> Direct Slack/phone access to senior CPAs.</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onNavigate('business')}
                  className="bg-navy-900 hover:bg-navy-800 text-white px-6 py-3 rounded-xl text-xs font-semibold transition flex items-center gap-2 shadow-sm"
                >
                  <span>Explore Business Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('case-studies')}
                  className="text-xs font-semibold text-slate-700 hover:text-navy-900 underline"
                >
                  Read Client Case Studies
                </button>
              </div>
            </div>

            {/* Right Financial Dashboard Visual */}
            <div className="lg:col-span-7">
              <FinancialDashboardVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STEP METHODOLOGY */}
      <ProcessSection onOpenBooking={onOpenBooking} />

      {/* 6. TRUST & CREDIBILITY SECTION */}
      <TrustSection onOpenBooking={onOpenBooking} />

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-20 sm:py-28 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
              Client Perspectives
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              Trusted by Ambitious Founders and Professionals.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Read how our personalized advisory and structured accounting have transformed our clients’ financial clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM HERO CONSULTATION CTA BANNER */}
      <section className="py-20 bg-gradient-to-b from-navy-900 to-navy-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-400 font-semibold block">
            Begin Your Partnership With Vantage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
            Ready for Absolute Financial Clarity?
          </h2>
          <p className="text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Schedule a focused, confidential review with our senior advisory team. We will analyze your current tax posture and outline strategic improvements.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-xl transition active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Consultation</span>
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white px-7 py-4 rounded-xl text-sm font-semibold transition border border-slate-700"
            >
              <span>Contact Office Locations</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
