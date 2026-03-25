'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import { WatchProgress } from '@/types';
import { Clock, Play, Trash2, X } from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory] = useState<WatchProgress[]>([]);

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem('arvinime_history') || '{}');
    const sorted = Object.values(h as Record<string, WatchProgress>)
      .sort((a, b) => b.lastWatched - a.lastWatched);
    setHistory(sorted);
  }, []);

  const remove = (animeId: string) => {
    const h = JSON.parse(localStorage.getItem('arvinime_history') || '{}');
    delete h[animeId];
    localStorage.setItem('arvinime_history', JSON.stringify(h));
    setHistory(history.filter(i => i.animeId !== animeId));
  };

  const clearAll = () => {
    localStorage.removeItem('arvinime_history');
    setHistory([]);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Clock className="text-accent-red" size={24} />
              <h1 className="font-display text-2xl font-bold text-white">Watch History</h1>
            </div>
            {history.length > 0 && (
              <button onClick={clearAll} className="flex items-center gap-2 text-sm text-text-secondary hover:text-red-400 transition-colors">
                <Trash2 size={14} />
                Clear All
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="text-center py-20">
              <Clock size={48} className="text-text-muted mx-auto mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">No watch history</h3>
              <p className="text-text-muted text-sm">Anime you watch will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map(item => (
                <div key={item.animeId} className="group flex items-center gap-4 bg-bg-card border border-border hover:border-border-light rounded-xl p-3 transition-all">
                  <Link href={`/watch/${item.animeId}/${item.episode}`} className="relative w-28 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-bg-elevated">
                    <Image src={item.thumbnail} alt={item.animeTitle} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play size={20} fill="white" className="text-white" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full bg-accent-red" style={{ width: `${Math.min((item.timestamp / 1400) * 100, 100)}%` }} />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/anime/${item.slug}`} className="text-white font-semibold text-sm hover:text-accent-red transition-colors line-clamp-1">
                      {item.animeTitle}
                    </Link>
                    <p className="text-text-muted text-xs mt-0.5">Episode {item.episode} · {item.episodeTitle}</p>
                    <p className="text-text-muted text-xs mt-1">
                      {new Date(item.lastWatched).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <button onClick={() => remove(item.animeId)} className="p-2 text-text-muted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
