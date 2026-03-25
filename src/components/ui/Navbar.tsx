'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Search, Menu, X, Bookmark, Clock, Home, Film, Tv, Star } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/search?type=tv', label: 'Series', icon: Tv },
    { href: '/search?type=movie', label: 'Movies', icon: Film },
    { href: '/search?sort=rating', label: 'Top Rated', icon: Star },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-primary/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-border' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <span className="font-display text-xl font-black tracking-wider text-white">
                  ARVI<span className="text-accent-red">NIME</span>
                </span>
                <div className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-accent-red transition-all duration-300" />
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`text-sm font-medium transition-colors hover:text-white ${
                    pathname === href ? 'text-accent-red' : 'text-text-secondary'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-text-secondary hover:text-white hover:bg-white/10 transition-all"
              >
                <Search size={18} />
              </button>
              <Link
                href="/bookmarks"
                className="hidden sm:flex p-2 rounded-lg text-text-secondary hover:text-white hover:bg-white/10 transition-all"
              >
                <Bookmark size={18} />
              </Link>
              <Link
                href="/history"
                className="hidden sm:flex p-2 rounded-lg text-text-secondary hover:text-white hover:bg-white/10 transition-all"
              >
                <Clock size={18} />
              </Link>
              <button
                className="md:hidden p-2 text-text-secondary hover:text-white"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-bg-secondary border-t border-border px-4 pb-4 pt-2">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 py-3 text-text-secondary hover:text-white border-b border-border/50 last:border-0"
              >
                <Icon size={16} />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
            <Link href="/bookmarks" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 py-3 text-text-secondary hover:text-white border-b border-border/50">
              <Bookmark size={16} /><span>Bookmarks</span>
            </Link>
            <Link href="/history" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 py-3 text-text-secondary hover:text-white">
              <Clock size={16} /><span>History</span>
            </Link>
          </div>
        )}
      </nav>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
        >
          <div className="w-full max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search anime titles..."
                className="w-full bg-bg-elevated border border-border-light rounded-xl py-4 pl-12 pr-16 text-white placeholder-text-muted text-lg focus:border-accent-red transition-colors"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
              >
                <X size={20} />
              </button>
            </form>
            <p className="text-text-muted text-sm mt-3 text-center">Press Enter to search · Esc to close</p>
          </div>
        </div>
      )}
    </>
  );
}
