'use client';
import { useEffect, useState } from 'react';
import { TrendingUp, Eye, Clock, Star } from 'lucide-react';

interface AnimeStats {
  id: string;
  title: string;
  views: number;
  thumbnail: string;
}

export default function AdminStatsPage() {
  const [topViewed, setTopViewed] = useState<AnimeStats[]>([]);
  const [totalViews, setTotalViews] = useState(0);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    // Read from localStorage view counts
    const viewCounts: Record<string, number> = JSON.parse(localStorage.getItem('arvinime_views') || '{}');
    const history: Record<string, any> = JSON.parse(localStorage.getItem('arvinime_history') || '{}');

    setTotalViews(Object.values(viewCounts).reduce((a, b) => a + b, 0));
    setRecentActivity(Object.values(history).sort((a: any, b: any) => b.lastWatched - a.lastWatched).slice(0, 10));

    fetch('/api/anime')
      .then(r => r.json())
      .then((anime: any[]) => {
        const stats = anime.map(a => ({
          id: a.id,
          title: a.title,
          thumbnail: a.thumbnail,
          views: viewCounts[a.id] || 0,
        })).sort((a, b) => b.views - a.views).slice(0, 10);
        setTopViewed(stats);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Views', value: totalViews, icon: Eye, color: 'text-accent-red' },
          { label: 'History Entries', value: recentActivity.length, icon: Clock, color: 'text-accent-blue' },
          { label: 'Top Anime Views', value: topViewed[0]?.views || 0, icon: TrendingUp, color: 'text-green-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-bg-card border border-border rounded-xl p-4">
            <Icon size={18} className={`${color} mb-2`} />
            <div className={`font-display text-2xl font-black ${color}`}>{value}</div>
            <div className="text-text-muted text-xs mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
            <TrendingUp size={14} className="text-accent-red" /> Top Viewed Anime
          </h3>
          {topViewed.length === 0 ? (
            <p className="text-text-muted text-sm text-center py-8">No view data yet. Views are tracked as users watch episodes.</p>
          ) : (
            <div className="space-y-3">
              {topViewed.map((a, i) => (
                <div key={a.id} className="flex items-center gap-3">
                  <span className={`font-display font-black text-lg w-6 ${i < 3 ? 'text-accent-red' : 'text-text-muted'}`}>{i+1}</span>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{a.title}</p>
                    <div className="h-1.5 bg-bg-elevated rounded-full mt-1">
                      <div className="h-full bg-accent-red rounded-full" style={{ width: `${topViewed[0]?.views ? (a.views / topViewed[0].views) * 100 : 0}%` }} />
                    </div>
                  </div>
                  <span className="text-text-secondary text-xs font-bold">{a.views}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-bg-card border border-border rounded-xl p-4">
          <h3 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
            <Clock size={14} className="text-accent-blue" /> Recent Watch Activity
          </h3>
          {recentActivity.length === 0 ? (
            <p className="text-text-muted text-sm text-center py-8">No activity recorded yet.</p>
          ) : (
            <div className="space-y-2">
              {recentActivity.map((item: any) => (
                <div key={item.animeId} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
                  <div className="flex-1">
                    <p className="text-white text-sm">{item.animeTitle}</p>
                    <p className="text-text-muted text-xs">Episode {item.episode}</p>
                  </div>
                  <span className="text-text-muted text-xs">
                    {new Date(item.lastWatched).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
