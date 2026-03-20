import { SoundResult } from "./types";

/** 人気の効果音 — トップページ表示用（各サイトから厳選） */
export function getPopularSounds(): SoundResult[] {
  return [
    // === 演出・UI（使用頻度最高） ===
    {
      id: "pop-sel-decision1",
      title: "決定音1",
      description: "効果音ラボ「演出」カテゴリ。動画やゲームで最も使われる定番の決定音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/anime/",
      tags: ["演出", "決定", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-sel-cancel1",
      title: "キャンセル音1",
      description: "効果音ラボ「演出」カテゴリ。メニューの戻る・キャンセルの定番音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/anime/",
      tags: ["演出", "キャンセル", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-maou-decide1",
      title: "決定1",
      description: "魔王魂 決定音（シンプル）。ゲーム・アプリ向けの清潔感ある決定音。",
      source: "maou",
      sourceUrl: "https://maou.audio/se-system_decide1/",
      tags: ["システム・UI", "決定", "人気"],
      license: "フリー（商用利用可・クレジット不要）",
    },
    {
      id: "pop-oto-click-mouse",
      title: "クリック音1（マウス）",
      description: "OtoLogic「UI・システム」カテゴリ。リアルなマウスクリック音。",
      source: "otologic",
      sourceUrl: "https://otologic.jp/free/se/click-mouse.html",
      tags: ["UI・システム", "クリック", "人気"],
      license: "フリー（クレジット表記推奨）",
    },

    // === 戦闘・衝撃（ゲーム系人気） ===
    {
      id: "pop-sel-punch1",
      title: "パンチ1",
      description: "効果音ラボ「戦闘」カテゴリ。格闘ゲームでも使われる定番の打撃音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/battle/",
      tags: ["戦闘", "パンチ", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-sel-explosion1",
      title: "爆発1（小）",
      description: "効果音ラボ「戦闘」カテゴリ。定番の爆発効果音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/battle/",
      tags: ["戦闘", "爆発", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-maou-sword1",
      title: "剣で攻撃1",
      description: "魔王魂 剣で斬りつける音。RPGやアクションゲームの定番。",
      source: "maou",
      sourceUrl: "https://maou.audio/se-battle_sword-attack1/",
      tags: ["戦闘・打撃", "剣", "人気"],
      license: "フリー（商用利用可・クレジット不要）",
    },

    // === 生活音（動画編集に人気） ===
    {
      id: "pop-sel-doorknock1",
      title: "ドアをノック1",
      description: "効果音ラボ「生活」カテゴリ。リアルなノック音。映画・ドラマに。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/life/",
      tags: ["生活", "ドア", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-sel-footstep1",
      title: "足音1（コンクリート）",
      description: "効果音ラボ「生活」カテゴリ。コンクリートの上を歩く足音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/life/",
      tags: ["生活", "足音", "人気"],
      license: "フリー（商用利用可）",
    },

    // === 演出・魔法（動画・ゲーム系人気） ===
    {
      id: "pop-sel-levelup1",
      title: "レベルアップ1",
      description: "効果音ラボ「演出」カテゴリ。ゲームのレベルアップに使える達成感のある音。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/anime/",
      tags: ["演出", "レベルアップ", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-sel-sparkle1",
      title: "キラキラ1",
      description: "効果音ラボ「演出」カテゴリ。キラキラ輝くエフェクト音。テロップ演出に。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/anime/",
      tags: ["演出", "キラキラ", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-maou-magic-fire",
      title: "魔法1（火炎）",
      description: "魔王魂 火属性の魔法。ファンタジーゲームの定番。",
      source: "maou",
      sourceUrl: "https://maou.audio/se-magic_magic-fire/",
      tags: ["魔法・ファンタジー", "火", "人気"],
      license: "フリー（商用利用可・クレジット不要）",
    },

    // === 自然・環境音（BGM的に人気） ===
    {
      id: "pop-sel-rain1",
      title: "雨1（弱い）",
      description: "効果音ラボ「自然」カテゴリ。穏やかな雨の環境音。ASMR・リラックスに。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/nature/",
      tags: ["自然", "雨", "人気"],
      license: "フリー（商用利用可）",
    },
    {
      id: "pop-oto-forest-morning",
      title: "森の環境音1（朝）",
      description: "OtoLogic「環境音」カテゴリ。朝の森の静かな環境音。",
      source: "otologic",
      sourceUrl: "https://otologic.jp/free/se/forest-morning.html",
      tags: ["環境音", "森", "人気"],
      license: "フリー（クレジット表記推奨）",
    },
    {
      id: "pop-sel-thunder1",
      title: "雷1（遠い）",
      description: "効果音ラボ「自然」カテゴリ。遠くで鳴る雷の音。ドラマチックな演出に。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/nature/",
      tags: ["自然", "雷", "人気"],
      license: "フリー（商用利用可）",
    },

    // === Freesound（海外素材系） ===
    {
      id: "pop-fs-cinematic-boom",
      title: "Cinematic Boom",
      description: "映画のトレーラーに使われるシネマティックな低音ブーム。Freesound CC音源。",
      source: "freesound",
      sourceUrl: "https://freesound.org/search/?q=cinematic+boom",
      tags: ["cinematic", "boom", "人気"],
      license: "CC BY",
    },
    {
      id: "pop-fs-whoosh",
      title: "Swoosh / Whoosh",
      description: "場面転換・トランジション用のスウッシュ音。Freesound CC音源。",
      source: "freesound",
      sourceUrl: "https://freesound.org/search/?q=whoosh+swoosh",
      tags: ["transition", "whoosh", "人気"],
      license: "CC BY",
    },

    // === ホラー系 ===
    {
      id: "pop-maou-eerie",
      title: "不気味な雰囲気",
      description: "魔王魂 不穏な雰囲気の音。ホラーゲーム・心理描写に。",
      source: "maou",
      sourceUrl: "https://maou.audio/se-horror_eerie/",
      tags: ["ホラー・ダーク", "不気味", "人気"],
      license: "フリー（商用利用可・クレジット不要）",
    },

    // === 楽器系 ===
    {
      id: "pop-sel-piano1",
      title: "ピアノ（単音）",
      description: "効果音ラボ「楽器」カテゴリ。美しいピアノの単音。場面転換に。",
      source: "soundeffect-lab",
      sourceUrl: "https://soundeffect-lab.info/sound/instrument/",
      tags: ["楽器", "ピアノ", "人気"],
      license: "フリー（商用利用可）",
    },
  ];
}
