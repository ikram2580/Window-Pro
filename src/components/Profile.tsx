import { useState } from 'react';
import { Check, Copy, Cpu, ExternalLink, LifeBuoy, LogOut, ShieldCheck, Ticket } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import AI_EMBLEM from '../assets/images/ai_signal_emblem_1797262514748.jpg';

const SUPPORT_ID = '@ikramb25freemood';
const OWNER_ID = '@RS_IKRAM_Y20';

export default function Profile({ onLogout }: { onLogout: () => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [imgErr, setImgErr] = useState(false);

  const copyText = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedId(val);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex-1 overflow-y-auto p-3.5 pb-5">
      <div className="flex flex-col items-center mt-4 mb-6">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border border-cyan-400/50 bg-[#05080F] flex items-center justify-center shadow-[0_0_24px_rgba(0,240,255,0.28)]">
          {!imgErr ? (
            <img
              src={AI_EMBLEM}
              alt="AI Signal Pro"
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Cpu className="w-9 h-9 text-cyan-400" />
          )}
        </div>

        <h2 className="text-xl font-bold text-white mt-3">AI Signal Pro</h2>
        <p className="text-xs text-cyan-300 font-semibold mt-0.5">NeoxClub · WinGo 30S</p>
      </div>

      {/* Club Info */}
      <div className="ai-panel rounded-2xl divide-y divide-white/[0.07]">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Ticket className="w-4 h-4 text-cyan-300" />
            <span className="text-xs text-slate-400">Invite Code</span>
          </div>
          <button
            type="button"
            onClick={() => copyText('HDZBTXN')}
            className="text-xs font-mono font-semibold text-cyan-300 flex items-center gap-1.5"
          >
            <span>HDZBTXN</span>
            {copiedId === 'HDZBTXN' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-slate-400">Status</span>
          </div>
          <span className="text-xs font-semibold text-emerald-400">Active AI</span>
        </div>
      </div>

      {/* Support IDs */}
      <div className="mt-3.5 ai-panel rounded-2xl divide-y divide-white/[0.07]">
        <div className="px-4 py-3 flex items-center gap-2">
          <LifeBuoy className="w-4 h-4 text-cyan-300" />
          <span className="text-xs font-semibold text-white">Support ID</span>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-400 block">Support</span>
            <a
              href="https://t.me/ikramb25freemood"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono font-semibold text-cyan-300 hover:underline"
            >
              {SUPPORT_ID}
            </a>
          </div>
          <button
            type="button"
            onClick={() => copyText(SUPPORT_ID)}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs text-slate-200 flex items-center gap-1"
          >
            {copiedId === SUPPORT_ID ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-cyan-300" />
            )}
            <span>{copiedId === SUPPORT_ID ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-400 block">Owner</span>
            <a
              href="https://t.me/RS_IKRAM_Y20"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono font-semibold text-white hover:underline"
            >
              {OWNER_ID}
            </a>
          </div>
          <button
            type="button"
            onClick={() => copyText(OWNER_ID)}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs text-slate-200 flex items-center gap-1"
          >
            {copiedId === OWNER_ID ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-300" />
            )}
            <span>{copiedId === OWNER_ID ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Club Link */}
      <div className="mt-3.5 space-y-3">
        <a
          href="https://neoxclub1.com/register?inviteCode=HDZBTXN&from=web"
          target="_blank"
          rel="noreferrer"
          className="ai-panel rounded-xl p-4 flex items-center justify-between hover:border-cyan-400/45 transition-colors"
        >
          <span className="text-xs font-semibold text-white">Open NeoxClub</span>
          <ExternalLink className="w-4 h-4 text-cyan-300" />
        </a>

        <PWAInstallButton variant="full" />
      </div>

      <button
        onClick={onLogout}
        className="mt-4 w-full min-h-[48px] rounded-xl border border-rose-500/30 text-rose-400 font-semibold text-sm bg-rose-500/10 flex items-center justify-center gap-2 hover:bg-rose-500/15 transition-colors"
      >
        <LogOut className="w-4 h-4" /> Logout
      </button>
    </div>
  );
}
