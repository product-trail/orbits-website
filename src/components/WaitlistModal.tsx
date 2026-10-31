import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { Button, Logo } from './Shared';

export function WaitlistModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white border border-slate-200/90 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative">
        {submitted ? (
          <div className="p-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6 border border-emerald-100">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">You're on the early access list.</h3>
            <p className="text-slate-500 mb-8">We'll invite your workspace shortly.</p>
            <Button onClick={onClose} variant="primary" className="w-full py-3">
              Return to Website
            </Button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <Logo className="h-9 sm:h-10 w-auto" />
                <span className="text-slate-300">|</span>
                <span className="text-sm font-semibold text-slate-600">Free Access</span>
              </div>
              <button 
                onClick={onClose} 
                className="text-slate-400 hover:text-slate-700 transition-colors p-1"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Work Email address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="you@company.com" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Role</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>Select your primary role</option>
                    <option>Product Manager</option>
                    <option>Project Manager</option>
                    <option>Startup Founder / Co-founder</option>
                    <option>Head of Product / VP</option>
                    <option>Program or Delivery Lead</option>
                    <option>Other</option>
                  </select>
                </div>
                <Button type="submit" variant="primary" className="w-full mt-3 py-3 text-base shadow-md">
                  Get Free Early Access
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
