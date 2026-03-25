import { getAnimeList, getEpisodeList, getBannerList, getOngoingAnime, getMovieAnime } from '@/lib/db';
import Link from 'next/link';
import { Tv, List, Image, TrendingUp, Film, CheckCircle, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const anime = getAnimeList();
  const episodes = getEpisodeList();
  const banners = getBannerList();
  const ongoing = getOngoingAnime();
  const movies = getMovieAnime();
  const topRated = [...anime].sort((a, b) => b.rating - a.rating).slice(0, 5);

  const stats = [
    { label: 'Total Anime', value: anime.length, icon: Tv, color: 'text-accent-red', bg: 'bg-accent-red/10', href: '/admin/anime' },
    { label: 'Total Episodes', value: episodes.length, icon: List, color: 'text-accent-blue', bg: 'bg-accent-blue/10', href: '/admin/episodes' },
    { label: 'Active Banners', value: banners.length, icon: Image, color: 'text-purple-400', bg: 'bg-purple-400/10', href: '/admin/banners' },
    { label: 'Ongoing Series', value: ongoing.length, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10', href: '/admin/anime' },
  ];

  const quickActions = [
    { href: '/admin/anime/new', label: 'Add Anime', icon: Plus, color: 'bg-accent-red hover:bg-accent-redDark' },
    { href: '/admin/episodes/new', label: 'Add Episode', icon: Plus, color: 'bg-accent-blue/80 hover:bg-accent-blue' },
    { href: '/admin/banners/new', label: 'Add Banner', icon: Plus, color: 'bg-purple-600/80 hover:bg-purple-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, href }) => (
          <Link key={label} href={href} className="bg-bg-card border border-border hover:border-border-light rounded-xl p-4 transition-all hover:bg-bg-elevated group">
            <div className="flex items-center justify-between mb-3">
              <div className={`${bg} ${color} p-2 rounded-lg`}>
                <Icon size={18} />
              </div>
            </div>
            <div className={`font-display text-2xl font-black ${color}`}>{value}</div>
            <div className="text-text-muted text-xs mt-0.5">{label}</div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-bg-card border border-border rounded-xl p-4">
        <h3 className="text-white font-bold text-sm mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {quickActions.map(({ href, label, icon: Icon, color }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 ${color} text-white text-sm font-bold px-4 py-2 rounded-lg transition-all hover:scale-105`}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top rated */}
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-sm">Top Rated Anime</h3>
            <Link href="/admin/anime" className="text-xs text-accent-red hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {topRated.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className={`font-display font-black text-lg w-6 text-center flex-shrink-0 ${i < 3 ? 'text-accent-red' : 'text-text-muted'}`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium line-clamp-1">{a.title}</p>
                  <p className="text-text-muted text-xs">{a.genre.slice(0,2).join(' · ')}</p>
                </div>
                <span className="text-yellow-400 text-sm font-bold">★ {a.rating}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Overview breakdown */}
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <h3 className="text-white font-bold text-sm mb-4">Content Breakdown</h3>
          <div className="space-y-3">
            {[
              { label: 'TV Series', value: anime.filter(a => a.type === 'tv').length, total: anime.length, color: 'bg-accent-red' },
              { label: 'Movies', value: movies.length, total: anime.length, color: 'bg-accent-blue' },
              { label: 'Ongoing', value: ongoing.length, total: anime.length, color: 'bg-green-500' },
              { label: 'Completed', value: anime.filter(a => a.status === 'completed').length, total: anime.length, color: 'bg-gray-500' },
            ].map(({ label, value, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-secondary">{label}</span>
                  <span className="text-white font-bold">{value}</span>
                </div>
                <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                  <div className={`h-full ${color} rounded-full`} style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
