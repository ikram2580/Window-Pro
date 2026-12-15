import React, { useState } from 'react';
import { ExternalLink, RotateCcw, Search } from 'lucide-react';

const CLUB_URL = 'https://neoxclub1.com/register?inviteCode=HDZBTXN&from=web';

export default function GamePlatform() {
  const [browserUrl, setBrowserUrl] = useState(CLUB_URL);
  const [urlInput, setUrlInput] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    let finalUrl = urlInput.trim();
    if (!finalUrl) return;
    if (!finalUrl.startsWith('http')) {
      finalUrl =
        finalUrl.includes('.') && !finalUrl.includes(' ')
          ? 'https://' + finalUrl
          : 'https://www.google.com/search?q=' + encodeURIComponent(finalUrl);
    }
    setBrowserUrl(finalUrl);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col relative bg-[#0B111E]">
      <form
        onSubmit={handleSearch}
        className="flex gap-1.5 p-2.5 bg-[#05080F] border-b border-cyan-500/15 shrink-0"
      >
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Search or enter URL..."
            className="w-full min-h-[40px] bg-[#0B111E] text-white pl-9 pr-3 py-2 rounded-xl text-xs font-mono border border-cyan-500/20 focus:border-cyan-400 outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setBrowserUrl(CLUB_URL);
            setUrlInput('');
          }}
          title="Back to NeoxClub"
          className="bg-[#0B111E] border border-cyan-500/20 text-slate-300 hover:text-cyan-300 px-2.5 py-2 rounded-xl flex items-center justify-center transition-colors shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <a
          href={browserUrl}
          target="_blank"
          rel="noreferrer"
          title="Open in Browser"
          className="bg-[#0B111E] border border-cyan-500/20 text-slate-300 hover:text-cyan-300 px-2.5 py-2 rounded-xl flex items-center justify-center transition-colors shrink-0"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
        <button
          type="submit"
          className="bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] text-[#05080F] px-4 py-2 rounded-xl font-extrabold text-xs tracking-wide hover:brightness-110 transition-all shrink-0"
        >
          GO
        </button>
      </form>
      <iframe
        src={browserUrl}
        className="w-full flex-1 border-none bg-white"
        title="NeoxClub Platform"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
