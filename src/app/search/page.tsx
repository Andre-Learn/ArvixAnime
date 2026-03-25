import { Suspense } from 'react';
import { searchAnime, getAnimeList, getEpisodesByAnimeId } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import AnimeCard from '@/components/ui/AnimeCard';
import SearchFilter from '@/components/ui/SearchFilter';
import { SkeletonGrid } from '@/components/ui/SectionHeader';

interface SearchPageProps {
  searchParams: {
    q?: string;
    genre?: string;
    status?: string;
    type?: string;
    sort?: string;
  };
}

function SearchResults({ searchParams }: SearchPageProps) {
  let results = searchAnime(
    searchParams.q || '',
    searchParams.genre,
    searchParams.status
  );

  if (searchParams.type) {
    results = results.filter(a => a.type === searchParams.type);
  }
  if (searchParams.sort === 'rating') {
    results = results.sort((a, b) => b.rating - a.rating);
  }

  const allAnime = getAnimeList();
  const episodeCounts: Record<string, number> = {};
  allAnime.forEach(a => { episodeCounts[a.id] = getEpisodesByAnimeId(a.id).length; });

  return (
    <>
      <p className="text-text-muted text-sm mb-4">
        {results.length > 0
          ? `Found ${results.length} result${results.length !== 1 ? 's' : ''}`
          : 'No results found'}
        {searchParams.q && <span> for "<span className="text-white">{searchParams.q}</span>"</span>}
      </p>
      {results.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
          {results.map(anime => (
            <AnimeCard key={anime.id} anime={anime} episodeCount={episodeCounts[anime.id]} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-white font-bold text-lg mb-2">No anime found</h3>
          <p className="text-text-muted text-sm">Try different keywords or filters</p>
        </div>
      )}
    </>
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-primary pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="font-display text-xl font-bold text-white mb-6">
            {searchParams.q
              ? `Results for "${searchParams.q}"`
              : searchParams.genre
              ? `Genre: ${searchParams.genre}`
              : searchParams.type === 'movie'
              ? 'Anime Movies'
              : searchParams.status === 'ongoing'
              ? 'Ongoing Anime'
              : 'Browse Anime'}
          </h1>

          <div className="mb-6">
            <SearchFilter />
          </div>

          <Suspense fallback={<SkeletonGrid count={12} />}>
            <SearchResults searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
