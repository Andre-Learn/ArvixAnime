'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Monitor, Server, SkipForward, Volume2, Maximize, ChevronDown } from 'lucide-react';
import { Episode, Resolution, ServerKey } from '@/types';

interface VideoPlayerProps {
  episode: Episode;
  animeSlug: string;
  nextEpisode?: number;
  onProgressUpdate?: (timestamp: number) => void;
}

export default function VideoPlayer({ episode, animeSlug, nextEpisode, onProgressUpdate }: VideoPlayerProps) {
  const router = useRouter();
  const [resolution, setResolution] = useState<Resolution>('720p');
  const [server, setServer] = useState<ServerKey>('server1');
  const [autoNext, setAutoNext] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const autoNextTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Pick best available resolution
  useEffect(() => {
    const resolutions: Resolution[] = ['1080p', '720p', '360p'];
    for (const res of resolutions) {
      const servers = episode.video[res];
      if (servers && (servers.server1 || servers.server2)) {
        setResolution(res);
        setServer(servers.server1 ? 'server1' : 'server2');
        break;
      }
    }
  }, [episode]);

  const currentSrc = episode.video[resolution]?.[server];

  const availableResolutions = (['360p', '720p', '1080p'] as Resolution[]).filter(r => {
    const v = episode.video[r];
    return v && (v.server1 || v.server2);
  });

  const availableServers = (['server1', 'server2'] as ServerKey[]).filter(s => {
    return !!episode.video[resolution]?.[s];
  });

  const handleResolutionChange = (res: Resolution) => {
    setResolution(res);
    const servers = episode.video[res];
    if (servers && !servers[server]) {
      setServer(servers.server1 ? 'server1' : 'server2');
    }
  };

  const handleAutoNext = () => {
    if (nextEpisode && autoNext) {
      router.push(`/watch/${episode.animeId}/${nextEpisode}`);
    }
  };

  const serverLabels: Record<ServerKey, string> = {
    server1: 'GDrive',
    server2: 'Top4Top',
  };

  return (
    <div className="w-full bg-black rounded-xl overflow-hidden border border-border">
      {/* Video area */}
      <div className="video-iframe-container bg-black">
        {currentSrc ? (
          <iframe
            key={`${episode.id}-${resolution}-${server}`}
            src={currentSrc}
            allowFullScreen
            allow="autoplay; fullscreen"
            className="absolute inset-0 w-full h-full"
            title={`${episode.title} - ${resolution}`}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-secondary">
            <div className="text-center">
              <div className="text-4xl mb-3">📺</div>
              <p className="text-text-secondary">No video source available</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls bar */}
      <div className="bg-bg-secondary border-t border-border p-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Resolution selector */}
          <div className="flex items-center gap-1.5">
            <Monitor size={14} className="text-text-secondary" />
            <span className="text-text-secondary text-xs font-medium">Quality:</span>
            <div className="flex gap-1">
              {availableResolutions.map(res => (
                <button
                  key={res}
                  onClick={() => handleResolutionChange(res)}
                  className={`text-xs px-2 py-1 rounded font-bold transition-all ${
                    resolution === res
                      ? 'bg-accent-red text-white'
                      : 'bg-bg-elevated text-text-secondary hover:text-white hover:bg-border-light'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px h-5 bg-border hidden sm:block" />

          {/* Server selector */}
          <div className="flex items-center gap-1.5">
            <Server size={14} className="text-text-secondary" />
            <span className="text-text-secondary text-xs font-medium">Server:</span>
            <div className="flex gap-1">
              {availableServers.map(srv => (
                <button
                  key={srv}
                  onClick={() => setServer(srv)}
                  className={`text-xs px-2 py-1 rounded font-bold transition-all ${
                    server === srv
                      ? 'bg-accent-blue/80 text-white'
                      : 'bg-bg-elevated text-text-secondary hover:text-white hover:bg-border-light'
                  }`}
                >
                  {serverLabels[srv]}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1" />

          {/* Auto next */}
          {nextEpisode && (
            <div className="flex items-center gap-2">
              <span className="text-text-secondary text-xs">Auto Next</span>
              <button
                onClick={() => setAutoNext(!autoNext)}
                className={`relative w-10 h-5 rounded-full transition-colors ${autoNext ? 'bg-accent-red' : 'bg-bg-elevated border border-border-light'}`}
              >
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow ${autoNext ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
              <button
                onClick={handleAutoNext}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-bg-elevated text-text-secondary hover:text-white hover:bg-border-light transition-all"
              >
                <SkipForward size={12} />
                Next Ep
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
