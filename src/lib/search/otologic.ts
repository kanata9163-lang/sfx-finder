import { SoundResult } from "./types";

const CATEGORIES: Record<string, { tag: string; sounds: { name: string; id: string }[] }> = {
  "UI・システム": {
    tag: "ui",
    sounds: [
      { name: "決定音1（シンプル）", id: "decision-simple" },
      { name: "決定音2（ポップ）", id: "decision-pop" },
      { name: "決定音3（重厚）", id: "decision-heavy" },
      { name: "キャンセル音1", id: "cancel1" },
      { name: "キャンセル音2", id: "cancel2" },
      { name: "アラート1", id: "alert1" },
      { name: "アラート2（警告）", id: "alert-warning" },
      { name: "通知音1", id: "notification1" },
      { name: "通知音2（メッセージ）", id: "notification-msg" },
      { name: "コイン・お金1", id: "coin1" },
      { name: "コイン・お金2（チャリン）", id: "coin2" },
      { name: "ジングル（成功）", id: "jingle-success" },
      { name: "ジングル（失敗）", id: "jingle-fail" },
      { name: "ジングル（ファンファーレ）", id: "jingle-fanfare" },
      { name: "クリック音1（マウス）", id: "click-mouse" },
      { name: "クリック音2（タッチ）", id: "click-touch" },
      { name: "ポップアップ表示", id: "popup-show" },
      { name: "ポップアップ閉じる", id: "popup-close" },
      { name: "タブ切り替え", id: "tab-switch" },
      { name: "エラー音", id: "error" },
      { name: "完了音", id: "complete" },
    ],
  },
  "環境音": {
    tag: "ambient",
    sounds: [
      { name: "雨の音1（穏やか）", id: "rain-calm" },
      { name: "雨の音2（激しい）", id: "rain-heavy" },
      { name: "雨の音3（室内）", id: "rain-indoor" },
      { name: "森の環境音1（朝）", id: "forest-morning" },
      { name: "森の環境音2（夜）", id: "forest-night" },
      { name: "街の環境音1（昼間）", id: "city-day" },
      { name: "街の環境音2（夜）", id: "city-night" },
      { name: "街の環境音3（雑踏）", id: "city-crowd" },
      { name: "海・波の音1", id: "ocean1" },
      { name: "海・波の音2（砂浜）", id: "ocean-beach" },
      { name: "風の音1（そよ風）", id: "wind-gentle" },
      { name: "風の音2（強い風）", id: "wind-strong" },
      { name: "風の音3（吹雪）", id: "wind-blizzard" },
      { name: "カフェの環境音", id: "cafe" },
      { name: "オフィスの環境音", id: "office" },
      { name: "公園の環境音", id: "park" },
      { name: "川のせせらぎ", id: "river" },
      { name: "焚き火の音", id: "campfire" },
      { name: "虫の声（夏）", id: "insects-summer" },
      { name: "虫の声（秋）", id: "insects-autumn" },
    ],
  },
  "効果音": {
    tag: "sfx",
    sounds: [
      { name: "爆発音1（小）", id: "explosion-small" },
      { name: "爆発音2（大）", id: "explosion-large" },
      { name: "爆発音3（SF）", id: "explosion-sf" },
      { name: "衝撃音1", id: "impact1" },
      { name: "衝撃音2（重い）", id: "impact-heavy" },
      { name: "衝撃音3（金属）", id: "impact-metal" },
      { name: "魔法1（攻撃系）", id: "magic-attack" },
      { name: "魔法2（回復系）", id: "magic-heal" },
      { name: "魔法3（強化系）", id: "magic-buff" },
      { name: "魔法4（召喚系）", id: "magic-summon" },
      { name: "SF・ビーム", id: "sf-beam" },
      { name: "SF・レーザー", id: "sf-laser" },
      { name: "SF・シールド", id: "sf-shield" },
      { name: "SF・ワープ", id: "sf-warp" },
      { name: "ホラー（不穏）", id: "horror-eerie" },
      { name: "ホラー（ジャンプスケア）", id: "horror-jump" },
      { name: "コミカル1（ずっこけ）", id: "comical-fall" },
      { name: "コミカル2（ボヨン）", id: "comical-boing" },
      { name: "トランジション（スウッシュ）", id: "transition-swoosh" },
    ],
  },
  "生活音": {
    tag: "life",
    sounds: [
      { name: "ドアの音1（開く）", id: "door-open" },
      { name: "ドアの音2（閉じる）", id: "door-close" },
      { name: "ドアの音3（ノック）", id: "door-knock" },
      { name: "ドアの音4（きしむ）", id: "door-creak" },
      { name: "足音1（室内）", id: "footstep-indoor" },
      { name: "足音2（外）", id: "footstep-outdoor" },
      { name: "足音3（ハイヒール）", id: "footstep-heels" },
      { name: "水の音1（蛇口）", id: "water-faucet" },
      { name: "水の音2（シャワー）", id: "water-shower" },
      { name: "水の音3（水滴）", id: "water-drip" },
      { name: "食事の音（咀嚼）", id: "eating-chew" },
      { name: "紙をめくる", id: "paper-flip" },
      { name: "紙を丸める", id: "paper-crumple" },
      { name: "タイピング", id: "typing" },
      { name: "椅子を引く", id: "chair-pull" },
      { name: "窓を開ける", id: "window-open" },
      { name: "掃除機", id: "vacuum" },
    ],
  },
  "楽器・音楽": {
    tag: "music",
    sounds: [
      { name: "ピアノ（単音）", id: "piano-note" },
      { name: "ピアノ（和音）", id: "piano-chord" },
      { name: "ギター（コード）", id: "guitar-chord" },
      { name: "ドラム（4ビート）", id: "drum-4beat" },
      { name: "ベル（チーン）", id: "bell-ding" },
      { name: "チャイム", id: "chime" },
      { name: "ハープ", id: "harp" },
      { name: "オルゴール", id: "music-box" },
      { name: "和楽器（琴）", id: "koto" },
      { name: "和楽器（太鼓）", id: "taiko" },
      { name: "木琴", id: "xylophone" },
    ],
  },
};

const KEYWORD_MAP: Record<string, string[]> = {
  click: ["UI・システム"], button: ["UI・システム"], ui: ["UI・システム"],
  decision: ["UI・システム"], cancel: ["UI・システム"], alert: ["UI・システム"],
  coin: ["UI・システム"], notification: ["UI・システム"], error: ["UI・システム"],
  complete: ["UI・システム"], jingle: ["UI・システム"],
  rain: ["環境音"], forest: ["環境音"], city: ["環境音"], ambient: ["環境音"],
  ocean: ["環境音"], wind: ["環境音"], cafe: ["環境音"], river: ["環境音"],
  campfire: ["環境音"], insect: ["環境音"], park: ["環境音"],
  explosion: ["効果音"], impact: ["効果音"], magic: ["効果音"],
  horror: ["効果音"], punch: ["効果音"], hit: ["効果音"], beam: ["効果音"],
  laser: ["効果音"], comic: ["効果音"], transition: ["効果音"], sf: ["効果音"],
  door: ["生活音"], footstep: ["生活音"], water: ["生活音", "環境音"],
  walk: ["生活音"], eat: ["生活音"], paper: ["生活音"], typing: ["生活音"],
  vacuum: ["生活音"],
  piano: ["楽器・音楽"], guitar: ["楽器・音楽"], drum: ["楽器・音楽"],
  bell: ["楽器・音楽"], chime: ["楽器・音楽"], harp: ["楽器・音楽"],
  music: ["楽器・音楽"], instrument: ["楽器・音楽"],
  "決定": ["UI・システム"], "クリック": ["UI・システム"], "ボタン": ["UI・システム"],
  "通知": ["UI・システム"], "アラート": ["UI・システム"], "コイン": ["UI・システム"],
  "エラー": ["UI・システム"], "完了": ["UI・システム"],
  "雨": ["環境音"], "森": ["環境音"], "街": ["環境音"], "海": ["環境音"],
  "風": ["環境音"], "カフェ": ["環境音"], "川": ["環境音"], "焚き火": ["環境音"],
  "虫": ["環境音"],
  "爆発": ["効果音"], "衝撃": ["効果音"], "魔法": ["効果音"], "ホラー": ["効果音"],
  "コミカル": ["効果音"], "レーザー": ["効果音"], "ビーム": ["効果音"],
  "ドア": ["生活音"], "足音": ["生活音"], "水": ["生活音", "環境音"],
  "食事": ["生活音"], "紙": ["生活音"], "掃除": ["生活音"],
  "ピアノ": ["楽器・音楽"], "ギター": ["楽器・音楽"], "ドラム": ["楽器・音楽"],
  "ベル": ["楽器・音楽"], "チャイム": ["楽器・音楽"], "音楽": ["楽器・音楽"],
  "琴": ["楽器・音楽"], "太鼓": ["楽器・音楽"], "オルゴール": ["楽器・音楽"],
};

export async function searchOtologic(
  query: string,
  limit: number = 10
): Promise<SoundResult[]> {
  const queryLower = query.toLowerCase();
  const matchedCategories = new Set<string>();

  for (const [keyword, cats] of Object.entries(KEYWORD_MAP)) {
    if (queryLower.includes(keyword.toLowerCase()) || query.includes(keyword)) {
      cats.forEach((c) => matchedCategories.add(c));
    }
  }

  if (matchedCategories.size === 0) {
    for (const [catName, cat] of Object.entries(CATEGORIES)) {
      for (const sound of cat.sounds) {
        if (sound.name.includes(query) || sound.id.includes(queryLower)) {
          matchedCategories.add(catName);
        }
      }
    }
  }

  if (matchedCategories.size === 0) {
    Object.keys(CATEGORIES).forEach((c) => matchedCategories.add(c));
  }

  const exactMatches: SoundResult[] = [];
  const otherResults: SoundResult[] = [];

  for (const catName of matchedCategories) {
    const cat = CATEGORIES[catName];
    if (!cat) continue;

    for (const sound of cat.sounds) {
      const result: SoundResult = {
        id: `otologic-${cat.tag}-${sound.id}`,
        title: sound.name,
        description: `OtoLogic「${catName}」カテゴリ`,
        source: "otologic",
        sourceUrl: `https://otologic.jp/free/se/${sound.id}.html`,
        tags: [catName, ...sound.name.split(/[（）\s]+/).filter(Boolean)],
        license: "フリー（クレジット表記推奨）",
      };

      const nameMatch =
        sound.name.includes(query) ||
        queryLower.split(/\s+/).some((w) =>
          sound.name.toLowerCase().includes(w) || sound.id.includes(w)
        );

      if (nameMatch) {
        exactMatches.push(result);
      } else {
        otherResults.push(result);
      }
    }
  }

  return [...exactMatches, ...otherResults].slice(0, limit);
}
