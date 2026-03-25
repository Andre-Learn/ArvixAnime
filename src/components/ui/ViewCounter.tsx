'use client';
import { useEffect } from 'react';

export default function ViewCounter({ animeId }: { animeId: string }) {
  useEffect(() => {
    const views: Record<string, number> = JSON.parse(localStorage.getItem('arvinime_views') || '{}');
    views[animeId] = (views[animeId] || 0) + 1;
    localStorage.setItem('arvinime_views', JSON.stringify(views));
  }, [animeId]);
  return null;
}
