import { getBannerList, getRecentEpisodes, getOngoingAnime, getTopAnime, getMovieAnime, getAnimeList, getEpisodesByAnimeId } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import BannerSlider from '@/components/ui/BannerSlider';
import AnimeCard from '@/components/ui/AnimeCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Clock } from 'lucide-react';
import ContinueWatching from '@/components/ui/ContinueWatching';

export const revalidate = 60;

export default async function HomePage() {
  const banners = getBannerList();
  const recent = getRecentEpisodes(12);
  const ongoing = getOngoingAnime().slice(0, 12);
  const topAnime = getTopAnime().slice(0, 10);
  const movies = getMovieAnime().slice(0, 6);
  const allAnime = getAnimeList();

  // Get episode counts per anime
  const episodeCounts: Record<string, number> = {};
  allAnime.forEach(a => {
    episodeCounts[a.id] = getEpisodesByAnimeId(a.id).length;
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary">
        {/* Banner */}
        <BannerSlider banners={banners} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
          {/* Continue Watching (client component) */}
          <ContinueWatching />

          {/* Recent Updates */}
          <section>
            <SectionHeader title="Recent Updates" viewAllHref="/search" accent="Latest" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {recent.map(({ episode, anime }) => (
                <Link key={episode.id} href={`/watch/${anime.id}/${episode.episode}`} className="group block">
                  <div className="anime-card rounded-lg overflow-hidden bg-bg-card border border-border/50">
                    <div className="relative aspect-video overflow-hidden bg-bg-elevated">
                      <Image
                        src={episode.thumbnail || anime.thumbnail}
                        alt={episode.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-accent-red flex items-center justify-center">
                          <Play size={16} fill="white" className="text-white ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute bottom-1 left-1 bg-accent-red text-white text-xs px-1.5 py-0.5 rounded font-bold">
                        Ep {episode.episode}
                      </div>
                      {episode.duration && (
                        <div className="absolute bottom-1 right-1 flex items-center gap-0.5 bg-black/70 text-xs text-white px-1 py-0.5 rounded">
                          <Clock size={8} />
                          {episode.duration}
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-white text-xs font-semibold line-clamp-1 group-hover:text-accent-red transition-colors">
                        {anime.title}
                      </p>
                      <p className="text-text-muted text-xs mt-0.5 line-clamp-1">{episode.title}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Ongoing Anime */}
          <section>
            <SectionHeader title="Ongoing Anime" viewAllHref="/search?status=ongoing" accent="Airing" />
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
              {ongoing.map(anime => (
                <AnimeCard
                  key={anime.id}
                  anime={anime}
                  episodeCount={episodeCounts[anime.id]}
                  latestEpisode={episodeCounts[anime.id] || undefined}
                />
              ))}
            </div>
          </section>

          {/* Top Anime - Horizontal list with rank numbers */}
          <section>
            <SectionHeader title="Top Anime" viewAllHref="/search?sort=rating" accent="Ranked" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topAnime.map((anime, i) => (
                <Link key={anime.id} href={`/anime/${anime.slug}`} className="group flex items-center gap-4 bg-bg-card border border-border hover:border-accent-red/40 rounded-xl p-3 transition-all hover:bg-bg-elevated">
                  <span className={`font-display font-black text-2xl w-8 text-center flex-shrink-0 ${i < 3 ? 'text-accent-red' : 'text-text-muted'}`}>
                    {i + 1}
                  </span>
                  <div className="relative w-12 h-16 flex-shrink-0 rounded overflow-hidden">
                    <Image src={anime.thumbnail} alt={anime.title} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-sm line-clamp-1 group-hover:text-accent-red transition-colors">
                      {anime.title}
                    </h3>
                    <p className="text-text-muted text-xs mt-0.5">{anime.genre.slice(0, 2).join(' · ')}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-400 text-xs font-bold">★ {anime.rating}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${anime.status === 'ongoing' ? 'bg-green-600/20 text-green-400' : 'bg-gray-600/20 text-gray-400'}`}>
                        {anime.status}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Movies */}
          {movies.length > 0 && (
            <section>
              <SectionHeader title="Anime Movies" viewAllHref="/search?type=movie" accent="Film" />
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                {movies.map(anime => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
