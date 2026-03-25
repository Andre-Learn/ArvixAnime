'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Edit, Trash2, Search, Star, RefreshCw } from 'lucide-react';
import { Anime } from '@/types';

export default function AdminAnimePage() {
  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : '';

  const load = async () => {
    setLoading(true);
    const res = await fetch('/api/anime');
    setAnime(await res.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const deleteAnime = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    await fetch(`/api/anime?id=${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    setAnime(a => a.filter(x => x.id !== id));
    setDeleting(null);
  };

  const filtered = anime.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search anime..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-bg-card border border-border text-white text-sm pl-8 pr-3 py-2 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-white transition-all">
            <RefreshCw size={14} />
          </button>
          <Link
            href="/admin/anime/new"
            className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white text-sm font-bold px-4 py-2 rounded-lg transition-all"
          >
            <Plus size={14} /> Add Anime
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-elevated">
                <th className="text-left px-4 py-3 text-text-muted font-semibold text-xs uppercase tracking-wider">Anime</th>
                <th className="text-left px-4 py-3 text-text-muted font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Genre</th>
                <th className="text-left px-4 py-3 text-text-muted font-semibold text-xs uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-text-muted font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">Rating</th>
                <th className="text-right px-4 py-3 text-text-muted font-semibold text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {loading ? (
                Array.from({length: 5}).map((_,i) => (
                  <tr key={i}>
                    {[1,2,3,4,5].map(j => (
                      <td key={j} className="px-4 py-3"><div className="h-4 skeleton rounded w-full" /></td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-text-muted">
                    No anime found
                  </td>
                </tr>
              ) : (
                filtered.map(a => (
                  <tr key={a.id} className="hover:bg-bg-elevated/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-8 h-11 flex-shrink-0 rounded overflow-hidden bg-bg-elevated">
                          <Image src={a.thumbnail} alt={a.title} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="text-white font-medium line-clamp-1">{a.title}</p>
                          <p className="text-text-muted text-xs">{a.type.toUpperCase()} · {a.year || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {a.genre.slice(0,2).map(g => (
                          <span key={g} className="text-xs bg-bg-elevated text-text-secondary px-1.5 py-0.5 rounded">{g}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`badge text-white ${a.status === 'ongoing' ? 'bg-green-600/30 text-green-400' : 'bg-gray-600/30 text-gray-400'}`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-400" fill="currentColor" />
                        <span className="text-white">{a.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/anime/${a.id}/edit`}
                          className="p-1.5 rounded text-text-secondary hover:text-accent-blue hover:bg-accent-blue/10 transition-all"
                        >
                          <Edit size={14} />
                        </Link>
                        <button
                          onClick={() => deleteAnime(a.id, a.title)}
                          disabled={deleting === a.id}
                          className="p-1.5 rounded text-text-secondary hover:text-red-400 hover:bg-red-400/10 transition-all disabled:opacity-50"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-text-muted text-xs">{filtered.length} of {anime.length} anime</p>
    </div>
  );
}
