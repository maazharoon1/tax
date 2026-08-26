import React, { useState } from 'react';
import { ShieldCheck, Mail, ArrowRight, CheckCircle2, Lock, Phone, MapPin } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onOpenLogin: () => void;
  onOpenUpload: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenLogin,
  onOpenUpload,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 4000);
  };

  const handleLink = (page: PageId, extraId?: string) => {
    onNavigate(page, extraId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-12 border-t border-navy-900">
      {/* Top Banner Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-navy-900">
          {/* Brand Info & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-center text-gold-400 font-serif font-bold text-xl">
                V
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-white tracking-tight block leading-none">
                  VANTAGE
                </span>
                <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase mt-0.5 block">
                  Tax & Advisory
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              <strong className="text-slate-200">Clarity in Every Number.</strong> Providing strategic tax planning, accounting, and consultative business advisory for individuals and ambitious enterprises.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span>450 Lexington Ave, Suite 2400, Financial District, New York, NY 10017</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <span>(800) 555-0194 · Direct Client Line</span>
              </div>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-8">
            {/* Services */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <button onClick={() => handleLink('tax-solutions')} className="hover:text-white transition">
                    Tax Preparation
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('tax-solutions')} className="hover:text-white transition">
                    Tax Planning
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('accounting')} className="hover:text-white transition">
                    Accounting
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('bookkeeping')} className="hover:text-white transition">
                    Bookkeeping
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('business')} className="hover:text-white transition">
                    Payroll Support
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('business')} className="hover:text-white transition">
                    Business Advisory
                  </button>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <button onClick={() => handleLink('resources')} className="hover:text-white transition">
                    Tax Checklists
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('blog')} className="hover:text-white transition">
                    Advisory Blog
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('faq')} className="hover:text-white transition">
                    Frequently Asked
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('calculator')} className="hover:text-white transition text-gold-400 font-medium">
                    Tax Calculator
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('case-studies')} className="hover:text-white transition">
                    Case Studies
                  </button>
                </li>
              </ul>
            </div>

            {/* Company & Client */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold mb-4">
                Client & Firm
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <button onClick={() => handleLink('about')} className="hover:text-white transition">
                    About Vantage
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLink('team')} className="hover:text-white transition">
                    Advisory Team
                  </button>
                </li>
                <li>
                  <button onClick={onOpenLogin} className="hover:text-white transition text-gold-300">
                    Client Portal
                  </button>
                </li>
                <li>
                  <button onClick={onOpenUpload} className="hover:text-white transition">
                    Document Vault
                  </button>
                </li>
                <li>
                  <button onClick={onOpenBooking} className="hover:text-white transition font-semibold text-white">
                    Book Consultation
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold">
              The Vantage Executive Brief
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Curated quarterly analysis on tax policy changes, IRS regulatory updates, and corporate cash flow strategies.
            </p>

            {newsletterSubscribed ? (
              <div className="p-3 bg-emerald-950/60 border border-emerald-800 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you. You are enrolled in the quarterly brief.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    required
                    placeholder="executive@company.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-navy-900 border border-navy-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-1 focus:ring-gold-500 focus:outline-hidden"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <span>Subscribe to Insights</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span>© {new Date().getFullYear()} Vantage Tax & Advisory LLC. All rights reserved.</span>
            <button
              onClick={() => setLegalModal('privacy')}
              className="hover:text-slate-300 transition underline underline-offset-4"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setLegalModal('terms')}
              className="hover:text-slate-300 transition underline underline-offset-4"
            >
              Terms of Engagement
            </button>
            <button
              onClick={() => setLegalModal('disclaimer')}
              className="hover:text-slate-300 transition underline underline-offset-4"
            >
              Regulatory Disclaimer
            </button>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            <ShieldCheck className="w-4 h-4 text-gold-500" />
            <span>Confidential Financial Services Framework</span>
          </div>
        </div>

        {/* Bottom Disclaimer Banner */}
        <div className="mt-6 pt-4 border-t border-navy-900/60 text-[11px] text-slate-500 leading-relaxed text-center sm:text-left">
          <strong>Important Advisory Notice:</strong> Vantage Tax & Advisory is a professional advisory brand. Materials and digital calculators presented are for general informational purposes only and should not be construed as formal legal or tax counsel without an executed engagement agreement.
        </div>
      </div>

      {/* Legal Simple Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-xs">
          <div className="bg-white text-slate-900 max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-navy-900 capitalize">
              {legalModal === 'privacy' && 'Client Privacy & Data Security Policy'}
              {legalModal === 'terms' && 'Terms of Client Engagement'}
              {legalModal === 'disclaimer' && 'Regulatory & Tax Advice Disclaimer'}
            </h3>
            <div className="text-xs text-slate-600 space-y-2 max-h-64 overflow-y-auto leading-relaxed border-y border-slate-100 py-3">
              <p>
                At Vantage Tax & Advisory, client confidentiality is the bedrock of our practice. We adhere strictly to professional standards for CPA and advisory firms regarding the safeguarding of non-public personal and corporate financial records.
              </p>
              <p>
                Calculations provided across interactive tools are mathematical estimates and should be verified with a dedicated advisor prior to filing. No outcome guarantees are implied.
              </p>
              <p>
                All communications and document transfers through the Vantage portal utilize encrypted protocols.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 bg-navy-900 text-white rounded-xl text-xs font-semibold hover:bg-navy-800"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
