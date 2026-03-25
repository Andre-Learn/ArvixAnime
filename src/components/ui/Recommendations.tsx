import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Anime } from '@/types';

interface RecommendationsProps {
  anime: Anime;
  allAnime: Anime[];
}

export default function Recommendations({ anime, allAnime }: RecommendationsProps) {
  // Score by genre overlap
  const scored = allAnime
    .filter(a => a.id !== anime.id)
    .map(a => {
      const overlap = a.genre.filter(g => anime.genre.includes(g)).length;
      const sameType = a.type === anime.type ? 1 : 0;
      return { anime: a, score: overlap * 2 + sameType };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  if (!scored.length) return null;

  return (
    <div className="space-y-3">
      {scored.map(({ anime: a }) => (
        <Link key={a.id} href={`/anime/${a.slug}`} className="flex gap-3 group hover:bg-bg-elevated rounded-lg p-2 transition-all -mx-2">
          <div className="relative w-14 h-20 flex-shrink-0 rounded overflow-hidden bg-bg-elevated">
            <Image src={a.thumbnail} alt={a.title} fill className="object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white text-sm font-semibold line-clamp-2 group-hover:text-accent-red transition-colors">
              {a.title}
            </h4>
            <div className="flex items-center gap-1 mt-1">
              <Star size={10} className="text-yellow-400" fill="currentColor" />
              <span className="text-text-secondary text-xs">{a.rating}</span>
            </div>
            <div className="flex gap-1 mt-1 flex-wrap">
              {a.genre.slice(0, 2).map(g => (
                <span key={g} className="text-xs text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
