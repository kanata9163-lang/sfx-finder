"use client";

import { useState, useCallback, useEffect } from "react";
import { Search, Film, Volume2, Headphones, HelpCircle, FileText, Sparkles, Bot, ChevronRight } from "lucide-react";
import { VideoUpload } from "@/components/video-upload";
import { WaveformViewer } from "@/components/waveform-viewer";
import { SearchResults } from "@/components/search-results";
import { analyzeAudioFromVideo, AudioSegment, AnalysisResult } from "@/lib/audio-analyzer";
import { SoundResult, SOUND_CATEGORIES, SOURCE_LABELS, SourceSite } from "@/lib/search/types";
import { getPopularSounds } from "@/lib/search/popular";
import Image from "next/image";

type Tab = "search" | "video";

const CATEGORY_ICONS: Record<string, string> = {
  impact: "💥", punch: "👊", glass: "🪟",
  ui_click: "🖱️", decision: "✅", cancel: "❌", jingle: "🎺",
  footstep: "👣", door: "🚪",
  water_splash: "💧", rain: "🌧️", wind: "🌬️", thunder: "⚡",
  animal: "🐦", ambient: "🌫️",
  voice: "🗣️", engine: "🏎️", typing: "⌨️",
  music: "🎵", bell: "🔔", magic: "✨", horror: "👻",
};

const AI_EXAMPLE_QUERIES = [
  "ポンって感じの決定音",
  "ドカーンみたいな爆発",
  "ザーザー降る雨の音",
  "キラキラした魔法っぽい音",
  "コンコンとノックする音",
  "ワンワン犬が吠える音",
  "シャキーンって光る演出",
  "静かな森の環境音",
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SoundResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<AudioSegment | null>(null);
  const [aiMode, setAiMode] = useState(false);
  const [aiInterpretation, setAiInterpretation] = useState<string | null>(null);
  const [aiKeywords, setAiKeywords] = useState<string[]>([]);
  const [popularSounds, setPopularSounds] = useState<SoundResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    setPopularSounds(getPopularSounds());
  }, []);

  const handleSearch = useCallback(async (searchQuery: string, forceAi?: boolean) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setAiInterpretation(null);
      setAiKeywords([]);
      setHasSearched(false);
      return;
    }
    setIsSearching(true);
    setResults([]);
    setAiInterpretation(null);
    setAiKeywords([]);
    setHasSearched(true);
    try {
      const useAi = forceAi ?? aiMode;
      const aiParam = useAi ? "&ai=1" : "";
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&limit=15${aiParam}`);
      const data = await res.json();
      setResults(data.results || []);
      if (data.ai) {
        setAiInterpretation(data.ai.interpretation);
        setAiKeywords(data.ai.keywords || []);
      }
    } catch (e) {
      console.error("Search failed:", e);
    } finally {
      setIsSearching(false);
    }
  }, [aiMode]);

  const handleVideoFile = useCallback(async (file: File) => {
    setVideoFile(file);
    setIsAnalyzing(true);
    setAnalysis(null);
    setResults([]);
    setSelectedSegment(null);
    setHasSearched(false);
    try {
      const result = await analyzeAudioFromVideo(file);
      setAnalysis(result);
      if (result.segments.length > 0) {
        const topCategories = [...new Set(result.segments.map((s) => s.category))];
        const cat = SOUND_CATEGORIES.find((c) => c.id === topCategories[0]);
        if (cat) {
          const q = cat.keywordsJa[0] || cat.keywords[0];
          setQuery(q);
          handleSearch(q);
        }
      }
    } catch (e) {
      console.error("Analysis failed:", e);
    } finally {
      setIsAnalyzing(false);
    }
  }, [handleSearch]);

  const handleSegmentClick = useCallback((segment: AudioSegment) => {
    setSelectedSegment(segment);
    const cat = SOUND_CATEGORIES.find((c) => c.id === segment.category);
    if (cat) {
      const q = cat.keywordsJa[0] || cat.keywords[0];
      setQuery(q);
      handleSearch(q);
    }
  }, [handleSearch]);

  const handleCategoryClick = useCallback((categoryId: string) => {
    const cat = SOUND_CATEGORIES.find((c) => c.id === categoryId);
    if (cat) {
      const q = cat.keywordsJa[0];
      setQuery(q);
      handleSearch(q);
    }
  }, [handleSearch]);

  const handleAiExampleClick = useCallback((example: string) => {
    setQuery(example);
    setAiMode(true);
    handleSearch(example, true);
  }, [handleSearch]);

  const goHome = () => {
    setResults([]);
    setHasSearched(false);
    setQuery("");
    setAiInterpretation(null);
  };

  const showHome = activeTab === "search" && !hasSearched && !isSearching;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* ===== HEADER (Spotify-style) ===== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-6">
          {/* Logo */}
          <button onClick={goHome} className="flex shrink-0 items-center gap-2.5">
            <Image src="/sfx_icon_simple.png" alt="効果音.com" width={36} height={36} className="rounded-lg" />
            <span className="hidden text-lg font-bold text-[#191414] sm:block">
              効果音<span className="text-[#1DB954]">.com</span>
            </span>
          </button>

          {/* Search bar */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSearch(query); }}
            className="relative mx-2 flex-1"
            style={{ maxWidth: 600 }}
          >
            {aiMode ? (
              <Sparkles className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1DB954]" />
            ) : (
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a7a7a7]" />
            )}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={aiMode ? "擬音やイメージで探す（例：ポンって感じの音）" : "効果音を検索"}
              className={`h-10 w-full rounded-full pl-10 pr-24 text-sm text-[#191414] outline-none placeholder:text-[#a7a7a7] transition-all ${
                aiMode
                  ? "bg-[#e8f8ee] ring-2 ring-[#1DB954]"
                  : "bg-[#f0f0f0] ring-1 ring-transparent focus:bg-white focus:ring-[#191414]"
              }`}
            />
            <div className="absolute right-1 top-1 flex h-8 items-center gap-1">
              <button
                type="button"
                onClick={() => setAiMode(!aiMode)}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                  aiMode
                    ? "bg-[#1DB954] text-white"
                    : "text-[#a7a7a7] hover:bg-[#e5e5e5] hover:text-[#191414]"
                }`}
                title="AI検索"
              >
                <Bot className="h-3.5 w-3.5" />
                AI
              </button>
              <button
                type="submit"
                disabled={isSearching}
                className="flex h-8 items-center rounded-full bg-[#191414] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#333] disabled:opacity-30"
              >
                検索
              </button>
            </div>
          </form>

          {/* Tab navigation */}
          <div className="ml-auto hidden items-center gap-1 md:flex">
            <button
              onClick={() => setActiveTab("search")}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeTab === "search"
                  ? "bg-[#191414] text-white"
                  : "text-[#535353] hover:bg-[#f0f0f0] hover:text-[#191414]"
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              テキスト検索
            </button>
            <button
              onClick={() => setActiveTab("video")}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeTab === "video"
                  ? "bg-[#191414] text-white"
                  : "text-[#535353] hover:bg-[#f0f0f0] hover:text-[#191414]"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              動画から探す
            </button>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="flex border-b border-[#e5e5e5] px-4 md:hidden">
          <button
            onClick={() => setActiveTab("search")}
            className={`relative flex-1 py-2.5 text-center text-sm font-medium ${
              activeTab === "search" ? "text-[#191414]" : "text-[#a7a7a7]"
            }`}
          >
            テキスト検索
            {activeTab === "search" && <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-[#1DB954]" />}
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`relative flex-1 py-2.5 text-center text-sm font-medium ${
              activeTab === "video" ? "text-[#191414]" : "text-[#a7a7a7]"
            }`}
          >
            動画から探す
            {activeTab === "video" && <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full bg-[#1DB954]" />}
          </button>
        </div>
      </header>

      {/* ===== MAIN ===== */}
      <main className="flex-1">
        <div className="mx-auto max-w-[1400px] px-6 py-6">

          {showHome && (
            <>
              {/* Hero Banner */}
              <section className="mb-8 overflow-hidden rounded-2xl">
                <Image
                  src="/sfx_banner.png"
                  alt="効果音ドットコム"
                  width={1400}
                  height={470}
                  className="w-full object-cover"
                  priority
                />
              </section>

              {/* AI Search Card */}
              <section className="mb-8">
                <div className="rounded-2xl bg-gradient-to-br from-[#191414] to-[#333] p-6 text-white">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1DB954]">
                      <Bot className="h-4 w-4" />
                    </div>
                    <h2 className="text-lg font-bold">AI検索</h2>
                    <span className="rounded-full bg-[#1DB954] px-2 py-0.5 text-[10px] font-bold">NEW</span>
                  </div>
                  <p className="mb-4 text-sm text-[#a7a7a7]">
                    擬音語やイメージで効果音を検索。「ポンって感じの音ない？」もOK。
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {AI_EXAMPLE_QUERIES.map((example) => (
                      <button
                        key={example}
                        onClick={() => handleAiExampleClick(example)}
                        className="rounded-full border border-[#535353] px-3 py-1.5 text-[12px] text-[#a7a7a7] transition-all hover:border-[#1DB954] hover:bg-[#1DB954]/10 hover:text-white"
                      >
                        &ldquo;{example}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Categories */}
              <section className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[#191414]">カテゴリから探す</h2>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {SOUND_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="group flex shrink-0 flex-col items-center gap-2 transition-transform hover:scale-105 active:scale-95"
                      style={{ width: 80 }}
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5f5f5] text-2xl shadow-sm transition-shadow group-hover:shadow-md">
                        {CATEGORY_ICONS[cat.id] || "🔊"}
                      </div>
                      <span className="text-[11px] font-medium text-[#535353]">{cat.labelJa}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Popular sounds */}
              <section className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[#191414]">人気の効果音</h2>
                </div>
                <SearchResults results={popularSounds} isLoading={false} />
              </section>

              {/* Source cards */}
              <section className="mb-8">
                <h2 className="mb-4 text-xl font-bold text-[#191414]">対応サイト</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {([
                    { key: "freesound" as SourceSite, url: "https://freesound.org", desc: "世界最大のCC音源コミュニティ。50万以上の効果音。", color: "#FF6B35" },
                    { key: "soundeffect-lab" as SourceSite, url: "https://soundeffect-lab.info", desc: "日本の定番フリー効果音サイト。商用利用可。", color: "#1DB954" },
                    { key: "otologic" as SourceSite, url: "https://otologic.jp", desc: "高品質なフリー音源を提供する日本のサイト。", color: "#4A90D9" },
                    { key: "maou" as SourceSite, url: "https://maou.audio", desc: "ゲーム・動画向けフリー素材。クレジット不要。", color: "#9B59B6" },
                  ]).map(({ key, url, desc, color }) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl bg-[#f5f5f5] p-5 transition-all hover:shadow-lg hover:scale-[1.02]"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
                        <span className="text-sm font-bold text-[#191414]">{SOURCE_LABELS[key]}</span>
                        <ChevronRight className="ml-auto h-4 w-4 text-[#a7a7a7] opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <p className="text-xs leading-relaxed text-[#535353]">{desc}</p>
                    </a>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Video tab */}
          {activeTab === "video" && (
            <div className="space-y-4">
              <VideoUpload onFileSelected={handleVideoFile} isAnalyzing={isAnalyzing} />
              {videoFile && analysis && (
                <WaveformViewer
                  file={videoFile}
                  segments={analysis.segments}
                  onSegmentClick={handleSegmentClick}
                />
              )}
              {selectedSegment && (
                <div className="rounded-xl bg-[#f5f5f5] p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS[selectedSegment.category] || "🔊"}</span>
                    <div>
                      <p className="text-sm font-bold text-[#191414]">{selectedSegment.categoryJa}</p>
                      <p className="text-xs text-[#a7a7a7]">信頼度 {(selectedSegment.confidence * 100).toFixed(0)}%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search Results */}
          {activeTab === "search" && hasSearched && (
            <div>
              {/* AI interpretation */}
              {aiInterpretation && (
                <div className="mb-4 flex items-start gap-3 rounded-xl bg-[#f0faf4] p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1DB954]">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#191414]">AIが解釈しました</p>
                    <p className="mt-0.5 text-xs text-[#535353]">{aiInterpretation}</p>
                    {aiKeywords.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {aiKeywords.map((kw) => (
                          <span key={kw} className="rounded-full bg-[#1DB954]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1DB954]">
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {results.length > 0 && (
                <h2 className="mb-4 text-xl font-bold text-[#191414]">
                  「{query}」の検索結果 <span className="text-base font-normal text-[#a7a7a7]">{results.length}件</span>
                </h2>
              )}
              {results.length === 0 && !isSearching && (
                <div className="py-16 text-center">
                  <p className="text-sm text-[#a7a7a7]">「{query}」に一致する効果音が見つかりませんでした</p>
                  <button onClick={goHome} className="mt-4 rounded-full bg-[#191414] px-6 py-2 text-sm font-semibold text-white hover:bg-[#333]">
                    トップに戻る
                  </button>
                </div>
              )}
              <SearchResults results={results} isLoading={isSearching} />
            </div>
          )}
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-[#e5e5e5] bg-white">
        <div className="mx-auto max-w-[1400px] px-6 py-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <Image src="/sfx_icon_simple.png" alt="" width={28} height={28} className="rounded-lg" />
                <span className="text-base font-bold text-[#191414]">
                  効果音<span className="text-[#1DB954]">.com</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#a7a7a7]">
                複数の効果音サイトを横断検索。動画から効果音を自動特定して、ぴったりの素材を見つけよう。
              </p>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#a7a7a7]">対応サイト</h3>
              <ul className="space-y-2">
                <li><a href="https://freesound.org" target="_blank" rel="noopener noreferrer" className="text-sm text-[#535353] hover:text-[#191414]">Freesound</a></li>
                <li><a href="https://soundeffect-lab.info" target="_blank" rel="noopener noreferrer" className="text-sm text-[#535353] hover:text-[#191414]">効果音ラボ</a></li>
                <li><a href="https://otologic.jp" target="_blank" rel="noopener noreferrer" className="text-sm text-[#535353] hover:text-[#191414]">OtoLogic</a></li>
                <li><a href="https://maou.audio" target="_blank" rel="noopener noreferrer" className="text-sm text-[#535353] hover:text-[#191414]">魔王魂</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#a7a7a7]">使い方</h3>
              <ul className="space-y-2">
                <li><span className="text-sm text-[#535353]">テキストで効果音を検索</span></li>
                <li><span className="text-sm text-[#535353]">AI検索で擬音から探す</span></li>
                <li><span className="text-sm text-[#535353]">動画をアップロードして解析</span></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#a7a7a7]">ご利用について</h3>
              <ul className="space-y-2">
                <li><span className="text-sm text-[#535353]">各素材のライセンスは提供元に準じます</span></li>
                <li><span className="text-sm text-[#535353]">商用利用時は各サイトの規約をご確認ください</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-[#e5e5e5] pt-6">
            <p className="text-center text-xs text-[#a7a7a7]">
              &copy; 2025 効果音ドットコム — Freesound / 効果音ラボ / OtoLogic / 魔王魂 を横断検索
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
