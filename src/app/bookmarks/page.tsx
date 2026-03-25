'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import AnimeCard from '@/components/ui/AnimeCard';
import { Anime } from '@/types';
import { Bookmark } from 'lucide-react';

export default function BookmarksPage() {
  const [bookmarkedAnime, setBookmarkedAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids: string[] = JSON.parse(localStorage.getItem('arvinime_bookmarks') || '[]');
    if (ids.length === 0) { setLoading(false); return; }

    fetch('/api/anime')
      .then(r => r.json())
      .then((all: Anime[]) => {
        setBookmarkedAnime(all.filter(a => ids.includes(a.id)));
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-8">
            <Bookmark className="text-accent-red" size={24} />
            <h1 className="font-display text-2xl font-bold text-white">Bookmarks</h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {Array.from({length: 6}).map((_,i) => (
                <div key={i} className="aspect-[2/3] skeleton rounded-lg" />
              ))}
            </div>
          ) : bookmarkedAnime.length === 0 ? (
            <div className="text-center py-20">
              <Bookmark size={48} className="text-text-muted mx-auto mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">No bookmarks yet</h3>
              <p className="text-text-muted text-sm">Click the bookmark icon on any anime to save it here</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
              {bookmarkedAnime.map(anime => <AnimeCard key={anime.id} anime={anime} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
