import React, { useState } from 'react';
import { 
  Lock, FileText, UploadCloud, Calendar, Clock, CheckCircle2, 
  Download, Eye, ShieldCheck, AlertCircle, ArrowRight, UserCheck, LogOut, Plus 
} from 'lucide-react';
import { PageId } from '../types';
import { TAX_DEADLINES } from '../data/mockData';

interface PortalViewProps {
  userProfile?: { name: string; email: string } | null;
  onOpenUpload: () => void;
  onOpenBooking: () => void;
  onLogout: () => void;
  onOpenLogin: () => void;
}

export const PortalView: React.FC<PortalViewProps> = ({
  userProfile,
  onOpenUpload,
  onOpenBooking,
  onLogout,
  onOpenLogin,
}) => {
  const [activeTab, setActiveTab] = useState<'filings' | 'documents' | 'deadlines'>('filings');

  // If not logged in, prompt user to log in
  if (!userProfile) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 max-w-md w-full text-center space-y-6 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              Vantage Client Vault Sign In
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Access your historical tax returns, reconciled monthly financial statements, and upload tax documentation securely.
            </p>
          </div>

          <button
            onClick={onOpenLogin}
            className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
          >
            <Lock className="w-3.5 h-3.5 text-gold-400" />
            <span>Sign In to Client Portal</span>
          </button>

          <div className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>256-Bit Encrypted SOC2 Compliant Environment</span>
          </div>
        </div>
      </div>
    );
  }

  const sampleFilings = [
    {
      id: 'f-1',
      title: '2025 Federal & State Form 1040',
      type: 'Individual Return',
      status: 'In Senior CPA Review',
      statusColor: 'bg-amber-50 text-amber-800 border-amber-200',
      dueDate: 'April 15, 2026',
      advisor: 'Daniel Mercer, CPA',
      progress: 75,
    },
    {
      id: 'f-2',
      title: '2025 S-Corporation Form 1120-S',
      type: 'Business Return',
      status: 'Ready for Signature',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dueDate: 'March 16, 2026',
      advisor: 'Sophia Bennett, CPA',
      progress: 95,
    },
    {
      id: 'f-3',
      title: 'Q4 2025 Reconciled Management Report',
      type: 'GAAP Accounting',
      status: 'Completed & Archived',
      statusColor: 'bg-slate-100 text-slate-800 border-slate-200',
      dueDate: 'Jan 15, 2026',
      advisor: 'Elena Rostova, CFA',
      progress: 100,
    },
  ];

  const sampleVaultDocs = [
    { name: '2024_Form_1040_Executed_Return.pdf', size: '2.4 MB', date: 'Oct 14, 2025', category: 'Tax Return' },
    { name: '2024_Form_1120S_Executed_Return.pdf', size: '3.1 MB', date: 'Sep 10, 2025', category: 'Tax Return' },
    { name: 'Dec_2025_Monthly_Financial_Package.pdf', size: '1.2 MB', date: 'Jan 05, 2026', category: 'Financial Statement' },
    { name: 'W2_Consolidated_Vantage_Upload.pdf', size: '890 KB', date: 'Jan 22, 2026', category: 'Client Upload' },
    { name: '1099_Consolidated_Brokerage_Summary.pdf', size: '1.6 MB', date: 'Feb 02, 2026', category: 'Client Upload' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Portal Header */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 mb-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-navy-900 text-gold-400 font-serif font-bold text-xl flex items-center justify-center shadow-md">
              {userProfile.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-navy-900">
                  Welcome, {userProfile.name}
                </h1>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  Active Client
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Client ID: <strong className="font-mono text-navy-900">VAN-2026-8891</strong> · Primary Advisor: <strong>Daniel Mercer, CPA</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenUpload}
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Upload Documents</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="bg-navy-900 hover:bg-navy-800 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <Calendar className="w-3.5 h-3.5 text-gold-400" />
              <span>Book Review</span>
            </button>
            <button
              onClick={onLogout}
              className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 mb-8 space-x-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('filings')}
            className={`pb-3 transition relative flex items-center gap-2 ${
              activeTab === 'filings'
                ? 'text-navy-900 border-b-2 border-navy-900 font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Active Filings & Engagements ({sampleFilings.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`pb-3 transition relative flex items-center gap-2 ${
              activeTab === 'documents'
                ? 'text-navy-900 border-b-2 border-navy-900 font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Document Vault ({sampleVaultDocs.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('deadlines')}
            className={`pb-3 transition relative flex items-center gap-2 ${
              activeTab === 'deadlines'
                ? 'text-navy-900 border-b-2 border-navy-900 font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>2026 Tax Deadlines Calendar</span>
          </button>
        </div>

        {/* 1. FILINGS TAB */}
        {activeTab === 'filings' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sampleFilings.map((filing) => (
                <div
                  key={filing.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                        {filing.type}
                      </span>
                      <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${filing.statusColor}`}>
                        {filing.status}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-base text-navy-900 mb-1">
                      {filing.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Assigned Advisor: <strong>{filing.advisor}</strong>
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Engagement Progress</span>
                      <span className="font-mono font-bold text-navy-900">{filing.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-navy-900 h-full rounded-full transition-all duration-500"
                        style={{ width: `${filing.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span>Filing Target:</span>
                      <span className="font-semibold text-slate-800">{filing.dueDate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs animate-in fade-in duration-150">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-navy-900">
                  Encrypted Document Archive
                </h3>
                <p className="text-xs text-slate-500">
                  All historical files and returns are stored with 256-bit AES encryption.
                </p>
              </div>
              <button
                onClick={onOpenUpload}
                className="bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Upload New File</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-mono uppercase text-[10px]">
                    <th className="pb-3 px-2 font-semibold">Document Name</th>
                    <th className="pb-3 px-2 font-semibold">Category</th>
                    <th className="pb-3 px-2 font-semibold">Size</th>
                    <th className="pb-3 px-2 font-semibold">Date Archived</th>
                    <th className="pb-3 px-2 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sampleVaultDocs.map((doc, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition">
                      <td className="py-3 px-2 font-medium text-slate-900 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gold-600 shrink-0" />
                        <span className="truncate max-w-xs">{doc.name}</span>
                      </td>
                      <td className="py-3 px-2 text-slate-600">
                        <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-mono">
                          {doc.category}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-slate-500 font-mono">{doc.size}</td>
                      <td className="py-3 px-2 text-slate-600">{doc.date}</td>
                      <td className="py-3 px-2 text-right">
                        <button
                          onClick={() => alert(`Downloading ${doc.name} from encrypted client archive...`)}
                          className="text-navy-900 hover:text-gold-600 font-semibold inline-flex items-center gap-1 p-1 hover:bg-slate-100 rounded"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. DEADLINES CALENDAR TAB */}
        {activeTab === 'deadlines' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6 animate-in fade-in duration-150">
            <div>
              <h3 className="font-serif font-bold text-lg text-navy-900">
                2026 Key Federal & State Deadlines
              </h3>
              <p className="text-xs text-slate-500">
                Statutory filing windows and estimated quarterly tax milestone dates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TAX_DEADLINES.map((dl, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[10px] font-mono uppercase font-bold leading-none">
                      {dl.date.split(' ')[0]}
                    </span>
                    <span className="text-base font-bold font-serif leading-none mt-1">
                      {dl.date.split(' ')[1].replace(',', '')}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-xs text-navy-900">{dl.title}</span>
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-white text-slate-600 border border-slate-200">
                        {dl.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {dl.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
