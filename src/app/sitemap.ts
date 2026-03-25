import { MetadataRoute } from 'next';
import { getAnimeList } from '@/lib/db';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://arvinime.vercel.app';
  const anime = getAnimeList();

  const staticRoutes = [
    { url: baseUrl, changeFrequency: 'daily' as const, priority: 1 },
    { url: `${baseUrl}/search`, changeFrequency: 'daily' as const, priority: 0.8 },
  ];

  const animeRoutes = anime.map(a => ({
    url: `${baseUrl}/anime/${a.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...animeRoutes];
}
