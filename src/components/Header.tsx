import React, { useState, useEffect } from 'react';
import { Search, Lock, User, Menu, X, ChevronDown, Calendar, ShieldCheck, ArrowRight, Phone, Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenSearch: () => void;
  onOpenLogin: () => void;
  onOpenBooking: () => void;
  userProfile?: { name: string; email: string } | null;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenLogin,
  onOpenBooking,
  userProfile,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { id: PageId; label: string; hasDropdown?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services', hasDropdown: true },
    { id: 'tax-solutions', label: 'Tax Solutions' },
    { id: 'business', label: 'Business' },
    { id: 'resources', label: 'Resources' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Announcement Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs px-4 py-2 border-b border-navy-900 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 font-mono text-[10px] uppercase font-bold tracking-wider border border-gold-500/30">
              <Sparkles className="w-3 h-3" /> 2026 Filing Window
            </span>
            <span className="hidden sm:inline text-slate-300">
              TAX SEASON APPOINTMENTS NOW OPEN —
            </span>
            <button
              onClick={onOpenBooking}
              className="text-gold-400 hover:text-gold-300 underline font-semibold transition"
            >
              Reserve Priority Advisory Slot
            </button>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5 hover:text-slate-200 transition">
              <Phone className="w-3 h-3 text-gold-400" />
              <span>(800) 555-0194</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>SOC2 Compliant Client Vault</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`bg-white/95 backdrop-blur-md transition-all duration-200 border-b ${
          isScrolled ? 'shadow-md border-slate-200 py-3.5' : 'border-slate-100 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="w-10 h-10 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-center text-gold-400 font-serif font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
              V
            </div>
            <div>
              <div className="font-serif font-bold text-lg sm:text-xl text-navy-900 tracking-tight leading-none group-hover:text-gold-600 transition-colors">
                VANTAGE
              </div>
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mt-0.5">
                Tax & Advisory
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavClick('services')}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1 ${
                        isActive
                          ? 'text-navy-900 bg-slate-100/80 font-semibold'
                          : 'text-slate-700 hover:text-navy-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </button>

                    {/* Services Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 mt-1 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                        <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400 px-3 py-1.5">
                          Practice Areas
                        </div>
                        <div className="space-y-1">
                          <button
                            onClick={() => handleNavClick('tax-solutions')}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition group flex flex-col"
                          >
                            <span className="text-xs font-semibold text-slate-900 group-hover:text-gold-600">
                              Tax Preparation & Planning
                            </span>
                            <span className="text-[11px] text-slate-500">
                              Individual & corporate federal/state filings
                            </span>
                          </button>
                          <button
                            onClick={() => handleNavClick('accounting')}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition group flex flex-col"
                          >
                            <span className="text-xs font-semibold text-slate-900 group-hover:text-gold-600">
                              Accounting & Bookkeeping
                            </span>
                            <span className="text-[11px] text-slate-500">
                              Reconciled ledgers & GAAP financial reports
                            </span>
                          </button>
                          <button
                            onClick={() => handleNavClick('business')}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition group flex flex-col"
                          >
                            <span className="text-xs font-semibold text-slate-900 group-hover:text-gold-600">
                              Business Advisory & Payroll
                            </span>
                            <span className="text-[11px] text-slate-500">
                              Cash flow modeling & executive guidance
                            </span>
                          </button>
                          <button
                            onClick={() => handleNavClick('calculator')}
                            className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/60 transition group flex items-center justify-between border border-slate-200/60"
                          >
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-navy-900 group-hover:text-gold-700">
                                Tax Estimate Calculator
                              </span>
                              <span className="text-[10px] text-slate-500">Interactive baseline modeling</span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-gold-600 group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'text-navy-900 bg-slate-100/80 font-semibold'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-slate-600 hover:text-navy-900 hover:bg-slate-100 rounded-xl transition flex items-center gap-1.5 text-xs font-medium"
              title="Search website (⌘K)"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline text-slate-500">Search</span>
            </button>

            {/* Client Login or Logged In User Pill */}
            {userProfile ? (
              <button
                onClick={() => handleNavClick('portal')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-medium border border-slate-200 transition"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="font-semibold">{userProfile.name.split(' ')[0]}'s Portal</span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-slate-700 hover:text-navy-900 hover:bg-slate-100 text-xs font-semibold transition border border-slate-200"
              >
                <Lock className="w-3.5 h-3.5 text-gold-600" />
                <span>Client Login</span>
              </button>
            )}

            {/* Primary CTA: Book a Consultation */}
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              <span>Book a Consultation</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-navy-900 rounded-lg hover:bg-slate-100"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-navy-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-3 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  currentPage === link.id
                    ? 'bg-navy-900 text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('calculator')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-gold-700 bg-amber-50/50 hover:bg-amber-50 flex items-center justify-between"
            >
              <span>Tax Calculator</span>
              <ArrowRight className="w-4 h-4 text-gold-600" />
            </button>
            <button
              onClick={() => handleNavClick('portal')}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
            >
              <Lock className="w-4 h-4 text-gold-600" />
              <span>Client Portal & Document Vault</span>
            </button>
          </div>

          <div className="pt-4 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4 text-gold-400" />
              <span>Book a Consultation</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-gold-600" />
              <span>Client Portal Sign In</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
