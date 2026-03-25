import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Calendar, Tv, Film, Users, Play } from 'lucide-react';
import { getAnimeBySlug, getEpisodesByAnimeId, getAnimeList } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import EpisodeList from '@/components/ui/EpisodeList';
import UserRating from '@/components/ui/UserRating';
import WatchlistButton from '@/components/ui/WatchlistButton';
import Recommendations from '@/components/ui/Recommendations';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const anime = getAnimeBySlug(params.slug);
  if (!anime) return { title: 'Not Found' };
  return {
    title: `${anime.title} - Arvinime`,
    description: anime.sinopsis.slice(0, 160),
  };
}

export default function AnimeDetailPage({ params }: { params: { slug: string } }) {
  const anime = getAnimeBySlug(params.slug);
  if (!anime) notFound();

  const episodes = getEpisodesByAnimeId(anime.id);
  const allAnime = getAnimeList();
  const firstEp = episodes[0];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary">
        {/* Banner hero */}
        <div className="relative w-full h-72 sm:h-96 overflow-hidden">
          <Image src={anime.banner || anime.thumbnail} alt={anime.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/60 to-bg-primary/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-32 relative z-10 pb-16">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Poster + actions */}
            <div className="flex flex-col items-center lg:items-start gap-4 lg:w-56 flex-shrink-0">
              <div className="relative w-44 sm:w-52 lg:w-56 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-2 border-border-light ring-4 ring-bg-primary">
                <Image src={anime.thumbnail} alt={anime.title} fill className="object-cover" />
              </div>

              {firstEp && (
                <Link
                  href={`/watch/${anime.id}/${firstEp.episode}`}
                  className="w-full flex items-center justify-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold py-3 rounded-xl transition-all hover:scale-105 text-sm"
                >
                  <Play size={16} fill="currentColor" />
                  Watch Ep 1
                </Link>
              )}

              <WatchlistButton animeId={anime.id} animeTitle={anime.title} />
            </div>

            {/* Right: Info */}
            <div className="flex-1 min-w-0">
              {/* Status badges */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`badge text-white ${anime.status === 'ongoing' ? 'bg-green-600' : 'bg-gray-600'}`}>
                  {anime.status === 'ongoing' ? '● Ongoing' : '✓ Completed'}
                </span>
                <span className={`badge text-white ${anime.type === 'movie' ? 'bg-accent-blue/80' : 'bg-purple-600/80'}`}>
                  {anime.type === 'movie' ? '🎬 Movie' : '📺 TV Series'}
                </span>
                {anime.year && (
                  <span className="badge bg-bg-elevated text-text-secondary">{anime.year}</span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight mb-2">
                {anime.title}
              </h1>

              {/* Rating */}
              <UserRating animeId={anime.id} avgRating={anime.rating} />

              {/* Meta info */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
                {[
                  { icon: Star, label: 'Rating', value: `${anime.rating}/10` },
                  { icon: anime.type === 'movie' ? Film : Tv, label: 'Type', value: anime.type === 'movie' ? 'Movie' : 'TV Series' },
                  { icon: Calendar, label: 'Year', value: anime.year?.toString() || 'N/A' },
                  { icon: Users, label: 'Studio', value: anime.studio || 'N/A' },
                  { icon: Play, label: 'Episodes', value: episodes.length > 0 ? episodes.length.toString() : (anime.totalEpisodes?.toString() || 'N/A') },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-bg-card border border-border rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon size={12} className="text-accent-red" />
                      <span className="text-text-muted text-xs uppercase tracking-wider">{label}</span>
                    </div>
                    <span className="text-white text-sm font-semibold">{value}</span>
                  </div>
                ))}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-5">
                {anime.genre.map(g => (
                  <Link
                    key={g}
                    href={`/search?genre=${g}`}
                    className="text-xs px-3 py-1.5 rounded-full bg-bg-elevated border border-border hover:border-accent-red/50 hover:text-accent-red text-text-secondary transition-all"
                  >
                    {g}
                  </Link>
                ))}
              </div>

              {/* Synopsis */}
              <div className="bg-bg-card border border-border rounded-xl p-4 mb-6">
                <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wider">Synopsis</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{anime.sinopsis}</p>
              </div>

              {/* Episode List */}
              {episodes.length > 0 && (
                <EpisodeList episodes={episodes} animeId={anime.id} />
              )}
            </div>

            {/* Sidebar: Recommendations */}
            <div className="hidden xl:block w-64 flex-shrink-0">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-4 bg-accent-red rounded-full inline-block" />
                More Like This
              </h3>
              <Recommendations anime={anime} allAnime={allAnime} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
