import React, { useState } from 'react';
import { Lock, Mail, User, KeyRound, ArrowRight, X, ShieldCheck, CheckCircle2, Building, Sparkles } from 'lucide-react';

interface ClientLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userProfile: { name: string; email: string; clientType: string }) => void;
}

export const ClientLoginModal: React.FC<ClientLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleQuickDemoFill = (type: 'individual' | 'business') => {
    if (type === 'individual') {
      setEmail('katherine.hayes@example.com');
      setPassword('••••••••••••');
      setFullName('Katherine Hayes');
    } else {
      setEmail('marcus@thorntonlogistics.com');
      setPassword('••••••••••••');
      setFullName('Marcus Thornton (Thornton Logistics)');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setMsg(null);

    setTimeout(() => {
      setIsProcessing(false);
      if (mode === 'forgot') {
        setMsg({
          type: 'success',
          text: `A secure password reset link has been dispatched to ${email || 'your email'}.`
        });
        return;
      }

      const clientName = fullName || (email.includes('@') ? email.split('@')[0].replace('.', ' ') : 'Valued Client');
      onLoginSuccess({
        name: clientName,
        email: email || 'client@vantage-portal.com',
        clientType: email.includes('logistics') || email.includes('corp') ? 'Business Client' : 'Private Client'
      });
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-navy-900 text-white px-6 py-5 flex items-center justify-between border-b border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/20 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                {mode === 'login' && 'Client Portal Sign In'}
                {mode === 'register' && 'Create Client Account'}
                {mode === 'forgot' && 'Reset Portal Password'}
              </h3>
              <p className="text-[11px] text-slate-300">
                Secure financial repository & filing status dashboard
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Pre-fill helper */}
        <div className="bg-slate-50 px-6 py-2.5 border-b border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
          <span className="font-medium text-slate-700">One-Click Client Demo:</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoFill('individual')}
              className="text-gold-700 hover:text-navy-900 underline font-medium"
            >
              Personal Profile
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => handleQuickDemoFill('business')}
              className="text-gold-700 hover:text-navy-900 underline font-medium"
            >
              Corporate Profile
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {msg && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                msg.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {msg.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : null}
              <span>{msg.text}</span>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label htmlFor="reg-fullname" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Legal Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  placeholder="e.g. Katherine Hayes"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="client-email" className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="client-email"
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="client-password" className="text-xs font-semibold text-slate-700">
                  Password *
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-gold-600 hover:text-gold-700 font-medium"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="client-password"
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-navy-900 focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {mode === 'login' && (
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-navy-900 focus:ring-navy-900"
                />
                <span>Remember Me on this device</span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition disabled:opacity-50 mt-2"
          >
            {isProcessing ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>
                  {mode === 'login' && 'Sign In to Portal'}
                  {mode === 'register' && 'Create Client Account'}
                  {mode === 'forgot' && 'Send Reset Link'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Toggle */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 text-center text-xs text-slate-600">
          {mode === 'login' ? (
            <div>
              Don't have a portal account yet?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setMsg(null);
                }}
                className="font-bold text-navy-900 hover:text-gold-600 underline ml-1"
              >
                Create Client Account
              </button>
            </div>
          ) : (
            <div>
              Already have an active account?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setMsg(null);
                }}
                className="font-bold text-navy-900 hover:text-gold-600 underline ml-1"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
