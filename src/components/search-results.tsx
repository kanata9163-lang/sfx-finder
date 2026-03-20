"use client";

import { useState, useRef, useEffect } from "react";
import { SoundResult, SOURCE_LABELS, SourceSite } from "@/lib/search/types";
import { ExternalLink, Play, Square, Volume2, Clock } from "lucide-react";

interface SearchResultsProps {
  results: SoundResult[];
  isLoading: boolean;
}

const SOURCE_COLORS: Record<SourceSite, string> = {
  freesound: "#FF6B35",
  "soundeffect-lab": "#1DB954",
  otologic: "#4A90D9",
  maou: "#9B59B6",
};

export function SearchResults({ results, isLoading }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState<SourceSite | "all">("all");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => { audioRef.current?.pause(); };
  }, []);

  // Progress bar update
  useEffect(() => {
    if (!playingId) return;
    const interval = setInterval(() => {
      if (audioRef.current) {
        const p = audioRef.current.currentTime / (audioRef.current.duration || 1);
        setProgress(p);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [playingId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#1DB954] border-t-transparent" />
          <p className="text-xs text-[#a7a7a7]">検索中...</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) return null;

  const grouped = results.reduce(
    (acc, r) => {
      if (!acc[r.source]) acc[r.source] = [];
      acc[r.source].push(r);
      return acc;
    },
    {} as Record<string, SoundResult[]>
  );

  const sources = Object.keys(grouped) as SourceSite[];
  const displayed = activeTab === "all" ? results : grouped[activeTab] || [];

  const handlePlay = (result: SoundResult) => {
    if (playingId === result.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    audioRef.current?.pause();
    if (result.previewUrl) {
      const newAudio = new Audio(result.previewUrl);
      newAudio.onended = () => { setPlayingId(null); setProgress(0); };
      newAudio.onerror = () => {
        // Fallback: open URL if preview fails (CORS etc)
        setPlayingId(null);
        window.open(result.sourceUrl, "_blank");
      };
      newAudio.play().catch(() => {
        window.open(result.sourceUrl, "_blank");
      });
      audioRef.current = newAudio;
      setPlayingId(result.id);
    } else {
      window.open(result.sourceUrl, "_blank");
    }
  };

  return (
    <div>
      {/* Source filter pills */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => setActiveTab("all")}
          className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
            activeTab === "all"
              ? "bg-[#191414] text-white"
              : "bg-[#f0f0f0] text-[#535353] hover:bg-[#e5e5e5]"
          }`}
        >
          すべて ({results.length})
        </button>
        {sources.map((source) => (
          <button
            key={source}
            onClick={() => setActiveTab(source)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              activeTab === source
                ? "text-white"
                : "bg-[#f0f0f0] text-[#535353] hover:bg-[#e5e5e5]"
            }`}
            style={activeTab === source ? { backgroundColor: SOURCE_COLORS[source] } : {}}
          >
            {SOURCE_LABELS[source]} ({grouped[source].length})
          </button>
        ))}
      </div>

      {/* Spotify-style list view */}
      <div className="rounded-xl bg-white shadow-sm ring-1 ring-[#e5e5e5] overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[48px_1fr_120px_100px_48px] md:grid-cols-[48px_1fr_160px_120px_48px] items-center gap-2 border-b border-[#e5e5e5] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[#a7a7a7]">
          <span className="text-center">#</span>
          <span>タイトル</span>
          <span className="hidden sm:block">ソース</span>
          <span>タグ</span>
          <span></span>
        </div>

        {/* Rows */}
        {displayed.map((result, i) => {
          const isPlaying = playingId === result.id;
          return (
            <div
              key={result.id}
              className={`group grid grid-cols-[48px_1fr_120px_100px_48px] md:grid-cols-[48px_1fr_160px_120px_48px] items-center gap-2 px-4 py-2.5 transition-colors ${
                isPlaying ? "bg-[#f0faf4]" : "hover:bg-[#f8f8f8]"
              }`}
            >
              {/* # / Play button */}
              <div className="flex items-center justify-center">
                <button
                  onClick={() => handlePlay(result)}
                  className="relative flex h-8 w-8 items-center justify-center"
                >
                  {isPlaying ? (
                    <div className="relative">
                      {/* Playing animation */}
                      <svg className="h-8 w-8 -rotate-90" viewBox="0 0 32 32">
                        <circle cx="16" cy="16" r="13" fill="none" stroke="#e5e5e5" strokeWidth="2" />
                        <circle
                          cx="16" cy="16" r="13" fill="none" stroke="#1DB954" strokeWidth="2"
                          strokeDasharray={`${progress * 81.68} 81.68`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <Square className="absolute inset-0 m-auto h-3 w-3 text-[#1DB954]" />
                    </div>
                  ) : (
                    <>
                      <span className="text-sm text-[#a7a7a7] group-hover:hidden">{i + 1}</span>
                      <Play className="hidden h-4 w-4 text-[#191414] group-hover:block" fill="#191414" />
                    </>
                  )}
                </button>
              </div>

              {/* Title + description */}
              <div className="min-w-0">
                <p className={`truncate text-sm font-medium ${isPlaying ? "text-[#1DB954]" : "text-[#191414]"}`}>
                  {result.title}
                </p>
                <p className="truncate text-[11px] text-[#a7a7a7]">
                  {result.description}
                </p>
                {/* Progress bar when playing */}
                {isPlaying && (
                  <div className="mt-1 h-0.5 w-full rounded-full bg-[#e5e5e5]">
                    <div
                      className="h-full rounded-full bg-[#1DB954] transition-all"
                      style={{ width: `${progress * 100}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Source badge */}
              <div className="hidden sm:block">
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                  style={{ backgroundColor: SOURCE_COLORS[result.source] }}
                >
                  {SOURCE_LABELS[result.source]}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-0.5">
                {result.tags.slice(0, 2).map((tag, j) => (
                  <span key={j} className="rounded bg-[#f0f0f0] px-1.5 py-0.5 text-[9px] text-[#535353]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* External link */}
              <div className="flex justify-center">
                <a
                  href={result.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a7a7a7] opacity-0 transition-opacity group-hover:opacity-100 hover:text-[#191414]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
