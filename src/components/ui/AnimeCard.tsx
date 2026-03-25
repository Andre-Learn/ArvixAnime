'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Play, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { Anime } from '@/types';
import { useState, useEffect } from 'react';

interface AnimeCardProps {
  anime: Anime;
  episodeCount?: number;
  latestEpisode?: number;
  showBookmark?: boolean;
}

export default function AnimeCard({ anime, episodeCount, latestEpisode, showBookmark = true }: AnimeCardProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem('arvinime_bookmarks') || '[]');
    setBookmarked(bookmarks.includes(anime.id));
  }, [anime.id]);

  const toggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const bookmarks: string[] = JSON.parse(localStorage.getItem('arvinime_bookmarks') || '[]');
    let updated: string[];
    if (bookmarked) {
      updated = bookmarks.filter((id: string) => id !== anime.id);
    } else {
      updated = [...bookmarks, anime.id];
    }
    localStorage.setItem('arvinime_bookmarks', JSON.stringify(updated));
    setBookmarked(!bookmarked);
  };

  return (
    <Link href={`/anime/${anime.slug}`} className="group block">
      <div className="anime-card relative rounded-lg overflow-hidden bg-bg-card border border-border/50">
        {/* Thumbnail */}
        <div className="relative aspect-[2/3] overflow-hidden bg-bg-elevated">
          {!imgError ? (
            <Image
              src={anime.thumbnail}
              alt={anime.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              onError={() => setImgError(true)}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 200px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-bg-elevated">
              <Play size={32} className="text-text-muted" />
            </div>
          )}

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-accent-red flex items-center justify-center">
              <Play size={20} className="text-white ml-0.5" fill="white" />
            </div>
          </div>

          {/* Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-20 card-gradient" />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <span className={`badge text-white ${anime.type === 'movie' ? 'bg-accent-blue/80' : 'bg-accent-red/80'}`}>
              {anime.type === 'movie' ? 'Movie' : 'TV'}
            </span>
            <span className={`badge text-white ${anime.status === 'ongoing' ? 'bg-green-600/80' : 'bg-gray-600/80'}`}>
              {anime.status === 'ongoing' ? 'Ongoing' : 'Done'}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 rounded px-1.5 py-0.5">
            <Star size={10} className="text-yellow-400" fill="currentColor" />
            <span className="text-white text-xs font-bold">{anime.rating}</span>
          </div>

          {/* Bookmark */}
          {showBookmark && (
            <button
              onClick={toggleBookmark}
              className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white hover:bg-accent-red transition-all opacity-0 group-hover:opacity-100"
            >
              {bookmarked ? <BookmarkCheck size={14} fill="currentColor" /> : <Bookmark size={14} />}
            </button>
          )}

          {/* Latest episode badge */}
          {latestEpisode && (
            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/70 rounded px-2 py-0.5">
              <Clock size={10} className="text-accent-red" />
              <span className="text-white text-xs">Ep {latestEpisode}</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-2">
          <h3 className="text-white text-sm font-semibold line-clamp-2 leading-tight group-hover:text-accent-red transition-colors">
            {anime.title}
          </h3>
          {episodeCount !== undefined && (
            <p className="text-text-muted text-xs mt-1">{episodeCount} episodes</p>
          )}
        </div>
      </div>
    </Link>
  );
}
