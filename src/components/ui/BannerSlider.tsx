'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, Info } from 'lucide-react';
import { Banner } from '@/types';

interface BannerSliderProps {
  banners: Banner[];
}

export default function BannerSlider({ banners }: BannerSliderProps) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (transitioning || idx === current) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setTransitioning(false);
    }, 300);
  }, [current, transitioning]);

  const prev = () => goTo((current - 1 + banners.length) % banners.length);
  const next = useCallback(() => goTo((current + 1) % banners.length), [current, banners.length, goTo]);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next, banners.length]);

  if (!banners.length) return null;
  const banner = banners[current];

  return (
    <div className="relative w-full h-[55vh] min-h-[400px] max-h-[650px] overflow-hidden bg-bg-secondary">
      {/* Background image */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
        <Image
          src={banner.image}
          alt={banner.title || 'Banner'}
          fill
          className="object-cover"
          priority
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent" />
        <div className="absolute inset-0 bg-bg-primary/20" />
      </div>

      {/* Content */}
      <div className={`relative z-10 h-full flex items-end pb-16 px-6 sm:px-12 md:px-20 transition-all duration-500 ${transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <div className="max-w-xl">
          {banner.subtitle && (
            <span className="inline-block text-accent-red text-xs font-bold uppercase tracking-widest mb-2 bg-accent-red/10 px-2 py-1 rounded">
              {banner.subtitle}
            </span>
          )}
          {banner.title && (
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-4 glow-text">
              {banner.title}
            </h1>
          )}
          <div className="flex gap-3 mt-4">
            <Link
              href={`${banner.link}?autoplay=true`}
              className="flex items-center gap-2 bg-accent-red hover:bg-accent-redDark text-white font-bold px-5 py-2.5 rounded-lg transition-all hover:scale-105 text-sm"
            >
              <Play size={16} fill="currentColor" />
              Watch Now
            </Link>
            <Link
              href={banner.link}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold px-5 py-2.5 rounded-lg transition-all text-sm border border-white/20"
            >
              <Info size={16} />
              Details
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dots */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all rounded-full ${i === current ? 'w-6 h-2 bg-accent-red' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
