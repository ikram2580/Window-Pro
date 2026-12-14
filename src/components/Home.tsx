import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Copy,
  Cpu,
  Crosshair,
  Flame,
  Radar,
  ShieldAlert,
  Trophy,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AIHistoryRecord, HistoryRecord, Prediction } from '../types';
import WinGoBall from './WinGoBall';
import AI_BG from '../assets/images/ai_signal_core_bg_1797262513433.jpg';
import AI_EMBLEM from '../assets/images/ai_signal_emblem_1797262514748.jpg';

interface HomeProps {
  timeLeft: number;
  currentPeriod: string;
  isScanning: boolean;
  currentPrediction: Prediction | null;
  totalWins: number;
  totalLosses: number;
  winRate: number;
  estimatedProfit: number;
  numberHits: number;
  activeServer: string;
  consecutiveLosses: number;
  lastDraw: HistoryRecord | null;
  lastSettledSignal: AIHistoryRecord | null;
  recentDraws: HistoryRecord[];
  handleCopy: () => void;
  copied: boolean;
}

export default function Home(p: HomeProps) {
  const [bgErr, setBgErr] = useState(false);
  const [emblemErr, setEmblemErr] = useState(false);

  const colorLabel = p.currentPrediction?.color ?? 'GREEN';
  const colorTextClass =
    colorLabel === 'RED'
      ? 'text-rose-400'
      : colorLabel === 'GREEN'
      ? 'text-emerald-400'
      : 'text-violet-400';

  const colorDotClass =
    colorLabel === 'RED'
      ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.85)]'
      : colorLabel === 'GREEN'
      ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.85)]'
      : 'bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.85)]';

  const cycleTotal = 30;
  const progress = Math.max(0, Math.min(1, p.timeLeft / cycleTotal));
  const ringR = 24;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - progress);
  const isUrgent = p.timeLeft <= 5;
  const mult = p.currentPrediction?.multiplier ?? 1;

  return (
    <div className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-3 pb-4">
      {/* Strictly 30S Live Market Bar */}
      <div className="ai-panel rounded-2xl px-3.5 py-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-xs font-extrabold tracking-wide text-white font-display">
            WinGo 30S
          </span>
          <span className="text-[11px] text-cyan-300 font-semibold">Live 30s Market</span>
        </div>

        {mult > 1 ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/45 text-[11px] font-extrabold text-[#FFD700] font-mono tabular-nums">
            <ShieldAlert className="w-3 h-3" />
            {mult}x Recovery
          </span>
        ) : (
          <span className="px-2.5 py-0.5 rounded-lg bg-cyan-400/15 border border-cyan-400/35 text-[11px] font-bold text-cyan-300 font-mono tabular-nums">
            1x Safe
          </span>
        )}
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-5 gap-1.5 shrink-0">
        <div className="ai-panel rounded-xl py-2 px-1 text-center">
          <span className="text-[10px] text-slate-400 block">Win</span>
          <span className="text-xs font-mono font-bold tabular-nums text-emerald-400">
            {p.totalWins}
          </span>
        </div>
        <div className="ai-panel rounded-xl py-2 px-1 text-center">
          <span className="text-[10px] text-slate-400 block">Loss</span>
          <span className="text-xs font-mono font-bold tabular-nums text-rose-400">
            {p.totalLosses}
          </span>
        </div>
        <div className="ai-panel rounded-xl py-2 px-1 text-center">
          <span className="text-[10px] text-slate-400 block">Rate</span>
          <span className="text-xs font-mono font-bold tabular-nums text-cyan-300">
            {p.winRate}%
          </span>
        </div>
        <div className="ai-panel rounded-xl py-2 px-1 text-center">
          <span className="text-[10px] text-slate-400 block">Jackpot</span>
          <span className="text-xs font-mono font-bold tabular-nums text-[#FFD700]">
            {p.numberHits}
          </span>
        </div>
        <div className="ai-panel rounded-xl py-2 px-1 text-center">
          <span className="text-[10px] text-slate-400 block">Profit</span>
          <span
            className={`text-xs font-mono font-bold tabular-nums ${
              p.estimatedProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {p.estimatedProfit >= 0 ? `+${p.estimatedProfit}` : p.estimatedProfit}
          </span>
        </div>
      </div>

      {/* COMPACT LAST MARKET RESULT BANNER */}
      {p.lastDraw && (
        <div className="ai-panel rounded-xl px-3 py-2 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <WinGoBall num={p.lastDraw.number} size="sm" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-cyan-300 font-mono tabular-nums">
                  ...{p.lastDraw.period.slice(-4)}
                </span>
                <span className="text-slate-600">·</span>
                <span
                  className={`font-bold ${
                    p.lastDraw.size === 'BIG' ? 'text-rose-400' : 'text-sky-400'
                  }`}
                >
                  {p.lastDraw.size}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-300 font-medium">{p.lastDraw.color}</span>
              </div>
              {p.lastSettledSignal && (
                <div className="text-[10px] text-slate-400 truncate">
                  Signal: {p.lastSettledSignal.prediction.size} (
                  {p.lastSettledSignal.prediction.numbers.join(', ')})
                </div>
              )}
            </div>
          </div>

          {p.lastSettledSignal ? (
            p.lastSettledSignal.isNumberWin ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFD700]/15 border border-[#FFD700]/50 text-[10px] font-black text-[#FFD700] shrink-0">
                <Trophy className="w-3 h-3" />
                JACKPOT
              </span>
            ) : p.lastSettledSignal.isWin ? (
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-[10px] font-bold text-emerald-400 shrink-0">
                WIN
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/40 text-[10px] font-bold text-rose-400 shrink-0">
                LOSS
              </span>
            )
          ) : (
            <span className="text-[10px] font-semibold text-cyan-400 shrink-0">Live</span>
          )}
        </div>
      )}

      {/* HIGH-GRAPHICS ANIMATED AI SIGNAL FRAME */}
      <div className="ai-frame rounded-3xl overflow-hidden flex flex-col justify-between shrink-0">
        {/* Cyber Neural AI Graphics Backdrop */}
        {!bgErr && (
          <img
            src={AI_BG}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgErr(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05080F]/70 via-[#090F1E]/80 to-[#05080F]/95 pointer-events-none" />

        {/* Animated Holographic Radar Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-25">
          <div className="w-64 h-64 rounded-full border border-dashed border-cyan-400/50 animate-[spin_22s_linear_infinite]" />
          <div className="absolute w-48 h-48 rounded-full border border-cyan-300/35 animate-[spin_14s_linear_infinite_reverse]" />
        </div>

        {/* Scanning Beam */}
        {p.isScanning && (
          <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_16px_#00F0FF] animate-scan" />
          </div>
        )}

        {/* Frame Top Bar: AI Emblem + Period + Radial Timer */}
        <div className="relative z-10 px-4 py-3 border-b border-cyan-500/20 bg-black/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-cyan-400/45 bg-[#05080F] flex items-center justify-center">
              {!emblemErr ? (
                <img
                  src={AI_EMBLEM}
                  alt="AI Core"
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Cpu className="w-4 h-4 text-cyan-400" />
              )}
            </div>
            <div>
              <span className="text-[10px] text-cyan-300 font-semibold block">
                WinGo 30S
              </span>
              <span className="font-mono text-sm font-bold tabular-nums text-white">
                ...{p.currentPeriod.slice(-6)}
              </span>
            </div>
          </div>

          {/* Animated AI Waveform Bars + SVG Countdown Ring */}
          <div className="flex items-center gap-3">
            <div className="flex items-end gap-0.5 h-5" aria-hidden="true">
              {[0, 0.15, 0.3, 0.45, 0.2].map((delay, idx) => (
                <span
                  key={idx}
                  style={{ animationDelay: `${delay}s` }}
                  className="w-1 h-4 rounded-full bg-cyan-400/80 ai-bar"
                />
              ))}
            </div>

            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 60 60" aria-hidden="true">
                <circle
                  cx="30"
                  cy="30"
                  r={ringR}
                  fill="none"
                  stroke="rgba(0,240,255,0.12)"
                  strokeWidth="4"
                />
                <circle
                  cx="30"
                  cy="30"
                  r={ringR}
                  fill="none"
                  stroke={isUrgent ? '#F43F5E' : '#00F0FF'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={ringC}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <span
                className={`absolute font-mono text-xs font-extrabold tabular-nums ${
                  isUrgent ? 'text-rose-400' : 'text-cyan-300'
                }`}
              >
                {p.timeLeft.toString().padStart(2, '0')}s
              </span>
            </div>
          </div>
        </div>

        {/* Center Hero Signal */}
        <div className="relative z-10 px-5 py-5 flex flex-col items-center justify-center">
          {p.isScanning || !p.currentPrediction ? (
            <div className="flex flex-col items-center gap-3 py-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 border border-cyan-400/45 flex items-center justify-center text-cyan-300 shadow-[0_0_28px_rgba(0,240,255,0.28)]">
                <Radar className="w-8 h-8 animate-spin" />
              </div>
              <span className="text-sm font-bold text-cyan-300 font-mono">
                AI SCANNING...
              </span>
            </div>
          ) : (
            <motion.div
              key={`${p.currentPeriod}-${p.currentPrediction.size}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col items-center gap-4"
            >
              {/* Signal Mode */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-xs font-bold text-cyan-300">
                {p.currentPrediction.isSureShot ? (
                  <Flame className="w-3.5 h-3.5 text-[#FFD700]" />
                ) : (
                  <Crosshair className="w-3.5 h-3.5 text-cyan-300" />
                )}
                <span>
                  {p.consecutiveLosses > 0
                    ? `AI Recovery · ${mult}x`
                    : p.currentPrediction.isSureShot
                    ? 'AI Sure Shot'
                    : 'AI Signal'}
                </span>
              </div>

              {/* Upgraded Direction Display Typography */}
              <div className="w-full flex flex-col items-center">
                <div className="flex items-center gap-2.5 mb-2 w-full justify-center">
                  <span className="h-px flex-1 max-w-[48px] bg-gradient-to-r from-transparent to-cyan-400/45" />
                  <span className="text-[10px] font-display font-bold tracking-[0.28em] uppercase text-cyan-300/90">
                    Signal Direction
                  </span>
                  <span className="h-px flex-1 max-w-[48px] bg-gradient-to-l from-transparent to-cyan-400/45" />
                </div>

                <div
                  className={`relative px-6 py-3.5 rounded-2xl border flex items-center justify-center gap-4 w-full ${
                    p.currentPrediction.size === 'BIG'
                      ? 'bg-gradient-to-br from-rose-500/15 via-[#0B111E]/90 to-amber-500/10 border-rose-400/45 shadow-[0_0_30px_rgba(244,63,94,0.18)]'
                      : 'bg-gradient-to-br from-cyan-400/15 via-[#0B111E]/90 to-blue-600/15 border-cyan-400/45 shadow-[0_0_30px_rgba(0,240,255,0.18)]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center shadow-inner shrink-0 ${
                      p.currentPrediction.size === 'BIG'
                        ? 'bg-gradient-to-br from-rose-500/30 to-rose-950/50 border-rose-400/60 text-rose-300'
                        : 'bg-gradient-to-br from-cyan-400/30 to-blue-950/50 border-cyan-400/60 text-cyan-200'
                    }`}
                  >
                    {p.currentPrediction.size === 'BIG' ? (
                      <ArrowUp className="w-7 h-7 stroke-[2.6]" />
                    ) : (
                      <ArrowDown className="w-7 h-7 stroke-[2.6]" />
                    )}
                  </div>

                  <div className="flex flex-col items-start">
                    <h2
                      className={`font-display text-5xl font-black tracking-[0.08em] uppercase leading-none bg-clip-text text-transparent ${
                        p.currentPrediction.size === 'BIG'
                          ? 'bg-gradient-to-b from-rose-100 via-rose-400 to-rose-600 drop-shadow-[0_4px_20px_rgba(244,63,94,0.45)]'
                          : 'bg-gradient-to-b from-cyan-50 via-cyan-300 to-blue-500 drop-shadow-[0_4px_20px_rgba(0,240,255,0.45)]'
                      }`}
                    >
                      {p.currentPrediction.size}
                    </h2>
                    <span className="text-[11px] font-mono font-semibold text-slate-300/85 tracking-wider mt-1">
                      {p.currentPrediction.size === 'BIG' ? 'RANGE 5 – 9' : 'RANGE 0 – 4'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Color & Accuracy Readout */}
              <div className="w-full grid grid-cols-2 divide-x divide-cyan-500/15 rounded-2xl bg-black/50 border border-cyan-500/20 py-3">
                <div className="flex flex-col items-center justify-center">
                  <span className="text-[10px] text-slate-400">Color</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${colorDotClass}`} />
                    <span className={`text-lg font-extrabold ${colorTextClass}`}>
                      {colorLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <span className="text-[10px] text-slate-400">Accuracy</span>
                  <span className="text-lg font-mono font-extrabold tabular-nums text-emerald-400 mt-0.5">
                    {p.currentPrediction.confidence.toFixed(0)}%
                  </span>
                </div>
              </div>

              {/* Strictly 2 Most Accurate Colored Numbers */}
              <div className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-black/45 border border-cyan-500/25">
                <span className="text-xs font-bold text-cyan-300">Best 2 Numbers</span>
                <div className="flex items-center gap-3">
                  {p.currentPrediction.numbers.slice(0, 2).map((n, i) => (
                    <div
                      key={i}
                      className={
                        i === 0
                          ? 'rounded-full ring-2 ring-[#00F0FF]/80 ring-offset-2 ring-offset-[#05080F]'
                          : ''
                      }
                    >
                      <WinGoBall num={n} size="lg" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Copy Button */}
        <div className="relative z-10 p-3.5 pt-0">
          <button
            onClick={p.handleCopy}
            disabled={p.isScanning || !p.currentPrediction}
            className={`w-full min-h-[48px] rounded-xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 ${
              p.isScanning || !p.currentPrediction
                ? 'bg-white/[0.05] text-slate-500 cursor-not-allowed'
                : p.copied
                ? 'bg-emerald-500 text-[#05080F]'
                : 'bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] text-[#05080F] shadow-[0_0_22px_rgba(0,240,255,0.28)] hover:brightness-110 active:scale-[0.99]'
            }`}
          >
            {p.copied ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Signal</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Recent Colored Balls Strip */}
      {p.recentDraws.length > 0 && (
        <div className="ai-panel rounded-2xl p-3 shrink-0">
          <div className="flex items-center justify-between gap-1.5 overflow-x-auto">
            {p.recentDraws.slice(0, 8).map((item, idx) => (
              <div key={`${item.period}-${idx}`} className="flex flex-col items-center gap-1">
                <WinGoBall num={item.number} size="sm" />
                <span
                  className={`text-[10px] font-bold ${
                    item.size === 'BIG' ? 'text-rose-400' : 'text-cyan-300'
                  }`}
                >
                  {item.size === 'BIG' ? 'B' : 'S'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
