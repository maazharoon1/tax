import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, ShieldCheck, Send, 
  CheckCircle2, ArrowRight, Calendar, Lock 
} from 'lucide-react';
import { PageId } from '../types';
import { OFFICE_LOCATIONS } from '../data/mockData';

interface ContactViewProps {
  onNavigate: (page: PageId, extraId?: string) => void;
  onOpenBooking: () => void;
  onOpenUpload: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenUpload,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    entityType: 'Individual / Household',
    serviceNeeded: 'Tax Preparation & Filing',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
            Direct Advisory Channels
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            Connect With Our Advisory Practice.
          </h1>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Reach our advisory team via phone, encrypted messaging, or schedule a formal discovery consultation at our New York or San Francisco offices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: Form or Confirmation */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy-900">
                  Message Transmitted Successfully
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. A credentialed senior advisor has received your inquiry and will respond within 24 business hours.
                </p>

                <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        entityType: 'Individual / Household',
                        serviceNeeded: 'Tax Preparation & Filing',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                  <button
                    onClick={onOpenBooking}
                    className="px-5 py-2.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    <span>Book Formal Consultation</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-serif font-bold text-xl text-navy-900 mb-1">
                    Send an Advisory Inquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    All submitted communications are protected under strict fiduciary confidentiality.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. eleanor@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Entity Type
                    </label>
                    <select
                      value={formData.entityType}
                      onChange={(e) => setFormData({ ...formData, entityType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden"
                    >
                      <option value="Individual / Household">Individual / Household</option>
                      <option value="Sole Proprietor / Freelancer">Sole Proprietor / Freelancer</option>
                      <option value="LLC / S-Corporation">LLC / S-Corporation</option>
                      <option value="C-Corporation / Tech Venture">C-Corporation / Tech Venture</option>
                      <option value="Multi-Entity Partnership">Multi-Entity Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Primary Service Discipline
                  </label>
                  <select
                    value={formData.serviceNeeded}
                    onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden"
                  >
                    <option value="Tax Preparation & Filing">Tax Preparation & Filing</option>
                    <option value="Strategic Tax Planning">Strategic Tax Planning</option>
                    <option value="Monthly Bookkeeping & Accounting">Monthly Bookkeeping & Accounting</option>
                    <option value="Business Advisory & CFO Services">Business Advisory & CFO Services</option>
                    <option value="Multi-State Nexus Review">Multi-State Nexus Review</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                    Your Message or Scenario Summary
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly describe your tax situation, business entities, or upcoming financial deadlines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:ring-1 focus:ring-navy-900 focus:outline-hidden resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition disabled:opacity-50"
                >
                  {loading ? (
                    <span>Transmitting Secure Message...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-gold-400" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Office Locations & Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Box */}
            <div className="bg-navy-900 text-white rounded-3xl p-7 shadow-lg space-y-5">
              <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-wider block">
                Direct Contact Desk
              </span>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">(800) 555-0194</div>
                    <div className="text-[11px] text-slate-400">Direct Client Line · Toll-Free</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">advisory@vantagetaxadvisory.com</div>
                    <div className="text-[11px] text-slate-400">General Advisory Communications</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Operating Hours (EST)</div>
                    <div className="text-[11px] text-slate-400">
                      Monday – Friday: 8:00 AM – 6:00 PM <br />
                      Saturday (Jan – Apr): 9:00 AM – 2:00 PM
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-navy-800 flex flex-col gap-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation Appointment</span>
                </button>
                <button
                  onClick={onOpenUpload}
                  className="w-full bg-navy-800 hover:bg-navy-750 text-slate-200 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition border border-navy-700"
                >
                  <Lock className="w-3.5 h-3.5 text-gold-400" />
                  <span>Secure Document Upload</span>
                </button>
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase text-slate-500 font-bold tracking-wider block">
                Office Locations
              </span>

              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.city}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-navy-900">
                      {office.type}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                      {office.city}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                    <span>{office.address}, {office.location}</span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 pt-1 border-t border-slate-100">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{office.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
