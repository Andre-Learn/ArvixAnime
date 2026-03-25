'use client';
import { useEffect } from 'react';

interface WatchTrackerProps {
  animeId: string;
  animeTitle: string;
  episodeNum: number;
  episodeTitle: string;
  thumbnail: string;
  slug: string;
}

export default function WatchTracker({
  animeId, animeTitle, episodeNum, episodeTitle, thumbnail, slug
}: WatchTrackerProps) {
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('arvinime_history') || '{}');
    history[animeId] = {
      animeId,
      animeTitle,
      episode: episodeNum,
      episodeTitle,
      thumbnail,
      slug,
      timestamp: history[animeId]?.timestamp || 0,
      lastWatched: Date.now(),
    };
    localStorage.setItem('arvinime_history', JSON.stringify(history));
  }, [animeId, animeTitle, episodeNum, episodeTitle, thumbnail, slug]);

  return null;
}
