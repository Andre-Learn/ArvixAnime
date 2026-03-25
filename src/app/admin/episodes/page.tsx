'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Search, RefreshCw, ChevronLeft } from 'lucide-react';
import { Episode, Anime } from '@/types';

export default function AdminEpisodesPage() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterAnime, setFilterAnime] = useState('');

  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : '';

  const load = async () => {
    setLoading(true);
    const [epsRes, animeRes] = await Promise.all([fetch('/api/episode'), fetch('/api/anime')]);
    setEpisodes(await epsRes.json());
    setAnime(await animeRes.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteEp = async (id: string) => {
    if (!confirm('Delete this episode?')) return;
    await fetch(`/api/episode?id=${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    setEpisodes(e => e.filter(x => x.id !== id));
  };

  const getAnimeTitle = (id: string) => anime.find(a => a.id === id)?.title || id;

  const filtered = episodes
    .filter(e => !filterAnime || e.animeId === filterAnime)
    .filter(e => !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.episode.toString().includes(search));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2 flex-1">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search episodes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full sm:w-48 bg-bg-card border border-border text-white text-sm pl-8 pr-3 py-2 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
            />
          </div>
          <select
            value={filterAnime}
            onChange={e => setFilterAnime(e.target.value)}
            className="bg-bg-card border border-border text-white text-sm px-3 py-2 rounded-lg focus:border-accent-red/50 transition-colors"
          >
            <option value="">All Anime</option>
            {anime.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-white transition-all">
            <RefreshCw size={14} />
          </button>
          <Link
            href="/admin/episodes/new"
            className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white text-sm font-bold px-4 py-2 rounded-lg transition-all"
          >
            <Plus size={14} /> Add Episode
          </Link>
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-elevated">
                <th className="text-left px-4 py-3 text-text-muted text-xs uppercase tracking-wider font-semibold">Episode</th>
                <th className="text-left px-4 py-3 text-text-muted text-xs uppercase tracking-wider font-semibold hidden sm:table-cell">Anime</th>
                <th className="text-left px-4 py-3 text-text-muted text-xs uppercase tracking-wider font-semibold">Servers</th>
                <th className="text-right px-4 py-3 text-text-muted text-xs uppercase tracking-wider font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {loading ? (
                Array.from({length:5}).map((_,i) => (
                  <tr key={i}>
                    {[1,2,3,4].map(j => <td key={j} className="px-4 py-3"><div className="h-4 skeleton rounded" /></td>)}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={4} className="text-center py-12 text-text-muted">No episodes found</td></tr>
              ) : (
                filtered.map(ep => {
                  const servers = Object.values(ep.video).flatMap(v => Object.values(v as object).filter(Boolean));
                  return (
                    <tr key={ep.id} className="hover:bg-bg-elevated/50 transition-colors">
                      <td className="px-4 py-3">
                        <p className="text-white font-medium">Ep {ep.episode}: {ep.title}</p>
                        <p className="text-text-muted text-xs">{ep.airDate || 'No date'}</p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className="text-text-secondary text-xs">{getAnimeTitle(ep.animeId)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {(['360p','720p','1080p'] as const).map(r => (
                            ep.video[r] && (
                              <span key={r} className="text-xs bg-bg-elevated text-text-secondary px-1.5 py-0.5 rounded">{r}</span>
                            )
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/admin/episodes/${ep.id}/edit`} className="p-1.5 rounded text-text-secondary hover:text-accent-blue hover:bg-accent-blue/10 transition-all">
                            <Edit size={14} />
                          </Link>
                          <button onClick={() => deleteEp(ep.id)} className="p-1.5 rounded text-text-secondary hover:text-red-400 hover:bg-red-400/10 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-text-muted text-xs">{filtered.length} episodes</p>
    </div>
  );
}
