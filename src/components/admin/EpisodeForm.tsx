'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Plus, Minus, Loader2, List } from 'lucide-react';
import Link from 'next/link';
import { Anime, Episode } from '@/types';

interface EpisodeFormProps { episodeId?: string; }

const emptyVideo = () => ({
  '360p': { server1: '', server2: '' },
  '720p': { server1: '', server2: '' },
  '1080p': { server1: '', server2: '' },
});

export default function EpisodeForm({ episodeId }: EpisodeFormProps) {
  const router = useRouter();
  const isEdit = !!episodeId;
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : '';

  const [anime, setAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkCount, setBulkCount] = useState(5);

  const [form, setForm] = useState({
    animeId: '', episode: 1, title: '', thumbnail: '', duration: '', airDate: '',
    video: emptyVideo(),
  });

  // Bulk episodes state
  const [bulkEpisodes, setBulkEpisodes] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/anime').then(r => r.json()).then(setAnime);
    if (isEdit) {
      setFetching(true);
      fetch(`/api/episode?id=${episodeId}`)
        .then(r => r.json())
        .then(ep => {
          setForm({ ...ep, video: { ...emptyVideo(), ...ep.video } });
          setFetching(false);
        });
    }
  }, [episodeId, isEdit]);

  const setV = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }));
  const setVideo = (res: string, server: string, val: string) =>
    setForm(f => ({ ...f, video: { ...f.video, [res]: { ...(f.video as any)[res], [server]: val } } }));

  const initBulk = () => {
    const eps = Array.from({ length: bulkCount }, (_, i) => ({
      animeId: form.animeId,
      episode: i + 1,
      title: `Episode ${i + 1}`,
      video: { '720p': { server1: '' } },
    }));
    setBulkEpisodes(eps);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Clean empty video sources
      const cleanVideo: any = {};
      Object.entries(form.video).forEach(([res, servers]) => {
        const cleanServers: any = {};
        Object.entries(servers as object).forEach(([s, url]) => {
          if (url) cleanServers[s] = url;
        });
        if (Object.keys(cleanServers).length > 0) cleanVideo[res] = cleanServers;
      });

      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch('/api/episode', {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, video: cleanVideo }),
      });
      if (!res.ok) throw new Error('Failed to save');
      setSuccess(isEdit ? 'Episode updated!' : 'Episode created!');
      setTimeout(() => router.push('/admin/episodes'), 1000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/episode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(bulkEpisodes.filter(e => e.animeId)),
      });
      if (!res.ok) throw new Error('Failed');
      setSuccess(`${bulkEpisodes.length} episodes created!`);
      setTimeout(() => router.push('/admin/episodes'), 1200);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-accent-red" size={32} /></div>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/episodes" className="p-2 rounded-lg bg-bg-card border border-border text-text-secondary hover:text-white transition-all">
          <ChevronLeft size={16} />
        </Link>
        <h2 className="font-display font-bold text-white">{isEdit ? 'Edit Episode' : 'Add Episode'}</h2>
        {!isEdit && (
          <button
            type="button"
            onClick={() => setBulkMode(!bulkMode)}
            className={`ml-auto flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg font-medium transition-all ${bulkMode ? 'bg-accent-red text-white' : 'bg-bg-card border border-border text-text-secondary hover:text-white'}`}
          >
            <List size={14} />
            Bulk Mode
          </button>
        )}
      </div>

      {bulkMode && !isEdit ? (
        <div className="bg-bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Anime *</label>
              <select
                value={form.animeId}
                onChange={e => setV('animeId', e.target.value)}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50"
              >
                <option value="">Select anime</option>
                {anime.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Episode Count</label>
              <input type="number" min="1" max="200" value={bulkCount} onChange={e => setBulkCount(Number(e.target.value))}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50" />
            </div>
          </div>
          <button type="button" onClick={initBulk} className="flex items-center gap-2 bg-accent-blue/80 hover:bg-accent-blue text-white text-sm font-bold px-4 py-2 rounded-lg transition-all">
            <Plus size={14} /> Generate {bulkCount} Episodes
          </button>

          {bulkEpisodes.length > 0 && (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {bulkEpisodes.map((ep, i) => (
                <div key={i} className="flex items-center gap-3 bg-bg-elevated rounded-lg p-3">
                  <span className="text-accent-red font-bold text-sm w-8">Ep {ep.episode}</span>
                  <input
                    value={ep.title}
                    onChange={e => { const n = [...bulkEpisodes]; n[i].title = e.target.value; setBulkEpisodes(n); }}
                    className="flex-1 bg-bg-card border border-border text-white text-sm px-3 py-1.5 rounded-lg"
                    placeholder="Episode title"
                  />
                  <input
                    value={ep.video?.['720p']?.server1 || ''}
                    onChange={e => {
                      const n = [...bulkEpisodes];
                      n[i].video = { '720p': { server1: e.target.value } };
                      setBulkEpisodes(n);
                    }}
                    className="flex-1 bg-bg-card border border-border text-white text-xs px-3 py-1.5 rounded-lg"
                    placeholder="720p server1 URL"
                  />
                </div>
              ))}
            </div>
          )}

          {bulkEpisodes.length > 0 && (
            <button onClick={handleBulkSubmit} disabled={loading} className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold px-6 py-2.5 rounded-lg transition-all disabled:opacity-60">
              {loading && <Loader2 size={14} className="animate-spin" />}
              Save {bulkEpisodes.length} Episodes
            </button>
          )}

          {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-3 py-2 rounded-lg">{error}</div>}
          {success && <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-3 py-2 rounded-lg">{success}</div>}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-bg-card border border-border rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Anime *</label>
              <select required value={form.animeId} onChange={e => setV('animeId', e.target.value)}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50">
                <option value="">Select anime</option>
                {anime.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Episode Number *</label>
              <input required type="number" min="1" value={form.episode} onChange={e => setV('episode', parseInt(e.target.value))}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Title *</label>
            <input required type="text" value={form.title} onChange={e => setV('title', e.target.value)}
              placeholder="Episode title"
              className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Thumbnail URL</label>
              <input type="url" value={form.thumbnail} onChange={e => setV('thumbnail', e.target.value)}
                placeholder="https://..." className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Duration</label>
              <input type="text" value={form.duration} onChange={e => setV('duration', e.target.value)}
                placeholder="23:40" className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Air Date</label>
              <input type="date" value={form.airDate} onChange={e => setV('airDate', e.target.value)}
                className="w-full bg-bg-elevated border border-border text-white text-sm px-3 py-2.5 rounded-lg focus:border-accent-red/50" />
            </div>
          </div>

          {/* Video sources */}
          <div>
            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3 block">Video Sources</label>
            <div className="space-y-3">
              {(['360p', '720p', '1080p'] as const).map(res => (
                <div key={res} className="bg-bg-elevated rounded-lg p-3">
                  <p className="text-accent-red text-xs font-bold mb-2">{res}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="text-text-muted text-xs mb-1 block">Server 1 (GDrive)</label>
                      <input type="url" value={(form.video as any)[res]?.server1 || ''} onChange={e => setVideo(res, 'server1', e.target.value)}
                        placeholder="https://drive.google.com/..." className="w-full bg-bg-card border border-border text-white text-xs px-3 py-2 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
                    </div>
                    <div>
                      <label className="text-text-muted text-xs mb-1 block">Server 2 (Top4Top)</label>
                      <input type="url" value={(form.video as any)[res]?.server2 || ''} onChange={e => setVideo(res, 'server2', e.target.value)}
                        placeholder="https://top4top.io/..." className="w-full bg-bg-card border border-border text-white text-xs px-3 py-2 rounded-lg focus:border-accent-red/50 placeholder-text-muted" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-3 py-2 rounded-lg">{error}</div>}
          {success && <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-3 py-2 rounded-lg">{success}</div>}

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold px-6 py-2.5 rounded-lg transition-all disabled:opacity-60">
              {loading && <Loader2 size={14} className="animate-spin" />}
              {isEdit ? 'Save Changes' : 'Create Episode'}
            </button>
            <Link href="/admin/episodes" className="px-6 py-2.5 rounded-lg bg-bg-elevated text-text-secondary hover:text-white transition-all text-sm font-medium">Cancel</Link>
          </div>
        </form>
      )}
    </div>
  );
}
