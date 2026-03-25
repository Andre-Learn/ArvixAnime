'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Trash2, RefreshCw, Loader2, ChevronLeft } from 'lucide-react';
import { Banner, Anime } from '@/types';

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ animeId: '', image: '', title: '', subtitle: '' });
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : '';

  const load = async () => {
    setLoading(true);
    const [b, a] = await Promise.all([fetch('/api/banner'), fetch('/api/anime')]);
    setBanners(await b.json());
    setAnime(await a.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const getAnime = (id: string) => anime.find(a => a.id === id);

  const deleteBanner = async (id: string) => {
    if (!confirm('Delete this banner?')) return;
    await fetch(`/api/banner?id=${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    setBanners(b => b.filter(x => x.id !== id));
  };

  const addBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const a = getAnime(form.animeId);
    const payload = { ...form, link: a ? `/anime/${a.slug}` : '/' };
    const res = await fetch('/api/banner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    const newBanner = await res.json();
    setBanners(b => [...b, newBanner]);
    setForm({ animeId: '', image: '', title: '', subtitle: '' });
    setShowForm(false);
    setSaving(false);
  };

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold text-white">Banners</h2>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-white transition-all">
            <RefreshCw size={14} />
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white text-sm font-bold px-4 py-2 rounded-lg transition-all"
          >
            <Plus size={14} /> Add Banner
          </button>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <form onSubmit={addBanner} className="bg-bg-card border border-border rounded-xl p-5 space-y-4">
          <h3 className="text-white font-bold text-sm">New Banner</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Link to Anime</label>
              <select required value={form.animeId} onChange={e => {
                const a = getAnime(e.target.value);
                setForm(f => ({ ...f, animeId: e.target.value, title: f.title || a?.title || '' }));
              }}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50">
                <option value="">Select anime</option>
                {anime.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Banner Image URL</label>
              <input required type="url" value={form.image} onChange={e => setForm(f => ({...f, image: e.target.value}))}
                placeholder="https://..." className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Title</label>
              <input type="text" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))}
                placeholder="Banner title" className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Subtitle</label>
              <input type="text" value={form.subtitle} onChange={e => setForm(f => ({...f, subtitle: e.target.value}))}
                placeholder="e.g. Season 2 Now Available" className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold px-5 py-2 rounded-lg text-sm transition-all disabled:opacity-60">
              {saving && <Loader2 size={12} className="animate-spin" />}
              Save Banner
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 rounded-lg bg-bg-elevated text-text-secondary hover:text-white text-sm transition-all">Cancel</button>
          </div>
        </form>
      )}

      {/* Banner list */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1,2,3].map(i => <div key={i} className="aspect-video skeleton rounded-xl" />)}
        </div>
      ) : banners.length === 0 ? (
        <div className="text-center py-16 bg-bg-card border border-border rounded-xl">
          <p className="text-text-muted">No banners yet. Add one above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {banners.map(b => {
            const a = getAnime(b.animeId);
            return (
              <div key={b.id} className="group relative rounded-xl overflow-hidden border border-border bg-bg-card">
                <div className="relative aspect-video">
                  <Image src={b.image} alt={b.title || 'Banner'} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    {b.subtitle && <p className="text-accent-red text-xs font-bold">{b.subtitle}</p>}
                    <p className="text-white font-bold">{b.title || a?.title}</p>
                    {a && <p className="text-white/60 text-xs">{b.link}</p>}
                  </div>
                </div>
                <button
                  onClick={() => deleteBanner(b.id)}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 text-white hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
