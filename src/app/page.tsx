"use client";

import { useState, useCallback, useEffect } from "react";
import { Search, Film, Volume2, Headphones, HelpCircle, FileText, Sparkles, Bot } from "lucide-react";
import { Logo, LogoText } from "@/components/logo";
import { VideoUpload } from "@/components/video-upload";
import { WaveformViewer } from "@/components/waveform-viewer";
import { SearchResults } from "@/components/search-results";
import { analyzeAudioFromVideo, AudioSegment, AnalysisResult } from "@/lib/audio-analyzer";
import { SoundResult, SOUND_CATEGORIES, SOURCE_LABELS, SourceSite } from "@/lib/search/types";
import { getPopularSounds } from "@/lib/search/popular";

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

  // Load popular sounds on mount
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

  const showHome = activeTab === "search" && !hasSearched && !isSearching;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-30 border-b border-[#e8e8e8] bg-white">
        {/* Top bar */}
        <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-4 px-4 md:h-16 md:px-6">
          <button onClick={() => { setResults([]); setHasSearched(false); setQuery(""); setAiInterpretation(null); }} className="flex items-center gap-2">
            <Logo size={28} />
            <LogoText />
          </button>

          {/* Search bar - desktop */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSearch(query); }}
            className="relative mx-4 hidden flex-1 md:block"
            style={{ maxWidth: 560 }}
          >
            {aiMode ? (
              <Sparkles className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF0211]" />
            ) : (
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
            )}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={aiMode ? "擬音やイメージで探す（例：ポンって感じの音）" : "効果音を探す"}
              className={`h-9 w-full rounded border pl-9 pr-28 text-sm text-[#333] outline-none placeholder:text-[#b0b0b0] ${
                aiMode
                  ? "border-[#FF0211] bg-[#FFF8F8] focus:border-[#FF0211]"
                  : "border-[#e8e8e8] bg-[#f7f7f7] focus:border-[#FF0211]"
              }`}
            />
            <div className="absolute right-0 top-0 flex h-9">
              <button
                type="button"
                onClick={() => setAiMode(!aiMode)}
                className={`flex items-center gap-1 px-2 text-[10px] font-bold transition-colors ${
                  aiMode ? "text-[#FF0211]" : "text-[#b0b0b0] hover:text-[#FF0211]"
                }`}
                title="AI検索モード"
              >
                <Bot className="h-3.5 w-3.5" />
                AI
              </button>
              <button
                type="submit"
                disabled={isSearching}
                className="h-9 rounded-r bg-[#FF0211] px-4 text-xs font-bold text-white transition-colors hover:bg-[#E5000F] disabled:opacity-30"
              >
                検索
              </button>
            </div>
          </form>

          {/* Source badges */}
          <div className="ml-auto hidden items-center gap-2 lg:flex">
            {(Object.keys(SOURCE_LABELS) as SourceSite[]).map((key) => (
              <span key={key} className="rounded border border-[#e8e8e8] px-2 py-0.5 text-[10px] text-[#757575]">
                {SOURCE_LABELS[key]}
              </span>
            ))}
          </div>
        </div>

        {/* Search bar - mobile */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSearch(query); }}
          className="px-4 pb-3 md:hidden"
        >
          <div className="relative">
            {aiMode ? (
              <Sparkles className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FF0211]" />
            ) : (
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
            )}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={aiMode ? "擬音やイメージで探す" : "効果音を探す"}
              className={`h-9 w-full rounded border pl-9 pr-28 text-sm text-[#333] outline-none placeholder:text-[#b0b0b0] ${
                aiMode
                  ? "border-[#FF0211] bg-[#FFF8F8]"
                  : "border-[#e8e8e8] bg-[#f7f7f7] focus:border-[#FF0211]"
              }`}
            />
            <div className="absolute right-0 top-0 flex h-9">
              <button
                type="button"
                onClick={() => setAiMode(!aiMode)}
                className={`flex items-center gap-1 px-2 text-[10px] font-bold transition-colors ${
                  aiMode ? "text-[#FF0211]" : "text-[#b0b0b0] hover:text-[#FF0211]"
                }`}
              >
                <Bot className="h-3.5 w-3.5" />
                AI
              </button>
              <button
                type="submit"
                disabled={isSearching}
                className="h-9 rounded-r bg-[#FF0211] px-4 text-xs font-bold text-white transition-colors hover:bg-[#E5000F] disabled:opacity-30"
              >
                検索
              </button>
            </div>
          </div>
        </form>

        {/* Tab navigation */}
        <div className="mx-auto flex max-w-[1280px] px-4 md:px-6">
          <button
            onClick={() => setActiveTab("search")}
            className={`relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "search" ? "text-[#FF0211]" : "text-[#757575] hover:text-[#333]"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            テキストで探す
            {activeTab === "search" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF0211]" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "video" ? "text-[#FF0211]" : "text-[#757575] hover:text-[#333]"
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            動画から探す
            {activeTab === "video" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF0211]" />
            )}
          </button>
        </div>
      </header>

      {/* ===== MAIN ===== */}
      <main className="flex-1 bg-[#f7f7f7]">
        <div className="mx-auto max-w-[1280px] px-4 py-6 md:px-6">

          {/* Home state - search tab with no search */}
          {showHome && (
            <>
              {/* AI Search Promo */}
              <section className="mb-6 rounded-xl bg-gradient-to-r from-[#FF0211] to-[#FF4D5A] p-5 text-white shadow-md">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  <h2 className="text-base font-bold">AI検索 — 擬音・イメージで探せる</h2>
                </div>
                <p className="mb-4 text-xs opacity-90">
                  「ポンって感じの音」「ドカーンみたいな爆発」など、擬音語や感覚的な表現で効果音を検索できます。
                </p>
                <div className="flex flex-wrap gap-2">
                  {AI_EXAMPLE_QUERIES.slice(0, 4).map((example) => (
                    <button
                      key={example}
                      onClick={() => handleAiExampleClick(example)}
                      className="rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-medium backdrop-blur-sm transition-colors hover:bg-white/30"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </section>

              {/* Category horizontal scroll */}
              <section className="mb-6">
                <h2 className="mb-3 text-base font-bold text-[#333]">カテゴリから探す</h2>
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {SOUND_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="flex shrink-0 flex-col items-center gap-1.5 transition-opacity hover:opacity-70 active:opacity-50"
                      style={{ width: 80 }}
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-xl shadow-sm ring-1 ring-[#e8e8e8]">
                        {CATEGORY_ICONS[cat.id] || "🔊"}
                      </div>
                      <span className="text-[11px] font-medium text-[#333]">{cat.labelJa}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Popular sounds */}
              <section className="mb-6">
                <h2 className="mb-3 text-base font-bold text-[#333]">人気の効果音</h2>
                <SearchResults results={popularSounds} isLoading={false} />
              </section>

              {/* Source info cards */}
              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(Object.entries(SOURCE_LABELS) as [SourceSite, string][]).map(([key, label]) => (
                  <div key={key} className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#e8e8e8]">
                    <div className="mb-2 flex items-center gap-2">
                      <Volume2 className="h-4 w-4 text-[#FF0211]" />
                      <span className="text-sm font-bold text-[#333]">{label}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#757575]">
                      {key === "freesound" && "世界最大のCC音源コミュニティ。50万以上の効果音。"}
                      {key === "soundeffect-lab" && "日本の定番フリー効果音サイト。商用利用可。"}
                      {key === "otologic" && "高品質なフリー音源を提供する日本のサイト。"}
                      {key === "maou" && "ゲーム・動画向けフリー素材。クレジット不要。"}
                    </p>
                  </div>
                ))}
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
                <div className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-[#e8e8e8]">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{CATEGORY_ICONS[selectedSegment.category] || "🔊"}</span>
                    <div>
                      <p className="text-sm font-bold text-[#333]">{selectedSegment.categoryJa}</p>
                      <p className="text-xs text-[#757575]">
                        信頼度 {(selectedSegment.confidence * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search Results */}
          {activeTab === "search" && hasSearched && (
            <div className="mt-2">
              {/* AI interpretation banner */}
              {aiInterpretation && (
                <div className="mb-4 flex items-start gap-2 rounded-lg border border-[#FFD6D8] bg-[#FFF8F8] p-3">
                  <Bot className="mt-0.5 h-4 w-4 shrink-0 text-[#FF0211]" />
                  <div>
                    <p className="text-xs font-bold text-[#333]">AI検索</p>
                    <p className="text-[11px] text-[#757575]">{aiInterpretation}</p>
                    {aiKeywords.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {aiKeywords.map((kw) => (
                          <span key={kw} className="rounded bg-[#FF0211]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#FF0211]">
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {results.length > 0 && (
                <h2 className="mb-3 text-base font-bold text-[#333]">
                  「{query}」の検索結果 <span className="font-normal text-[#757575]">{results.length}件</span>
                </h2>
              )}
              <SearchResults results={results} isLoading={isSearching} />
            </div>
          )}
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-[#e8e8e8] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-8 md:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Logo size={24} />
                <LogoText />
              </div>
              <p className="text-xs leading-relaxed text-[#757575]">
                複数の効果音サイトを横断検索。動画から効果音を自動特定して、ぴったりの素材を見つけよう。
              </p>
            </div>
            <div>
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#333]">
                <Headphones className="h-3.5 w-3.5" />
                対応サイト
              </h3>
              <ul className="space-y-2">
                <li><a href="https://freesound.org" target="_blank" rel="noopener noreferrer" className="text-xs text-[#757575] transition-colors hover:text-[#FF0211]">Freesound</a></li>
                <li><a href="https://soundeffect-lab.info" target="_blank" rel="noopener noreferrer" className="text-xs text-[#757575] transition-colors hover:text-[#FF0211]">効果音ラボ</a></li>
                <li><a href="https://otologic.jp" target="_blank" rel="noopener noreferrer" className="text-xs text-[#757575] transition-colors hover:text-[#FF0211]">OtoLogic</a></li>
                <li><a href="https://maou.audio" target="_blank" rel="noopener noreferrer" className="text-xs text-[#757575] transition-colors hover:text-[#FF0211]">魔王魂</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#333]">
                <HelpCircle className="h-3.5 w-3.5" />
                使い方
              </h3>
              <ul className="space-y-2">
                <li><span className="text-xs text-[#757575]">テキストで効果音を検索</span></li>
                <li><span className="text-xs text-[#757575]">AI検索で擬音・イメージから探す</span></li>
                <li><span className="text-xs text-[#757575]">動画をアップロードして解析</span></li>
                <li><span className="text-xs text-[#757575]">検出された音を元に検索</span></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#333]">
                <FileText className="h-3.5 w-3.5" />
                ご利用について
              </h3>
              <ul className="space-y-2">
                <li><span className="text-xs text-[#757575]">各素材のライセンスは提供元に準じます</span></li>
                <li><span className="text-xs text-[#757575]">商用利用時は各サイトの規約をご確認ください</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-[#e8e8e8] pt-4">
            <p className="text-center text-[11px] text-[#b0b0b0]">
              &copy; 2025 効果音ドットコム — Freesound / 効果音ラボ / OtoLogic / 魔王魂 を横断検索
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
