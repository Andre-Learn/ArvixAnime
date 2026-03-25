import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Home, Star, Calendar } from 'lucide-react';
import { getAnimeById, getEpisode, getEpisodesByAnimeId } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import VideoPlayer from '@/components/player/VideoPlayer';
import EpisodeList from '@/components/ui/EpisodeList';
import WatchTracker from '@/components/player/WatchTracker';

export async function generateMetadata({ params }: { params: { animeId: string; episode: string } }) {
  const anime = getAnimeById(params.animeId);
  const episode = getEpisode(params.animeId, Number(params.episode));
  if (!anime || !episode) return { title: 'Watch - Arvinime' };
  return {
    title: `${anime.title} Episode ${episode.episode} - Arvinime`,
  };
}

export default function WatchPage({ params }: { params: { animeId: string; episode: string } }) {
  const anime = getAnimeById(params.animeId);
  const epNum = Number(params.episode);
  const episode = getEpisode(params.animeId, epNum);

  if (!anime || !episode) notFound();

  const allEpisodes = getEpisodesByAnimeId(params.animeId);
  const prevEp = allEpisodes.find(e => e.episode === epNum - 1);
  const nextEp = allEpisodes.find(e => e.episode === epNum + 1);

  return (
    <>
      <Navbar />
      <WatchTracker
        animeId={anime.id}
        animeTitle={anime.title}
        episodeNum={epNum}
        episodeTitle={episode.title}
        thumbnail={episode.thumbnail || anime.thumbnail}
        slug={anime.slug}
      />
      <main className="min-h-screen bg-bg-primary pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-text-muted mb-4 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home size={12} />
              Home
            </Link>
            <span>/</span>
            <Link href={`/anime/${anime.slug}`} className="hover:text-accent-red transition-colors line-clamp-1 max-w-xs">
              {anime.title}
            </Link>
            <span>/</span>
            <span className="text-white">Episode {epNum}</span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
            {/* Main: player + info */}
            <div className="space-y-4">
              {/* Player */}
              <VideoPlayer
                episode={episode}
                animeSlug={anime.slug}
                nextEpisode={nextEp?.episode}
              />

              {/* Episode navigation */}
              <div className="flex items-center justify-between gap-3">
                {prevEp ? (
                  <Link
                    href={`/watch/${anime.id}/${prevEp.episode}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-bg-card border border-border hover:border-accent-red/50 text-text-secondary hover:text-white transition-all text-sm font-medium"
                  >
                    <ChevronLeft size={16} />
                    Ep {prevEp.episode}
                  </Link>
                ) : <div />}

                <Link href={`/anime/${anime.slug}`} className="text-text-muted text-xs hover:text-accent-red transition-colors">
                  All Episodes
                </Link>

                {nextEp && (
                  <Link
                    href={`/watch/${anime.id}/${nextEp.episode}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-red hover:bg-accent-redDark text-white transition-all text-sm font-bold"
                  >
                    Ep {nextEp.episode}
                    <ChevronRight size={16} />
                  </Link>
                )}
              </div>

              {/* Episode info */}
              <div className="bg-bg-card border border-border rounded-xl p-4">
                <div className="flex items-start gap-4">
                  <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-bg-elevated">
                    <Image
                      src={episode.thumbnail || anime.thumbnail}
                      alt={episode.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-accent-red font-bold bg-accent-red/10 px-2 py-0.5 rounded">
                        Episode {epNum}
                      </span>
                      {episode.airDate && (
                        <span className="text-xs text-text-muted flex items-center gap-1">
                          <Calendar size={10} />
                          {new Date(episode.airDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <h1 className="text-white font-bold text-lg line-clamp-2">{episode.title}</h1>
                    <Link href={`/anime/${anime.slug}`} className="flex items-center gap-2 mt-2 group">
                      <div className="relative w-6 h-8 rounded overflow-hidden flex-shrink-0">
                        <Image src={anime.thumbnail} alt={anime.title} fill className="object-cover" />
                      </div>
                      <span className="text-text-secondary text-sm group-hover:text-accent-red transition-colors">
                        {anime.title}
                      </span>
                      <Star size={12} className="text-yellow-400 ml-auto" fill="currentColor" />
                      <span className="text-white text-xs font-bold">{anime.rating}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar: episode list */}
            <div>
              <EpisodeList episodes={allEpisodes} animeId={anime.id} currentEpisode={epNum} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
