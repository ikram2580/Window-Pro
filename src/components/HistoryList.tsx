import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import { AIHistoryRecord, HistoryRecord, isRecordWin } from '../types';
import WinGoBall from './WinGoBall';

interface HistoryListProps {
  history: HistoryRecord[];
  aiHistory: AIHistoryRecord[];
  totalWins: number;
  totalLosses: number;
  winRate: number;
  netProfit: number;
  numberHits: number;
}

export default function HistoryList({
  history,
  aiHistory,
  totalWins,
  totalLosses,
  winRate,
  netProfit,
  numberHits,
}: HistoryListProps) {
  const [filter, setFilter] = useState<'PREDICTIONS' | 'MARKET'>('PREDICTIONS');
  const [outcomeFilter, setOutcomeFilter] = useState<'ALL' | 'WIN' | 'LOSS' | 'JACKPOT'>('ALL');

  const filteredSignals = aiHistory.filter((row) => {
    if (outcomeFilter === 'ALL') return true;
    if (row.status === 'PENDING') return false;
    if (outcomeFilter === 'JACKPOT') return Boolean(row.isNumberWin);
    const won = isRecordWin(row);
    return outcomeFilter === 'WIN' ? won : !won;
  });

  return (
    <div className="flex-1 min-h-0 flex flex-col p-3.5 pb-4 overflow-hidden">
      {/* Main Tabs */}
      <div className="flex gap-1.5 ai-panel p-1 rounded-2xl mb-3 shrink-0">
        <button
          onClick={() => setFilter('PREDICTIONS')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            filter === 'PREDICTIONS'
              ? 'bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] text-[#05080F]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Signals
        </button>
        <button
          onClick={() => setFilter('MARKET')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            filter === 'MARKET'
              ? 'bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] text-[#05080F]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Market
        </button>
      </div>

      {/* Summary & Filters */}
      {filter === 'PREDICTIONS' && (
        <div className="mb-3 space-y-2 shrink-0">
          <div className="grid grid-cols-4 gap-1.5 ai-panel rounded-xl p-2.5 text-center">
            <div>
              <span className="text-[10px] text-slate-400 block">Win</span>
              <span className="text-xs font-mono font-bold tabular-nums text-emerald-400">
                {totalWins} ({winRate}%)
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Loss</span>
              <span className="text-xs font-mono font-bold tabular-nums text-rose-400">
                {totalLosses}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Jackpot</span>
              <span className="text-xs font-mono font-bold tabular-nums text-[#FFD700]">
                {numberHits}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Profit</span>
              <span
                className={`text-xs font-mono font-bold tabular-nums ${
                  netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {netProfit >= 0 ? `+${netProfit}` : netProfit}
              </span>
            </div>
          </div>

          <div className="flex gap-1.5">
            {(['ALL', 'JACKPOT', 'WIN', 'LOSS'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setOutcomeFilter(tab)}
                className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                  outcomeFilter === tab
                    ? tab === 'JACKPOT'
                      ? 'bg-[#FFD700]/15 border-[#FFD700]/50 text-[#FFD700]'
                      : 'bg-cyan-400/15 border-cyan-400/45 text-cyan-300'
                    : 'bg-[#0B111E] border-white/[0.06] text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'ALL'
                  ? 'All'
                  : tab === 'JACKPOT'
                  ? 'Jackpot'
                  : tab === 'WIN'
                  ? 'Win'
                  : 'Loss'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Rows */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filter === 'PREDICTIONS' ? (
          filteredSignals.length === 0 ? (
            <div className="ai-panel rounded-2xl p-8 text-center text-xs text-slate-400">
              No signals yet
            </div>
          ) : (
            filteredSignals.map((row, idx) => {
              const isWin = isRecordWin(row);
              const isJackpot = Boolean(row.isNumberWin);
              const rowProfit =
                typeof row.profit === 'number'
                  ? row.profit
                  : isJackpot
                  ? 240
                  : isWin
                  ? 96
                  : -100;

              return (
                <div
                  key={`${row.period}-${idx}`}
                  className={`p-3.5 border rounded-2xl flex flex-col gap-2.5 transition-all ${
                    row.status === 'PENDING'
                      ? 'bg-[#0B111E] border-cyan-400/35'
                      : isJackpot
                      ? 'bg-[#FFD700]/[0.07] border-[#FFD700]/45'
                      : isWin
                      ? 'bg-emerald-500/[0.06] border-emerald-500/25'
                      : 'bg-rose-500/[0.06] border-rose-500/25'
                  }`}
                >
                  <div className="flex justify-between items-center border-b border-white/[0.07] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-cyan-300 font-semibold">
                        {row.market || '30S'}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-sm font-mono font-bold tabular-nums text-white">
                        ...{row.period.slice(-6)}
                      </span>
                    </div>

                    {row.status === 'PENDING' ? (
                      <span className="text-xs font-semibold text-cyan-300">Pending</span>
                    ) : isJackpot ? (
                      <span className="inline-flex items-center gap-1 text-xs font-black text-[#FFD700] font-mono tabular-nums">
                        <Trophy className="w-3.5 h-3.5" />
                        JACKPOT (+{rowProfit})
                      </span>
                    ) : isWin ? (
                      <span className="text-xs font-mono font-bold tabular-nums text-emerald-400">
                        WIN (+{rowProfit})
                      </span>
                    ) : (
                      <span className="text-xs font-mono font-bold tabular-nums text-rose-400">
                        LOSS ({rowProfit})
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-300">
                        <span
                          className={`font-bold ${
                            row.prediction.size === 'BIG' ? 'text-rose-400' : 'text-cyan-300'
                          }`}
                        >
                          {row.prediction.size}
                        </span>
                        <span className="text-slate-500 mx-1">·</span>
                        <span
                          className={`font-semibold ${
                            row.prediction.color === 'RED'
                              ? 'text-rose-400'
                              : 'text-emerald-400'
                          }`}
                        >
                          {row.prediction.color}
                        </span>
                      </div>
                      <div className="text-xs text-slate-300">
                        {row.status === 'PENDING' ? (
                          <span className="text-slate-400 font-mono">...</span>
                        ) : (
                          <span className="font-mono font-semibold tabular-nums text-white">
                            {row.actualNumber} · {row.actualSize}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {row.prediction.numbers.slice(0, 2).map((n, nIdx) => (
                        <WinGoBall key={nIdx} num={n} size="sm" />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          )
        ) : history.length === 0 ? (
          <div className="ai-panel rounded-2xl p-8 text-center text-xs text-slate-400">
            Loading...
          </div>
        ) : (
          history.map((row, idx) => (
            <div
              key={`${row.period}-${idx}`}
              className="ai-panel p-3 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <WinGoBall num={row.number} size="md" />
                <div>
                  <span className="text-sm font-mono font-bold tabular-nums text-white block">
                    ...{row.period.slice(-6)}
                  </span>
                  <span className="text-xs text-slate-400">{row.color}</span>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  row.size === 'BIG'
                    ? 'bg-rose-500/15 text-rose-400 border border-rose-500/25'
                    : 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/25'
                }`}
              >
                {row.size}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
