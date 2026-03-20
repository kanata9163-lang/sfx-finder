"use client";

import { useState } from "react";
import { SoundResult, SOURCE_LABELS, SourceSite } from "@/lib/search/types";
import { ExternalLink, Play, Square } from "lucide-react";

interface SearchResultsProps {
  results: SoundResult[];
  isLoading: boolean;
}

export function SearchResults({ results, isLoading }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState<SourceSite | "all">("all");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#FF0211] border-t-transparent" />
          <p className="text-xs text-[#757575]">検索中...</p>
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
      audio?.pause();
      setPlayingId(null);
      setAudio(null);
      return;
    }
    audio?.pause();
    if (result.previewUrl) {
      const newAudio = new Audio(result.previewUrl);
      newAudio.onended = () => setPlayingId(null);
      newAudio.play();
      setAudio(newAudio);
      setPlayingId(result.id);
    } else {
      window.open(result.sourceUrl, "_blank");
    }
  };

  return (
    <div>
      {/* Source filter */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("all")}
          className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
            activeTab === "all"
              ? "bg-[#FF0211] text-white"
              : "bg-white text-[#333] ring-1 ring-[#e8e8e8] hover:bg-[#f7f7f7]"
          }`}
        >
          すべて ({results.length})
        </button>
        {sources.map((source) => (
          <button
            key={source}
            onClick={() => setActiveTab(source)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              activeTab === source
                ? "bg-[#FF0211] text-white"
                : "bg-white text-[#333] ring-1 ring-[#e8e8e8] hover:bg-[#f7f7f7]"
            }`}
          >
            {SOURCE_LABELS[source]} ({grouped[source].length})
          </button>
        ))}
      </div>

      {/* Results grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((result) => (
          <div
            key={result.id}
            className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#e8e8e8] transition-shadow hover:shadow-md"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold leading-snug text-[#333] line-clamp-1">
                {result.title}
              </h3>
              <a
                href={result.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[#b0b0b0] transition-colors hover:text-[#333]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mb-3 text-[11px] leading-relaxed text-[#757575] line-clamp-2">
              {result.description}
            </p>

            <div className="mb-3 flex flex-wrap gap-1">
              <span className="rounded bg-[#FFF0F0] px-1.5 py-0.5 text-[10px] font-bold text-[#FF0211]">
                {SOURCE_LABELS[result.source]}
              </span>
              {result.tags.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="rounded bg-[#f7f7f7] px-1.5 py-0.5 text-[10px] text-[#757575]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePlay(result)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                  playingId === result.id
                    ? "bg-[#333] text-white"
                    : "bg-[#FF0211] text-white hover:bg-[#E5000F]"
                }`}
              >
                {playingId === result.id ? (
                  <><Square className="h-3 w-3" /> 停止</>
                ) : (
                  <><Play className="h-3 w-3" /> {result.previewUrl ? "再生" : "サイトで聴く"}</>
                )}
              </button>
              {result.license && (
                <span className="ml-auto text-[10px] text-[#b0b0b0]">{result.license}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
