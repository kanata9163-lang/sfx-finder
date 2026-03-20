export interface SoundResult {
  id: string;
  title: string;
  description: string;
  source: SourceSite;
  sourceUrl: string;
  previewUrl?: string;
  downloadUrl?: string;
  duration?: number;
  tags: string[];
  license?: string;
}

export type SourceSite = "freesound" | "soundeffect-lab" | "otologic" | "maou";

export const SOURCE_LABELS: Record<SourceSite, string> = {
  freesound: "Freesound",
  "soundeffect-lab": "効果音ラボ",
  otologic: "OtoLogic",
  maou: "魔王魂",
};

export const SOURCE_URLS: Record<SourceSite, string> = {
  freesound: "https://freesound.org",
  "soundeffect-lab": "https://soundeffect-lab.info",
  otologic: "https://otologic.jp",
  maou: "https://maou.audio",
};

export interface SearchParams {
  query: string;
  sources?: SourceSite[];
  limit?: number;
}

export interface SearchResponse {
  results: SoundResult[];
  errors?: { source: SourceSite; message: string }[];
}

export interface SoundCategory {
  id: string;
  label: string;
  labelJa: string;
  keywords: string[];
  keywordsJa: string[];
}

export const SOUND_CATEGORIES: SoundCategory[] = [
  {
    id: "impact",
    label: "Impact / Explosion",
    labelJa: "衝撃・爆発",
    keywords: ["impact", "explosion", "crash", "bang", "hit", "punch", "boom"],
    keywordsJa: ["衝撃", "爆発", "打撃", "パンチ", "ドカン"],
  },
  {
    id: "footstep",
    label: "Footstep",
    labelJa: "足音",
    keywords: ["footstep", "walk", "step", "run", "walking"],
    keywordsJa: ["足音", "歩く", "走る"],
  },
  {
    id: "door",
    label: "Door",
    labelJa: "ドア",
    keywords: ["door", "open", "close", "knock", "creak"],
    keywordsJa: ["ドア", "扉", "ノック", "開く", "閉める"],
  },
  {
    id: "water",
    label: "Water",
    labelJa: "水",
    keywords: ["water", "splash", "rain", "drip", "wave", "ocean"],
    keywordsJa: ["水", "雨", "波", "海", "しずく"],
  },
  {
    id: "ui",
    label: "UI / Click",
    labelJa: "UI・クリック音",
    keywords: ["click", "beep", "ui", "button", "notification", "alert", "pop"],
    keywordsJa: ["クリック", "決定", "キャンセル", "通知", "ボタン"],
  },
  {
    id: "ambient",
    label: "Ambient",
    labelJa: "環境音",
    keywords: ["ambient", "background", "atmosphere", "wind", "forest", "city"],
    keywordsJa: ["環境音", "雰囲気", "風", "森", "街"],
  },
  {
    id: "mechanical",
    label: "Mechanical",
    labelJa: "機械",
    keywords: ["machine", "mechanical", "engine", "gear", "motor", "robot"],
    keywordsJa: ["機械", "エンジン", "ロボット", "モーター"],
  },
  {
    id: "nature",
    label: "Nature",
    labelJa: "自然",
    keywords: ["nature", "bird", "thunder", "animal", "insect", "wind"],
    keywordsJa: ["自然", "鳥", "雷", "動物", "虫", "風"],
  },
  {
    id: "voice",
    label: "Voice / Vocal",
    labelJa: "声・ボイス",
    keywords: ["voice", "vocal", "scream", "laugh", "crowd", "cheer"],
    keywordsJa: ["声", "ボイス", "叫び", "笑い", "歓声"],
  },
  {
    id: "music",
    label: "Musical",
    labelJa: "楽器・音楽",
    keywords: ["music", "piano", "guitar", "drum", "trumpet", "bell", "chime"],
    keywordsJa: ["音楽", "ピアノ", "ギター", "ドラム", "ベル", "チャイム"],
  },
];
