import React from 'react';
import { CheckCircle2, Cpu, Server, Wifi } from 'lucide-react';

export default function Servers({
  activeServer,
  setActiveServer,
}: {
  activeServer: string;
  setActiveServer: (s: string) => void;
}) {
  const servers = [
    {
      id: 'premium',
      name: 'AI Core Server',
      ms: 14,
      isVip: true,
      isSelected: activeServer === 'premium',
    },
    {
      id: 'vip',
      name: 'NeoxClub Node',
      ms: 22,
      isVip: false,
      isSelected: activeServer === 'vip',
    },
    {
      id: 'online',
      name: 'Standard Node',
      ms: 45,
      isVip: false,
      isSelected: activeServer === 'online',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-3.5 pb-4">
      <div className="space-y-2.5 mt-1">
        {servers.map((s) => (
          <div
            key={s.id}
            onClick={() => setActiveServer(s.id)}
            className={`cursor-pointer rounded-2xl border p-4 transition-all ${
              s.isSelected
                ? 'ai-frame border-cyan-400/60'
                : 'ai-panel hover:border-cyan-400/30'
            }`}
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    s.isSelected
                      ? 'bg-cyan-400/15 text-cyan-300'
                      : 'bg-white/[0.05] text-slate-400'
                  }`}
                >
                  {s.isVip ? <Cpu className="w-5 h-5" /> : <Server className="w-5 h-5" />}
                </div>
                <div>
                  <span
                    className={`font-bold text-sm block ${
                      s.isSelected ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    {s.name}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-mono tabular-nums text-emerald-400 font-semibold mt-0.5">
                    <Wifi className="w-3 h-3" /> {s.ms}ms
                  </span>
                </div>
              </div>

              {s.isSelected ? (
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Active
                </span>
              ) : s.isVip ? (
                <span className="text-xs font-bold text-cyan-300">AI</span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
