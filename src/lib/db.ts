import fs from 'fs';
import path from 'path';
import { Anime, Episode, Banner } from '@/types';

const DATA_DIR = path.join(process.cwd(), 'src/data');

function readJSON<T>(filename: string): T[] {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return [];
  }
}

function writeJSON<T>(filename: string, data: T[]): void {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Anime
export function getAnimeList(): Anime[] {
  return readJSON<Anime>('anime.json');
}

export function getAnimeById(id: string): Anime | undefined {
  return getAnimeList().find(a => a.id === id);
}

export function getAnimeBySlug(slug: string): Anime | undefined {
  return getAnimeList().find(a => a.slug === slug);
}

export function saveAnime(anime: Anime[]): void {
  writeJSON('anime.json', anime);
}

// Episodes
export function getEpisodeList(): Episode[] {
  return readJSON<Episode>('episode.json');
}

export function getEpisodesByAnimeId(animeId: string): Episode[] {
  return getEpisodeList()
    .filter(e => e.animeId === animeId)
    .sort((a, b) => a.episode - b.episode);
}

export function getEpisode(animeId: string, episode: number): Episode | undefined {
  return getEpisodeList().find(e => e.animeId === animeId && e.episode === episode);
}

export function saveEpisodes(episodes: Episode[]): void {
  writeJSON('episode.json', episodes);
}

// Banners
export function getBannerList(): Banner[] {
  return readJSON<Banner>('banner.json');
}

export function saveBanners(banners: Banner[]): void {
  writeJSON('banner.json', banners);
}

// Derived queries
export function getOngoingAnime(): Anime[] {
  return getAnimeList().filter(a => a.status === 'ongoing');
}

export function getMovieAnime(): Anime[] {
  return getAnimeList().filter(a => a.type === 'movie');
}

export function getTopAnime(): Anime[] {
  return getAnimeList().sort((a, b) => b.rating - a.rating).slice(0, 10);
}

export function getRecentEpisodes(limit = 12): { episode: Episode; anime: Anime }[] {
  const episodes = getEpisodeList();
  const anime = getAnimeList();
  return episodes
    .sort((a, b) => {
      const dateA = a.airDate ? new Date(a.airDate).getTime() : 0;
      const dateB = b.airDate ? new Date(b.airDate).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, limit)
    .map(ep => ({
      episode: ep,
      anime: anime.find(a => a.id === ep.animeId)!,
    }))
    .filter(item => item.anime);
}

export function searchAnime(query: string, genre?: string, status?: string): Anime[] {
  let results = getAnimeList();
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(a => a.title.toLowerCase().includes(q));
  }
  if (genre) {
    results = results.filter(a => a.genre.includes(genre));
  }
  if (status) {
    results = results.filter(a => a.status === status);
  }
  return results;
}
