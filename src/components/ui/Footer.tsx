import Link from 'next/link';
import { Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="font-display text-2xl font-black text-white">
              ARVI<span className="text-accent-red">NIME</span>
            </span>
            <p className="text-text-secondary text-sm mt-3 max-w-sm leading-relaxed">
              Watch the latest anime episodes and movies in HD quality. Updated daily with simulcasts from Japan.
            </p>
            <div className="flex gap-3 mt-4">
              {[Github, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-bg-elevated text-text-secondary hover:text-white hover:bg-accent-red transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Browse</h4>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/search?type=tv', label: 'TV Series' },
                { href: '/search?type=movie', label: 'Movies' },
                { href: '/search?status=ongoing', label: 'Ongoing' },
                { href: '/search?sort=rating', label: 'Top Rated' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-text-secondary hover:text-accent-red text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Genres</h4>
            <div className="flex flex-wrap gap-2">
              {['Action', 'Romance', 'Fantasy', 'Comedy', 'Horror', 'Drama', 'Sci-Fi', 'Adventure'].map(g => (
                <Link
                  key={g}
                  href={`/search?genre=${g}`}
                  className="text-xs px-2 py-1 rounded bg-bg-elevated text-text-secondary hover:text-white hover:bg-accent-red transition-all"
                >
                  {g}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-text-muted text-xs">© 2024 Arvinime. For educational purposes only.</p>
          <p className="text-text-muted text-xs">We do not host any video files on our servers.</p>
        </div>
      </div>
    </footer>
  );
}
