'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

const GENRES = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi', 'Supernatural', 'Thriller', 'Mystery', 'Slice of Life', 'Sports', 'Mecha'];
const STATUSES = [{ value: '', label: 'All' }, { value: 'ongoing', label: 'Ongoing' }, { value: 'completed', label: 'Completed' }];
const TYPES = [{ value: '', label: 'All Types' }, { value: 'tv', label: 'TV Series' }, { value: 'movie', label: 'Movies' }];

export default function SearchFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [showFilters, setShowFilters] = useState(false);

  const genre = params.get('genre') || '';
  const status = params.get('status') || '';
  const type = params.get('type') || '';

  const updateParam = (key: string, value: string) => {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value); else p.delete(key);
    router.push(`/search?${p.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam('q', query);
  };

  const clearAll = () => {
    setQuery('');
    router.push('/search');
  };

  const hasFilters = genre || status || type || params.get('q');

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search anime..."
          className="w-full bg-bg-card border border-border text-white pl-11 pr-24 py-3 rounded-xl focus:border-accent-red/60 transition-colors placeholder-text-muted text-sm"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showFilters ? 'bg-accent-red text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'}`}
          >
            <Filter size={12} />
            Filters
          </button>
        </div>
      </form>

      {/* Active filters strip */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-text-muted text-xs">Active:</span>
          {params.get('q') && (
            <span className="flex items-center gap-1 text-xs bg-accent-red/20 text-accent-red border border-accent-red/30 px-2 py-0.5 rounded-full">
              "{params.get('q')}"
              <button onClick={() => updateParam('q', '')}><X size={10} /></button>
            </span>
          )}
          {genre && (
            <span className="flex items-center gap-1 text-xs bg-accent-blue/20 text-accent-blue border border-accent-blue/30 px-2 py-0.5 rounded-full">
              {genre}
              <button onClick={() => updateParam('genre', '')}><X size={10} /></button>
            </span>
          )}
          {status && (
            <span className="flex items-center gap-1 text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full">
              {status}
              <button onClick={() => updateParam('status', '')}><X size={10} /></button>
            </span>
          )}
          {type && (
            <span className="flex items-center gap-1 text-xs bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full">
              {type}
              <button onClick={() => updateParam('type', '')}><X size={10} /></button>
            </span>
          )}
          <button onClick={clearAll} className="text-xs text-text-muted hover:text-white ml-auto transition-colors">
            Clear all
          </button>
        </div>
      )}

      {/* Expandable filters */}
      {showFilters && (
        <div className="bg-bg-card border border-border rounded-xl p-4 space-y-4">
          {/* Status */}
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 block">Status</label>
            <div className="flex gap-2">
              {STATUSES.map(s => (
                <button
                  key={s.value}
                  onClick={() => updateParam('status', s.value)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    status === s.value ? 'bg-accent-red text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 block">Type</label>
            <div className="flex gap-2">
              {TYPES.map(t => (
                <button
                  key={t.value}
                  onClick={() => updateParam('type', t.value)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    type === t.value ? 'bg-accent-blue/80 text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Genres */}
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 block">Genre</label>
            <div className="flex flex-wrap gap-2">
              {GENRES.map(g => (
                <button
                  key={g}
                  onClick={() => updateParam('genre', genre === g ? '' : g)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                    genre === g ? 'bg-accent-red text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
