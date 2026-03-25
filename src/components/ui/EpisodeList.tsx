'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Play, Clock, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Episode } from '@/types';

interface EpisodeListProps {
  episodes: Episode[];
  animeId: string;
  currentEpisode?: number;
}

export default function EpisodeList({ episodes, animeId, currentEpisode }: EpisodeListProps) {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(true);
  const [page, setPage] = useState(0);
  const PER_PAGE = 50;

  const filtered = search
    ? episodes.filter(e =>
        e.episode.toString().includes(search) ||
        e.title.toLowerCase().includes(search.toLowerCase())
      )
    : episodes;

  const pages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  // Episode range labels
  const ranges = Array.from({ length: Math.ceil(episodes.length / PER_PAGE) }, (_, i) => {
    const start = i * PER_PAGE + 1;
    const end = Math.min((i + 1) * PER_PAGE, episodes.length);
    return `${start}-${end}`;
  });

  return (
    <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-bold text-white text-sm">Episodes</h3>
          <span className="text-xs text-text-muted bg-bg-elevated px-2 py-0.5 rounded-full">
            {episodes.length}
          </span>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-text-secondary hover:text-white transition-colors"
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {expanded && (
        <>
          {/* Search & page nav */}
          {episodes.length > 12 && (
            <div className="p-3 border-b border-border space-y-2">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search episode..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(0); }}
                  className="w-full bg-bg-elevated text-white text-sm pl-8 pr-3 py-2 rounded-lg border border-border focus:border-accent-red/50 transition-colors placeholder-text-muted"
                />
              </div>
              {pages > 1 && (
                <div className="flex gap-1 flex-wrap">
                  {ranges.map((range, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`text-xs px-2 py-1 rounded transition-all ${
                        page === i ? 'bg-accent-red text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Episode grid */}
          <div className="p-3 max-h-96 overflow-y-auto">
            {visible.length === 0 ? (
              <p className="text-text-muted text-sm text-center py-6">No episodes found</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {visible.map(ep => {
                  const isCurrent = ep.episode === currentEpisode;
                  return (
                    <Link
                      key={ep.id}
                      href={`/watch/${animeId}/${ep.episode}`}
                      className={`group relative rounded-lg p-2.5 border transition-all text-left ${
                        isCurrent
                          ? 'bg-accent-red/20 border-accent-red/50 text-white'
                          : 'bg-bg-elevated border-border hover:border-accent-red/50 hover:bg-bg-elevated'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {isCurrent ? (
                          <Play size={12} className="text-accent-red" fill="currentColor" />
                        ) : (
                          <span className="text-text-muted text-xs group-hover:hidden">▶</span>
                        )}
                        <span className={`text-xs font-bold ${isCurrent ? 'text-accent-red' : 'text-white'}`}>
                          Ep {ep.episode}
                        </span>
                      </div>
                      <p className="text-text-secondary text-xs mt-1 line-clamp-2 group-hover:text-white transition-colors">
                        {ep.title}
                      </p>
                      {ep.duration && (
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={9} className="text-text-muted" />
                          <span className="text-text-muted text-xs">{ep.duration}</span>
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
