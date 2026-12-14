import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Cpu, Eye, EyeOff, KeyRound, MessageCircle } from 'lucide-react';
import { isValidPassword } from '../auth';
import AI_BG from '../assets/images/ai_signal_core_bg_1797262513433.jpg';
import AI_EMBLEM from '../assets/images/ai_signal_emblem_1797262514748.jpg';

const SUPPORT_ID = '@ikramb25freemood';
const SUPPORT_URL = 'https://t.me/ikramb25freemood';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [pwd, setPwd] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [copiedSupport, setCopiedSupport] = useState(false);
  const [bgErr, setBgErr] = useState(false);
  const [emblemErr, setEmblemErr] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidPassword(pwd)) {
      setError('');
      onLogin();
    } else {
      setError('Wrong password.');
    }
  };

  const handleCopySupport = () => {
    navigator.clipboard?.writeText(SUPPORT_ID);
    setCopiedSupport(true);
    setTimeout(() => setCopiedSupport(false), 1800);
  };

  return (
    <div className="min-h-[100dvh] bg-[#05080F] text-slate-100 flex items-center justify-center p-4 relative overflow-y-auto overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[460px] h-[280px] bg-cyan-500/15 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-[400px] ai-frame rounded-3xl overflow-hidden relative z-10">
        {/* AI Cyber Graphics Header */}
        <div className="relative h-40 p-6 flex flex-col justify-end overflow-hidden border-b border-cyan-500/20">
          {!bgErr ? (
            <img
              src={AI_BG}
              alt="AI Quantum Signal Network"
              referrerPolicy="no-referrer"
              onError={() => setBgErr(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#05080F]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A] via-[#090E1A]/65 to-black/30" />

          <div className="relative z-10 flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl overflow-hidden border border-cyan-400/50 bg-[#05080F] flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] shrink-0">
              {!emblemErr ? (
                <img
                  src={AI_EMBLEM}
                  alt="AI Signal Core"
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Cpu className="w-6 h-6 text-cyan-400" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white leading-tight">
                AI Signal Pro
              </h1>
              <p className="text-xs text-cyan-300 font-semibold mt-0.5">
                NeoxClub · 30S AI Engine
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="vip-code"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-300"
              >
                <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                <span>Access Password</span>
              </label>
              <div className="relative">
                <input
                  id="vip-code"
                  type={showPwd ? 'text' : 'password'}
                  value={pwd}
                  onChange={(e) => {
                    setPwd(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  className="w-full min-h-[48px] bg-[#05080F] border border-cyan-500/25 focus:border-cyan-400 rounded-xl pl-4 pr-12 py-3 text-base font-mono font-semibold text-white placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/30 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] hover:brightness-110 active:scale-[0.99] text-[#05080F] font-extrabold text-sm tracking-wide transition-all flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(0,240,255,0.28)]"
            >
              <span>Connect AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Support ID Box */}
          <div className="rounded-2xl bg-[#05080F] border border-cyan-500/15 p-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-cyan-400/15 text-cyan-300 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block">Support ID</span>
                <a
                  href={SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono font-semibold text-cyan-300 hover:underline truncate block"
                >
                  {SUPPORT_ID}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopySupport}
              className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-slate-200 flex items-center gap-1 shrink-0 transition-colors"
            >
              {copiedSupport ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
