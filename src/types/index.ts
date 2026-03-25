export type AnimeStatus = 'ongoing' | 'completed';
export type AnimeType = 'tv' | 'movie';

export interface Anime {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  banner: string;
  sinopsis: string;
  status: AnimeStatus;
  genre: string[];
  type: AnimeType;
  rating: number;
  year?: number;
  studio?: string;
  totalEpisodes?: number;
  featured?: boolean;
}

export interface VideoResolution {
  server1?: string;
  server2?: string;
}

export interface VideoSources {
  '360p'?: VideoResolution;
  '720p'?: VideoResolution;
  '1080p'?: VideoResolution;
}

export interface Episode {
  id: string;
  animeId: string;
  episode: number;
  title: string;
  thumbnail?: string;
  duration?: string;
  airDate?: string;
  video: VideoSources;
}

export interface Banner {
  id: string;
  animeId: string;
  image: string;
  link: string;
  title?: string;
  subtitle?: string;
}

export type Resolution = '360p' | '720p' | '1080p';
export type ServerKey = 'server1' | 'server2';

export interface WatchProgress {
  animeId: string;
  episode: number;
  timestamp: number;
  animeTitle: string;
  episodeTitle: string;
  thumbnail: string;
  slug: string;
  lastWatched: number;
}

export interface AdminUser {
  username: string;
  password: string;
}
