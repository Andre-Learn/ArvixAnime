import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arvinime - Watch Anime Online Free',
  description: 'Stream the latest anime episodes and movies in HD quality on Arvinime.',
  keywords: 'anime, streaming, watch anime online, free anime',
  openGraph: {
    title: 'Arvinime',
    description: 'Stream the latest anime in HD',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
