'use client';
import { useState, useEffect } from 'react';
import { BookmarkPlus, Check, ChevronDown } from 'lucide-react';

type WatchStatus = 'watching' | 'completed' | 'plan_to_watch' | 'dropped' | null;

const STATUS_OPTIONS: { value: WatchStatus; label: string; color: string }[] = [
  { value: 'watching', label: 'Watching', color: 'text-blue-400' },
  { value: 'completed', label: 'Completed', color: 'text-green-400' },
  { value: 'plan_to_watch', label: 'Plan to Watch', color: 'text-yellow-400' },
  { value: 'dropped', label: 'Dropped', color: 'text-red-400' },
];

interface WatchlistButtonProps {
  animeId: string;
  animeTitle: string;
}

export default function WatchlistButton({ animeId, animeTitle }: WatchlistButtonProps) {
  const [status, setStatus] = useState<WatchStatus>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('arvinime_watchlist') || '{}');
    setStatus(list[animeId]?.status || null);
  }, [animeId]);

  const setWatchStatus = (s: WatchStatus) => {
    const list = JSON.parse(localStorage.getItem('arvinime_watchlist') || '{}');
    if (s === null) {
      delete list[animeId];
    } else {
      list[animeId] = { animeId, animeTitle, status: s, addedAt: Date.now() };
    }
    localStorage.setItem('arvinime_watchlist', JSON.stringify(list));
    setStatus(s);
    setOpen(false);
  };

  const current = STATUS_OPTIONS.find(o => o.value === status);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold text-sm transition-all border ${
          status
            ? 'bg-bg-elevated border-border-light text-white hover:bg-border-light'
            : 'bg-accent-red border-accent-red text-white hover:bg-accent-redDark'
        }`}
      >
        {status ? (
          <>
            <Check size={14} />
            <span className={current?.color}>{current?.label}</span>
          </>
        ) : (
          <>
            <BookmarkPlus size={14} />
            Add to List
          </>
        )}
        <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-44 bg-bg-elevated border border-border-light rounded-xl shadow-2xl z-50 overflow-hidden">
            {STATUS_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setWatchStatus(opt.value)}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-bg-card transition-colors flex items-center justify-between ${
                  status === opt.value ? opt.color : 'text-text-secondary hover:text-white'
                }`}
              >
                {opt.label}
                {status === opt.value && <Check size={12} />}
              </button>
            ))}
            {status && (
              <>
                <div className="h-px bg-border mx-2" />
                <button
                  onClick={() => setWatchStatus(null)}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-bg-card transition-colors"
                >
                  Remove
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
