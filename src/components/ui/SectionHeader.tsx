'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  viewAllHref?: string;
  accent?: string;
}

export function SectionHeader({ title, viewAllHref, accent = 'New' }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 bg-accent-red rounded-full" />
        <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">{title}</h2>
        {accent && (
          <span className="hidden sm:inline text-xs text-accent-red font-bold uppercase tracking-widest bg-accent-red/10 px-2 py-0.5 rounded">
            {accent}
          </span>
        )}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="flex items-center gap-1 text-text-secondary hover:text-accent-red text-sm font-medium transition-colors"
        >
          View All <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-lg overflow-hidden bg-bg-card border border-border/30">
      <div className="aspect-[2/3] skeleton" />
      <div className="p-2 space-y-2">
        <div className="h-3 skeleton rounded w-3/4" />
        <div className="h-2 skeleton rounded w-1/2" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </div>
  );
}
