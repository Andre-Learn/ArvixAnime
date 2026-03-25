'use client';
import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  animeId: string;
  avgRating: number;
}

export default function UserRating({ animeId, avgRating }: RatingProps) {
  const [userRating, setUserRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const ratings = JSON.parse(localStorage.getItem('arvinime_ratings') || '{}');
    if (ratings[animeId]) setUserRating(ratings[animeId]);
  }, [animeId]);

  const saveRating = (rating: number) => {
    const ratings = JSON.parse(localStorage.getItem('arvinime_ratings') || '{}');
    ratings[animeId] = rating;
    localStorage.setItem('arvinime_ratings', JSON.stringify(ratings));
    setUserRating(rating);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        <Star size={14} className="text-yellow-400" fill="currentColor" />
        <span className="text-white font-bold text-sm">{avgRating}</span>
        <span className="text-text-muted text-xs">/10</span>
      </div>

      <div className="flex items-center gap-1">
        <span className="text-text-muted text-xs mr-1">Rate:</span>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
          <button
            key={n}
            onClick={() => saveRating(n)}
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(0)}
            className="transition-transform hover:scale-125"
          >
            <Star
              size={14}
              className={`transition-colors ${
                n <= (hovered || userRating)
                  ? 'text-yellow-400'
                  : 'text-text-muted'
              }`}
              fill={n <= (hovered || userRating) ? 'currentColor' : 'none'}
            />
          </button>
        ))}
        {saved && <span className="text-green-400 text-xs ml-1 animate-pulse">Saved!</span>}
      </div>
    </div>
  );
}
