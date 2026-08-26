import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, User, Mail, Phone, Briefcase, MessageSquare, ArrowRight, ShieldCheck, Download, Sparkles, X } from 'lucide-react';
import { ConsultationBooking } from '../types';
import { CORE_SERVICES, TEAM_MEMBERS } from '../data/mockData';

interface BookingFormProps {
  initialService?: string;
  initialAdvisor?: string;
  initialType?: 'Individual' | 'Business';
  onSuccess?: () => void;
  standalone?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialService = 'tax-preparation',
  initialAdvisor = 'any',
  initialType = 'Individual',
  onSuccess,
  standalone = false,
}) => {
  const [formData, setFormData] = useState<ConsultationBooking>({
    fullName: '',
    email: '',
    phone: '',
    clientType: initialType,
    serviceNeeded: initialService,
    preferredAdvisor: initialAdvisor,
    preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    preferredTime: '10:00 AM',
    message: '',
    contactPreference: 'video',
    annualRevenueOrIncome: 'Under $150,000',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Please complete all required contact fields.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate swift server processing
    setTimeout(() => {
      const generatedRef = 'VAN-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(generatedRef);
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    }, 600);
  };

  const handleDownloadInvite = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Vantage Tax & Advisory//Consultation Schedule//EN
BEGIN:VEVENT
SUMMARY:Vantage Tax & Advisory Consultation (${bookingRef})
DESCRIPTION:Consultation session regarding ${formData.serviceNeeded} with Vantage Advisory team.
DTSTART:${formData.preferredDate.replace(/-/g, '')}T140000Z
DTEND:${formData.preferredDate.replace(/-/g, '')}T150000Z
LOCATION:Secure Video Conference Link (sent via email)
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Vantage-Consultation-${bookingRef}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isSubmitted) {
    return (
      <div id="booking-confirmation-view" className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold block mb-2">
          Consultation Request Confirmed
        </span>
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 mb-3">
          Consultation Request Received
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
          Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. A senior advisor will review your information and confirm your calendar appointment within one business day.
        </p>

        {/* Confirmation Details Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left mb-8 space-y-2.5 text-xs text-slate-700">
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500 font-medium">Reference Code:</span>
            <span className="font-mono font-bold text-navy-900">{bookingRef}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500 font-medium">Service Focus:</span>
            <span className="font-semibold text-slate-900 capitalize">{formData.serviceNeeded.replace(/-/g, ' ')}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500 font-medium">Requested Schedule:</span>
            <span className="font-semibold text-slate-900">{formData.preferredDate} at {formData.preferredTime}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500 font-medium">Format:</span>
            <span className="font-semibold text-slate-900 uppercase">{formData.contactPreference} Conference</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Confirmation Sent To:</span>
            <span className="font-medium text-slate-900">{formData.email}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleDownloadInvite}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-medium px-5 py-3 rounded-xl text-xs transition shadow-sm"
          >
            <Download className="w-4 h-4" />
            Add to Calendar (.ics)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: '',
                email: '',
                phone: '',
                clientType: 'Individual',
                serviceNeeded: 'tax-preparation',
                preferredAdvisor: 'any',
                preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
                preferredTime: '10:00 AM',
                message: '',
                contactPreference: 'video',
                annualRevenueOrIncome: 'Under $150,000',
              });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-5 py-3 rounded-xl text-xs transition"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl ${standalone ? 'border border-slate-200/90 shadow-xl' : ''} p-6 sm:p-8 md:p-10`}>
      <div className="mb-8">
        <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-semibold block mb-2">
          Confidential Consultation
        </span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 tracking-tight">
          Let's Talk About Your Finances.
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          Schedule a focused strategic review with our credentialed tax and accounting advisors.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Client Type Toggle */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            1. Select Client Type *
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, clientType: 'Individual' })}
              className={`py-3 px-4 rounded-xl border text-sm font-medium flex items-center justify-center gap-2.5 transition ${
                formData.clientType === 'Individual'
                  ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Individual / Personal</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, clientType: 'Business' })}
              className={`py-3 px-4 rounded-xl border text-sm font-medium flex items-center justify-center gap-2.5 transition ${
                formData.clientType === 'Business'
                  ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Business / Corporate</span>
            </button>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="booking-fullname" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="booking-fullname"
                type="text"
                required
                placeholder="e.g. Katherine Hayes"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="booking-email"
                type="email"
                required
                placeholder="katherine@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="booking-phone"
                type="tel"
                required
                placeholder="(555) 012-3456"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Service Needed & Advisor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="booking-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Primary Service Needed *
            </label>
            <select
              id="booking-service"
              value={formData.serviceNeeded}
              onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
            >
              {CORE_SERVICES.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {svc.title} ({svc.category.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="booking-advisor" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Preferred Advisor (Optional)
            </label>
            <select
              id="booking-advisor"
              value={formData.preferredAdvisor}
              onChange={(e) => setFormData({ ...formData, preferredAdvisor: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
            >
              <option value="any">First Available Senior Advisor</option>
              {TEAM_MEMBERS.map((tm) => (
                <option key={tm.id} value={tm.name}>
                  {tm.name} — {tm.role}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date & Time Scheduling */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="booking-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Preferred Date *
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="booking-date"
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-time" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Preferred Time Window *
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                id="booking-time"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              >
                <option value="09:00 AM">09:00 AM – 10:00 AM (Morning)</option>
                <option value="11:00 AM">11:00 AM – 12:00 PM (Midday)</option>
                <option value="02:00 PM">02:00 PM – 03:00 PM (Afternoon)</option>
                <option value="04:30 PM">04:30 PM – 05:30 PM (Late Afternoon)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="booking-format" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Meeting Format
            </label>
            <select
              id="booking-format"
              value={formData.contactPreference}
              onChange={(e) => setFormData({ ...formData, contactPreference: e.target.value as any })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
            >
              <option value="video">Secure HD Video Conference</option>
              <option value="phone">Direct Phone Call</option>
              <option value="in-person">In-Office (NY or SF Location)</option>
            </select>
          </div>
        </div>

        {/* Message / Objectives */}
        <div>
          <label htmlFor="booking-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Brief Description of Financial Needs or Questions
          </label>
          <textarea
            id="booking-message"
            rows={3}
            placeholder="Tell us about your upcoming filing, multi-state presence, bookkeeping volume, or specific tax planning priorities..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden resize-y"
          />
        </div>

        {/* Trust & Submit */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strict confidentiality & non-disclosure guaranteed</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-8 py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20 transition duration-150 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Scheduling Consultation...</span>
            ) : (
              <>
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export const BookingModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialAdvisor?: string;
}> = ({ isOpen, onClose, initialService, initialAdvisor }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
          <BookingForm
            initialService={initialService}
            initialAdvisor={initialAdvisor}
            onSuccess={onClose}
          />
        </div>
      </div>
    </div>
  );
};

