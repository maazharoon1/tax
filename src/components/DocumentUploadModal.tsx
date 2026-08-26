import React, { useState, useRef } from 'react';
import { UploadCloud, File, CheckCircle2, AlertCircle, X, Trash2, Download, Eye, Lock, Shield, FileText } from 'lucide-react';
import { UploadedDoc } from '../types';
import { DEMO_PORTAL_DOCS } from '../data/mockData';

interface DocumentUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentUploadModal: React.FC<DocumentUploadModalProps> = ({ isOpen, onClose }) => {
  const [docs, setDocs] = useState<UploadedDoc[]>(DEMO_PORTAL_DOCS);
  const [selectedCategory, setSelectedCategory] = useState<UploadedDoc['category']>('Tax Documents');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadSuccessName, setUploadSuccessName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const categories: UploadedDoc['category'][] = [
    'Tax Documents',
    'Receipts',
    'Business Records',
    'Payroll Documents',
    'Other'
  ];

  const handleSimulatedUpload = (fileName: string, fileSize: string) => {
    setUploadProgress(15);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 30;
        if (prev >= 90) {
          clearInterval(interval);
          setTimeout(() => {
            const newDoc: UploadedDoc = {
              id: 'doc-' + Date.now(),
              name: fileName,
              category: selectedCategory,
              size: fileSize,
              uploadDate: 'Just now',
              status: 'Processing',
              fileType: fileName.split('.').pop()?.toUpperCase() || 'PDF'
            };
            setDocs((d) => [newDoc, ...d]);
            setUploadProgress(null);
            setUploadSuccessName(fileName);
            setTimeout(() => setUploadSuccessName(null), 4000);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      handleSimulatedUpload(file.name, sizeStr);
    }
  };

  const handleManualSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      handleSimulatedUpload(file.name, sizeStr);
    }
  };

  const handleDelete = (id: string) => {
    setDocs(docs.filter((d) => d.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-navy-900 text-white px-6 py-5 flex items-center justify-between border-b border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                Upload Documents Securely
              </h3>
              <p className="text-xs text-slate-300">
                Direct client vault transmission for Vantage advisory review
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Category Pills */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              1. Document Classification Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-navy-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Drag & Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleFileDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-gold-500 bg-amber-50/50 scale-[0.99]'
                : 'border-slate-300 hover:border-navy-700 bg-slate-50/60 hover:bg-slate-50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleManualSelect}
              className="hidden"
              multiple
            />
            <div className="w-14 h-14 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center mx-auto text-navy-900 mb-3">
              <UploadCloud className="w-7 h-7 text-gold-600" />
            </div>
            <h4 className="text-sm font-semibold text-slate-900 mb-1">
              Drag and drop your files here, or <span className="text-gold-600 underline">browse files</span>
            </h4>
            <p className="text-xs text-slate-500">
              Target Category: <strong className="text-navy-900">{selectedCategory}</strong> · Supports PDF, XLSX, DOCX, ZIP, JPG, PNG (Max 50MB)
            </p>
          </div>

          {/* Progress Bar if active */}
          {uploadProgress !== null && (
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>Uploading and encrypting document...</span>
                <span className="font-mono text-navy-900">{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-500 transition-all duration-150"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Success Flash */}
          {uploadSuccessName && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>{uploadSuccessName}</strong> successfully received and routed to your advisor queue!
              </span>
            </div>
          )}

          {/* Existing Vault Documents */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Current Client Vault Documents ({docs.length})
              </h4>
              <span className="text-[11px] text-slate-500">Encrypted Repository View</span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-navy-900/5 text-navy-900 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-gold-600" />
                    </div>
                    <div className="truncate">
                      <span className="font-medium text-slate-900 block truncate">{doc.name}</span>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span className="px-1.5 py-0.2 rounded bg-slate-100 font-mono text-[10px] text-slate-600">
                          {doc.category}
                        </span>
                        <span>{doc.size}</span>
                        <span>· {doc.uploadDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        doc.status === 'Reviewed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {doc.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(doc.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-rose-50 transition"
                      title="Remove document"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Note */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] text-slate-500 gap-2">
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <span>Files are cataloged directly in your confidential account folder.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-navy-900 text-white rounded-lg hover:bg-navy-800 text-xs font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
