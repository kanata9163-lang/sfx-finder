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
    labelJa: "爆発・衝撃",
    keywords: ["impact", "explosion", "crash", "bang", "boom"],
    keywordsJa: ["爆発", "衝撃", "ドカン", "轟音"],
  },
  {
    id: "punch",
    label: "Punch / Hit",
    labelJa: "打撃・パンチ",
    keywords: ["punch", "hit", "slap", "kick", "strike"],
    keywordsJa: ["パンチ", "打撃", "キック", "殴る"],
  },
  {
    id: "glass",
    label: "Glass / Break",
    labelJa: "ガラス・破壊",
    keywords: ["glass", "break", "shatter", "crack", "smash"],
    keywordsJa: ["ガラス", "破壊", "割れる", "壊れる"],
  },
  {
    id: "ui_click",
    label: "Click / Tap",
    labelJa: "クリック・タップ",
    keywords: ["click", "tap", "beep", "pop"],
    keywordsJa: ["クリック", "タップ", "ポップ"],
  },
  {
    id: "decision",
    label: "Decision / Notification",
    labelJa: "決定・通知音",
    keywords: ["decision", "confirm", "notification", "alert", "ui"],
    keywordsJa: ["決定", "通知", "確認", "ボタン"],
  },
  {
    id: "cancel",
    label: "Cancel / Error",
    labelJa: "キャンセル・エラー",
    keywords: ["cancel", "error", "wrong", "deny"],
    keywordsJa: ["キャンセル", "エラー", "不正解", "拒否"],
  },
  {
    id: "jingle",
    label: "Jingle / Fanfare",
    labelJa: "ジングル・ファンファーレ",
    keywords: ["jingle", "fanfare", "levelup", "victory", "success"],
    keywordsJa: ["ジングル", "ファンファーレ", "レベルアップ", "勝利"],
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
    labelJa: "ドア・扉",
    keywords: ["door", "open", "close", "knock", "creak"],
    keywordsJa: ["ドア", "扉", "ノック", "開く", "閉める"],
  },
  {
    id: "water_splash",
    label: "Water Splash",
    labelJa: "水しぶき・水音",
    keywords: ["water", "splash", "drip", "pour"],
    keywordsJa: ["水", "しずく", "水しぶき", "注ぐ"],
  },
  {
    id: "rain",
    label: "Rain",
    labelJa: "雨",
    keywords: ["rain", "drizzle", "downpour"],
    keywordsJa: ["雨", "小雨", "大雨"],
  },
  {
    id: "wind",
    label: "Wind",
    labelJa: "風",
    keywords: ["wind", "breeze", "gust", "storm"],
    keywordsJa: ["風", "そよ風", "強風", "嵐"],
  },
  {
    id: "thunder",
    label: "Thunder",
    labelJa: "雷",
    keywords: ["thunder", "lightning", "storm"],
    keywordsJa: ["雷", "雷鳴", "稲妻"],
  },
  {
    id: "animal",
    label: "Animal / Bird",
    labelJa: "動物・鳥",
    keywords: ["animal", "bird", "dog", "cat", "bark", "chirp"],
    keywordsJa: ["動物", "鳥", "犬", "猫", "鳴き声"],
  },
  {
    id: "ambient",
    label: "Ambient",
    labelJa: "環境音",
    keywords: ["ambient", "background", "atmosphere", "forest", "city"],
    keywordsJa: ["環境音", "雰囲気", "森", "街"],
  },
  {
    id: "voice",
    label: "Voice / Vocal",
    labelJa: "声・ボイス",
    keywords: ["voice", "vocal", "scream", "laugh", "crowd", "cheer"],
    keywordsJa: ["声", "ボイス", "叫び", "笑い", "歓声"],
  },
  {
    id: "engine",
    label: "Engine / Motor",
    labelJa: "エンジン・モーター",
    keywords: ["engine", "motor", "car", "machine", "mechanical"],
    keywordsJa: ["エンジン", "モーター", "車", "機械"],
  },
  {
    id: "typing",
    label: "Typing / Keyboard",
    labelJa: "タイピング・キー",
    keywords: ["typing", "keyboard", "key", "type"],
    keywordsJa: ["タイピング", "キーボード", "打鍵"],
  },
  {
    id: "music",
    label: "Musical",
    labelJa: "楽器・音楽",
    keywords: ["music", "piano", "guitar", "drum", "trumpet"],
    keywordsJa: ["音楽", "ピアノ", "ギター", "ドラム"],
  },
  {
    id: "bell",
    label: "Bell / Chime",
    labelJa: "ベル・チャイム",
    keywords: ["bell", "chime", "ring", "ding"],
    keywordsJa: ["ベル", "チャイム", "鐘", "鈴"],
  },
  {
    id: "magic",
    label: "Magic / Sparkle",
    labelJa: "魔法・キラキラ",
    keywords: ["magic", "sparkle", "spell", "fantasy", "shimmer"],
    keywordsJa: ["魔法", "キラキラ", "呪文", "ファンタジー"],
  },
  {
    id: "horror",
    label: "Horror / Eerie",
    labelJa: "ホラー・不穏",
    keywords: ["horror", "eerie", "creepy", "dark", "scary"],
    keywordsJa: ["ホラー", "不気味", "不穏", "恐怖"],
  },
];
