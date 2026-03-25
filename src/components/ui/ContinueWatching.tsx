'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, X, Clock } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { WatchProgress } from '@/types';

export default function ContinueWatching() {
  const [items, setItems] = useState<WatchProgress[]>([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('arvinime_history') || '{}');
    const sorted = Object.values(history as Record<string, WatchProgress>)
      .sort((a, b) => b.lastWatched - a.lastWatched)
      .slice(0, 6);
    setItems(sorted);
  }, []);

  const remove = (animeId: string) => {
    const history = JSON.parse(localStorage.getItem('arvinime_history') || '{}');
    delete history[animeId];
    localStorage.setItem('arvinime_history', JSON.stringify(history));
    setItems(items.filter(i => i.animeId !== animeId));
  };

  if (!items.length) return null;

  return (
    <section>
      <SectionHeader title="Continue Watching" accent="Resume" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {items.map(item => (
          <div key={item.animeId} className="group relative">
            <Link href={`/watch/${item.animeId}/${item.episode}`} className="block">
              <div className="rounded-lg overflow-hidden bg-bg-card border border-border/50">
                <div className="relative aspect-video bg-bg-elevated overflow-hidden">
                  <Image src={item.thumbnail} alt={item.animeTitle} fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play size={24} fill="white" className="text-white" />
                  </div>
                  {/* Progress bar */}
                  {item.timestamp > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div className="h-full bg-accent-red" style={{ width: `${Math.min((item.timestamp / 1400) * 100, 100)}%` }} />
                    </div>
                  )}
                  <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-black/70 rounded px-1.5 py-0.5">
                    <Clock size={9} className="text-accent-red" />
                    <span className="text-white text-xs">Ep {item.episode}</span>
                  </div>
                </div>
                <div className="p-2">
                  <p className="text-white text-xs font-semibold line-clamp-1">{item.animeTitle}</p>
                  <p className="text-text-muted text-xs">{item.episodeTitle}</p>
                </div>
              </div>
            </Link>
            <button
              onClick={() => remove(item.animeId)}
              className="absolute top-1.5 right-1.5 p-1 rounded bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent-red z-10"
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
