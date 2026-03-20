import { SoundResult } from "./types";

const CATEGORIES: Record<string, { path: string; sounds: { name: string; id: string; desc: string }[] }> = {
  "戦闘・打撃": {
    path: "se-battle",
    sounds: [
      { name: "パンチ1（軽い）", id: "punch-light", desc: "軽いパンチの効果音" },
      { name: "パンチ2（重い）", id: "punch-heavy", desc: "重いパンチ・打撃音" },
      { name: "キック", id: "kick", desc: "蹴りの効果音" },
      { name: "剣で攻撃1", id: "sword-attack1", desc: "剣で斬りつける音" },
      { name: "剣で攻撃2（連撃）", id: "sword-attack2", desc: "剣の連撃" },
      { name: "弓を放つ", id: "bow-shot", desc: "弓矢を射る音" },
      { name: "爆発1", id: "explosion1", desc: "爆発の効果音" },
      { name: "爆発2（大きい）", id: "explosion-big", desc: "大きな爆発" },
      { name: "銃声", id: "gunshot", desc: "銃を撃つ音" },
      { name: "ダメージを受ける", id: "damage", desc: "ダメージを受けた時の音" },
      { name: "回避・かわす", id: "dodge", desc: "攻撃を回避する音" },
      { name: "防御・ガード", id: "guard", desc: "防御する音" },
      { name: "クリティカルヒット", id: "critical", desc: "クリティカルヒットの音" },
    ],
  },
  "魔法・ファンタジー": {
    path: "se-magic",
    sounds: [
      { name: "魔法1（火炎）", id: "magic-fire", desc: "火属性の魔法" },
      { name: "魔法2（氷結）", id: "magic-ice", desc: "氷属性の魔法" },
      { name: "魔法3（雷撃）", id: "magic-thunder", desc: "雷属性の魔法" },
      { name: "魔法4（風）", id: "magic-wind", desc: "風属性の魔法" },
      { name: "魔法5（光）", id: "magic-light", desc: "光・聖属性の魔法" },
      { name: "魔法6（闇）", id: "magic-dark", desc: "闇属性の魔法" },
      { name: "回復魔法1", id: "magic-heal1", desc: "HP回復の魔法" },
      { name: "回復魔法2（全体）", id: "magic-heal-all", desc: "全体回復魔法" },
      { name: "バフ・強化", id: "magic-buff", desc: "ステータス強化の魔法" },
      { name: "デバフ・弱体", id: "magic-debuff", desc: "ステータス弱体の魔法" },
      { name: "召喚", id: "magic-summon", desc: "召喚魔法" },
      { name: "結界・バリア", id: "magic-barrier", desc: "バリアを張る音" },
      { name: "テレポート", id: "teleport", desc: "テレポートの音" },
    ],
  },
  "システム・UI": {
    path: "se-system",
    sounds: [
      { name: "決定1", id: "decide1", desc: "決定音（シンプル）" },
      { name: "決定2（ポップ）", id: "decide-pop", desc: "ポップな決定音" },
      { name: "決定3（重厚）", id: "decide-heavy", desc: "重厚な決定音" },
      { name: "キャンセル1", id: "cancel1", desc: "キャンセル音" },
      { name: "キャンセル2", id: "cancel2", desc: "やわらかいキャンセル音" },
      { name: "カーソル移動", id: "cursor", desc: "カーソル移動音" },
      { name: "メニューを開く", id: "menu-open", desc: "メニュー展開音" },
      { name: "メニューを閉じる", id: "menu-close", desc: "メニュー閉じる音" },
      { name: "セーブ", id: "save", desc: "セーブ完了音" },
      { name: "ロード", id: "load", desc: "ロード音" },
      { name: "レベルアップ", id: "levelup", desc: "レベルアップのファンファーレ" },
      { name: "アイテム取得", id: "item-get", desc: "アイテム入手音" },
      { name: "お金の音", id: "money", desc: "お金・コインの音" },
      { name: "経験値取得", id: "exp-get", desc: "経験値獲得音" },
      { name: "クエストクリア", id: "quest-clear", desc: "クエストクリアのジングル" },
      { name: "ゲームオーバー", id: "gameover", desc: "ゲームオーバーの音" },
    ],
  },
  "環境・自然": {
    path: "se-environment",
    sounds: [
      { name: "風の音（弱い）", id: "wind-weak", desc: "穏やかな風の音" },
      { name: "風の音（強い）", id: "wind-strong", desc: "強い風の音" },
      { name: "雨の音", id: "rain", desc: "雨が降る環境音" },
      { name: "雷鳴", id: "thunder", desc: "雷の音" },
      { name: "波の音", id: "wave", desc: "海の波の音" },
      { name: "川の流れ", id: "river", desc: "川のせせらぎ" },
      { name: "鳥のさえずり", id: "bird", desc: "小鳥のさえずり" },
      { name: "カラスの鳴き声", id: "crow", desc: "カラスが鳴く" },
      { name: "虫の声", id: "insect", desc: "虫の鳴き声" },
      { name: "火が燃える", id: "fire", desc: "炎の音" },
      { name: "森の環境音", id: "forest", desc: "森の中の環境音" },
      { name: "地震の揺れ", id: "earthquake", desc: "地震の音" },
    ],
  },
  "生活・日常": {
    path: "se-daily",
    sounds: [
      { name: "ドアを開ける", id: "door-open", desc: "ドアを開く音" },
      { name: "ドアを閉める", id: "door-close", desc: "ドアを閉じる音" },
      { name: "ドアをノック", id: "door-knock", desc: "ドアをノックする音" },
      { name: "足音（歩く）", id: "walk", desc: "歩く足音" },
      { name: "足音（走る）", id: "run", desc: "走る足音" },
      { name: "水を注ぐ", id: "pour-water", desc: "水を注ぐ音" },
      { name: "食器の音", id: "dish", desc: "お皿やカップの音" },
      { name: "時計の音", id: "clock", desc: "時計のカチカチ音" },
      { name: "電話の着信", id: "phone-ring", desc: "電話が鳴る音" },
      { name: "チャイム", id: "chime", desc: "チャイムの音" },
      { name: "拍手", id: "clap", desc: "拍手の音" },
      { name: "歓声", id: "cheer", desc: "歓声・声援" },
    ],
  },
  "ホラー・ダーク": {
    path: "se-horror",
    sounds: [
      { name: "不気味な雰囲気", id: "eerie", desc: "不穏な雰囲気の音" },
      { name: "心臓の鼓動", id: "heartbeat", desc: "ドクドクという心音" },
      { name: "悲鳴", id: "scream", desc: "恐怖の悲鳴" },
      { name: "足音（ゆっくり）", id: "creepy-walk", desc: "不気味な足音" },
      { name: "ドアが軋む", id: "door-creak", desc: "古いドアが軋む音" },
      { name: "ガラスが割れる", id: "glass-break", desc: "ガラスの割れる音" },
      { name: "鎖の音", id: "chain", desc: "鎖がガチャガチャなる音" },
      { name: "ノイズ・ストレス", id: "noise-stress", desc: "不快なノイズ音" },
    ],
  },
  "SF・メカ": {
    path: "se-sf",
    sounds: [
      { name: "ロボット起動", id: "robot-boot", desc: "ロボットが起動する音" },
      { name: "ロボット歩行", id: "robot-walk", desc: "ロボットが歩く音" },
      { name: "レーザービーム", id: "laser", desc: "レーザーの音" },
      { name: "シールド展開", id: "shield", desc: "バリアを展開する音" },
      { name: "ワープ", id: "warp", desc: "ワープ・転送の音" },
      { name: "通信音", id: "comm", desc: "通信・無線の音" },
      { name: "アラーム（緊急）", id: "alarm", desc: "緊急アラーム" },
      { name: "エンジン音", id: "engine", desc: "エンジンの音" },
      { name: "機械の駆動音", id: "mech-drive", desc: "メカが動く音" },
      { name: "コンピューター処理", id: "computer", desc: "コンピューターの処理音" },
    ],
  },
  "動物・生き物": {
    path: "se-animal",
    sounds: [
      { name: "犬（吠える）", id: "dog-bark", desc: "犬が吠える音" },
      { name: "犬（鳴く）", id: "dog-whine", desc: "犬がクーンと鳴く" },
      { name: "猫（ニャー）", id: "cat-meow", desc: "猫の鳴き声" },
      { name: "猫（ゴロゴロ）", id: "cat-purr", desc: "猫のゴロゴロ音" },
      { name: "馬（いななき）", id: "horse", desc: "馬のいななき" },
      { name: "狼（遠吠え）", id: "wolf", desc: "狼の遠吠え" },
      { name: "モンスター（咆哮）", id: "monster-roar", desc: "モンスターの咆哮" },
      { name: "ドラゴン（ブレス）", id: "dragon-breath", desc: "ドラゴンのブレス" },
      { name: "スライム", id: "slime", desc: "スライムのぷにぷに音" },
      { name: "コウモリ", id: "bat", desc: "コウモリの羽ばたき" },
    ],
  },
};

const KEYWORD_MAP: Record<string, string[]> = {
  battle: ["戦闘・打撃"], fight: ["戦闘・打撃"], punch: ["戦闘・打撃"],
  hit: ["戦闘・打撃"], sword: ["戦闘・打撃"], explosion: ["戦闘・打撃"],
  impact: ["戦闘・打撃"], gun: ["戦闘・打撃"], attack: ["戦闘・打撃"],
  weapon: ["戦闘・打撃"], bow: ["戦闘・打撃"], damage: ["戦闘・打撃"],
  magic: ["魔法・ファンタジー"], spell: ["魔法・ファンタジー"], fantasy: ["魔法・ファンタジー"],
  heal: ["魔法・ファンタジー"], fire: ["魔法・ファンタジー", "環境・自然"],
  ice: ["魔法・ファンタジー"], thunder: ["魔法・ファンタジー", "環境・自然"],
  summon: ["魔法・ファンタジー"], barrier: ["魔法・ファンタジー"],
  click: ["システム・UI"], button: ["システム・UI"], ui: ["システム・UI"],
  decision: ["システム・UI"], cancel: ["システム・UI"], notification: ["システム・UI"],
  level: ["システム・UI"], save: ["システム・UI"], game: ["システム・UI"],
  menu: ["システム・UI"], cursor: ["システム・UI"], item: ["システム・UI"],
  ambient: ["環境・自然"], nature: ["環境・自然"], rain: ["環境・自然"],
  wind: ["環境・自然"], forest: ["環境・自然"], bird: ["環境・自然"],
  wave: ["環境・自然"], ocean: ["環境・自然"], river: ["環境・自然"],
  insect: ["環境・自然"],
  door: ["生活・日常"], footstep: ["生活・日常"], walk: ["生活・日常"],
  water: ["生活・日常", "環境・自然"], phone: ["生活・日常"], clock: ["生活・日常"],
  clap: ["生活・日常"], cheer: ["生活・日常"], chime: ["生活・日常"],
  horror: ["ホラー・ダーク"], scream: ["ホラー・ダーク"], ghost: ["ホラー・ダーク"],
  dark: ["ホラー・ダーク"], creepy: ["ホラー・ダーク"], heartbeat: ["ホラー・ダーク"],
  robot: ["SF・メカ"], machine: ["SF・メカ"], engine: ["SF・メカ"],
  laser: ["SF・メカ"], sci: ["SF・メカ"], mech: ["SF・メカ"],
  warp: ["SF・メカ"], shield: ["SF・メカ"], computer: ["SF・メカ"],
  animal: ["動物・生き物"], dog: ["動物・生き物"], cat: ["動物・生き物"],
  horse: ["動物・生き物"], wolf: ["動物・生き物"], monster: ["動物・生き物"],
  dragon: ["動物・生き物"], slime: ["動物・生き物"],
  "パンチ": ["戦闘・打撃"], "キック": ["戦闘・打撃"], "爆発": ["戦闘・打撃"],
  "衝撃": ["戦闘・打撃"], "剣": ["戦闘・打撃"], "銃": ["戦闘・打撃"],
  "攻撃": ["戦闘・打撃"], "戦闘": ["戦闘・打撃"], "打撃": ["戦闘・打撃"],
  "魔法": ["魔法・ファンタジー"], "回復": ["魔法・ファンタジー"],
  "召喚": ["魔法・ファンタジー"], "バリア": ["魔法・ファンタジー"],
  "決定": ["システム・UI"], "キャンセル": ["システム・UI"], "クリック": ["システム・UI"],
  "ボタン": ["システム・UI"], "レベル": ["システム・UI"], "アイテム": ["システム・UI"],
  "セーブ": ["システム・UI"], "ゲーム": ["システム・UI"],
  "雨": ["環境・自然"], "風": ["環境・自然"], "森": ["環境・自然"],
  "海": ["環境・自然"], "川": ["環境・自然"], "鳥": ["環境・自然"],
  "自然": ["環境・自然"], "虫": ["環境・自然"], "地震": ["環境・自然"],
  "ドア": ["生活・日常"], "足音": ["生活・日常"], "水": ["生活・日常", "環境・自然"],
  "時計": ["生活・日常"], "電話": ["生活・日常"], "拍手": ["生活・日常"],
  "歓声": ["生活・日常"],
  "ホラー": ["ホラー・ダーク"], "悲鳴": ["ホラー・ダーク"], "恐怖": ["ホラー・ダーク"],
  "心臓": ["ホラー・ダーク"],
  "ロボット": ["SF・メカ"], "機械": ["SF・メカ"], "レーザー": ["SF・メカ"],
  "エンジン": ["SF・メカ"], "ワープ": ["SF・メカ"],
  "犬": ["動物・生き物"], "猫": ["動物・生き物"], "馬": ["動物・生き物"],
  "狼": ["動物・生き物"], "動物": ["動物・生き物"], "モンスター": ["動物・生き物"],
  "ドラゴン": ["動物・生き物"],
};

export async function searchMaou(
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
        if (sound.name.includes(query) || sound.id.includes(queryLower) || sound.desc.includes(query)) {
          matchedCategories.add(catName);
        }
      }
    }
  }

  if (matchedCategories.size === 0) {
    Object.keys(CATEGORIES).forEach((c) => matchedCategories.add(c));
  }

  const results: SoundResult[] = [];
  const exactMatches: SoundResult[] = [];

  for (const catName of matchedCategories) {
    const cat = CATEGORIES[catName];
    if (!cat) continue;

    for (const sound of cat.sounds) {
      const result: SoundResult = {
        id: `maou-${cat.path}-${sound.id}`,
        title: sound.name,
        description: `魔王魂 ${sound.desc}`,
        source: "maou" as const,
        sourceUrl: `https://maou.audio/${cat.path}_${sound.id}/`,
        tags: [catName, ...sound.name.split(/[（）\s]+/).filter(Boolean)],
        license: "フリー（商用利用可・クレジット不要）",
      };

      const nameMatch =
        sound.name.includes(query) || sound.desc.includes(query) ||
        queryLower.split(/\s+/).some((w) =>
          sound.name.toLowerCase().includes(w) || sound.id.includes(w)
        );

      if (nameMatch) {
        exactMatches.push(result);
      } else {
        results.push(result);
      }
    }
  }

  return [...exactMatches, ...results].slice(0, limit);
}
