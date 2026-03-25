'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Download, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Anime } from '@/types';

const GENRES = ['Action','Adventure','Comedy','Drama','Fantasy','Horror','Romance','Sci-Fi','Supernatural','Thriller','Mystery','Slice of Life','Sports','Mecha','Psychological'];

interface AnimeFormProps {
  animeId?: string; // if editing
}

export default function AnimeForm({ animeId }: AnimeFormProps) {
  const router = useRouter();
  const isEdit = !!animeId;
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : '';

  const [form, setForm] = useState<Partial<Anime>>({
    title: '', slug: '', thumbnail: '', banner: '', sinopsis: '',
    status: 'ongoing', type: 'tv', genre: [], rating: 8.0, year: new Date().getFullYear(),
    studio: '', totalEpisodes: 12, featured: false,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [malUrl, setMalUrl] = useState('');
  const [importLoading, setImportLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (isEdit) {
      setFetching(true);
      fetch(`/api/anime?id=${animeId}`)
        .then(r => r.json())
        .then(data => { setForm(data); setFetching(false); });
    }
  }, [animeId, isEdit]);

  const set = (k: keyof Anime, v: any) => setForm(f => ({ ...f, [k]: v }));

  const autoSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const toggleGenre = (g: string) => {
    const current = form.genre || [];
    set('genre', current.includes(g) ? current.filter(x => x !== g) : [...current, g]);
  };

  // MAL/AniList import simulation
  const importFromUrl = async () => {
    if (!malUrl) return;
    setImportLoading(true);
    try {
      // Extract title from URL as fallback auto-fill
      const titleMatch = malUrl.match(/\/([^/]+)$/);
      const rawTitle = titleMatch?.[1]?.replace(/_/g, ' ') || '';
      setForm(f => ({
        ...f,
        title: rawTitle || f.title,
        slug: autoSlug(rawTitle || f.title || ''),
      }));
      setSuccess('Imported title from URL. Fill in remaining details.');
    } catch {
      setError('Failed to import. Fill in manually.');
    } finally {
      setImportLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch('/api/anime', {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to save');
      setSuccess(isEdit ? 'Anime updated!' : 'Anime created!');
      setTimeout(() => router.push('/admin/anime'), 1000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-accent-red" size={32} />
    </div>
  );

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/anime" className="p-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-white transition-all">
          <ChevronLeft size={16} />
        </Link>
        <h2 className="font-display font-bold text-white">{isEdit ? 'Edit Anime' : 'Add New Anime'}</h2>
      </div>

      {/* MAL import */}
      {!isEdit && (
        <div className="bg-bg-card border border-border rounded-xl p-4 mb-6">
          <p className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Auto-Import from MAL/AniList URL</p>
          <div className="flex gap-2">
            <input
              type="url"
              value={malUrl}
              onChange={e => setMalUrl(e.target.value)}
              placeholder="https://myanimelist.net/anime/..."
              className="flex-1 bg-bg-elevated border border-border text-white text-sm px-3 py-2 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
            />
            <button
              type="button"
              onClick={importFromUrl}
              disabled={importLoading}
              className="flex items-center gap-2 bg-accent-blue/80 hover:bg-accent-blue text-white text-sm font-bold px-4 py-2 rounded-lg transition-all disabled:opacity-50"
            >
              {importLoading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              Import
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-bg-card border border-border rounded-xl p-6 space-y-5">
        {/* Title + slug */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Title *</label>
            <input
              required
              type="text"
              value={form.title}
              onChange={e => { set('title', e.target.value); if (!isEdit) set('slug', autoSlug(e.target.value)); }}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
              placeholder="Anime title"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Slug *</label>
            <input
              required
              type="text"
              value={form.slug}
              onChange={e => set('slug', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
              placeholder="auto-generated-slug"
            />
          </div>
        </div>

        {/* Thumbnail + Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Thumbnail URL</label>
            <input
              type="url"
              value={form.thumbnail}
              onChange={e => set('thumbnail', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Banner URL</label>
            <input
              type="url"
              value={form.banner}
              onChange={e => set('banner', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
              placeholder="https://..."
            />
          </div>
        </div>

        {/* Synopsis */}
        <div>
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Synopsis</label>
          <textarea
            value={form.sinopsis}
            onChange={e => set('sinopsis', e.target.value)}
            rows={4}
            className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted resize-none"
            placeholder="Brief description of the anime..."
          />
        </div>

        {/* Status, Type, Rating, Year */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Status</label>
            <select
              value={form.status}
              onChange={e => set('status', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors"
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Type</label>
            <select
              value={form.type}
              onChange={e => set('type', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors"
            >
              <option value="tv">TV Series</option>
              <option value="movie">Movie</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Rating</label>
            <input
              type="number"
              min="0" max="10" step="0.1"
              value={form.rating}
              onChange={e => set('rating', parseFloat(e.target.value))}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Year</label>
            <input
              type="number"
              min="1960" max="2099"
              value={form.year}
              onChange={e => set('year', parseInt(e.target.value))}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors"
            />
          </div>
        </div>

        {/* Studio + Episodes */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Studio</label>
            <input
              type="text"
              value={form.studio}
              onChange={e => set('studio', e.target.value)}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors placeholder-text-muted"
              placeholder="Studio name"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Total Episodes</label>
            <input
              type="number"
              value={form.totalEpisodes}
              onChange={e => set('totalEpisodes', parseInt(e.target.value))}
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 transition-colors"
            />
          </div>
        </div>

        {/* Featured toggle */}
        <div className="flex items-center gap-3">
          <label className="text-sm text-text-secondary">Featured on homepage</label>
          <button
            type="button"
            onClick={() => set('featured', !form.featured)}
            className={`relative w-10 h-5 rounded-full transition-colors ${form.featured ? 'bg-accent-red' : 'bg-bg-elevated border border-border-light'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {/* Genres */}
        <div>
          <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 block">Genres</label>
          <div className="flex flex-wrap gap-2">
            {GENRES.map(g => (
              <button
                key={g}
                type="button"
                onClick={() => toggleGenre(g)}
                className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                  form.genre?.includes(g) ? 'bg-accent-red text-white' : 'bg-bg-elevated text-text-secondary hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-3 py-2 rounded-lg">{error}</div>}
        {success && <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-3 py-2 rounded-lg">{success}</div>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold px-6 py-2.5 rounded-lg transition-all disabled:opacity-60"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {isEdit ? 'Save Changes' : 'Create Anime'}
          </button>
          <Link href="/admin/anime" className="px-6 py-2.5 rounded-lg bg-bg-elevated text-text-secondary hover:text-white transition-all text-sm font-medium">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
