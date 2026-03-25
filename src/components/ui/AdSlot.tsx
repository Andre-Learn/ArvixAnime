'use client';
// Ad slot placeholder - enable/disable via NEXT_PUBLIC_ADS_ENABLED=true
// Replace content with your actual ad network code

interface AdSlotProps {
  size?: 'banner' | 'rectangle' | 'leaderboard';
  className?: string;
}

export default function AdSlot({ size = 'banner', className = '' }: AdSlotProps) {
  const adsEnabled = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
  if (!adsEnabled) return null;

  const dimensions = {
    banner: 'h-16 w-full',
    rectangle: 'h-64 w-64',
    leaderboard: 'h-24 w-full max-w-3xl',
  };

  return (
    <div className={`flex items-center justify-center bg-bg-elevated border border-border/50 border-dashed rounded-lg ${dimensions[size]} ${className}`}>
      <span className="text-text-muted text-xs">Advertisement</span>
      {/* Replace this div content with your ad network script/code */}
    </div>
  );
}
