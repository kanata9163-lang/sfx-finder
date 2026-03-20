import { SoundResult } from "./types";

const CATEGORIES: Record<string, { path: string; sounds: { name: string; file: string }[] }> = {
  "戦闘": {
    path: "battle",
    sounds: [
      { name: "パンチ1", file: "punch1" },
      { name: "パンチ2（重い）", file: "punch2" },
      { name: "パンチ3（軽い）", file: "punch3" },
      { name: "キック1", file: "kick1" },
      { name: "キック2（強い）", file: "kick2" },
      { name: "ビンタ", file: "slap1" },
      { name: "剣で斬る1", file: "sword-slash1" },
      { name: "剣で斬る2", file: "sword-slash2" },
      { name: "剣同士がぶつかる", file: "sword-clash1" },
      { name: "剣を鞘から抜く", file: "sword-draw1" },
      { name: "弓を放つ", file: "bow-shot1" },
      { name: "爆発1（小）", file: "explosion-small1" },
      { name: "爆発2（大）", file: "explosion-large1" },
      { name: "爆発3（遠距離）", file: "explosion-far1" },
      { name: "銃声1（ハンドガン）", file: "gun-handgun1" },
      { name: "銃声2（ライフル）", file: "gun-rifle1" },
      { name: "銃声3（ショットガン）", file: "gun-shotgun1" },
      { name: "マシンガン", file: "machinegun1" },
      { name: "ダメージ1", file: "damage1" },
      { name: "ダメージ2（重い）", file: "damage-heavy1" },
      { name: "シールドで防ぐ", file: "shield-block1" },
      { name: "ガラスが割れる", file: "glass-break1" },
      { name: "壁が崩れる", file: "wall-collapse1" },
      { name: "鞭の音", file: "whip1" },
    ],
  },
  "演出": {
    path: "anime",
    sounds: [
      { name: "決定音1", file: "decision1" },
      { name: "決定音2（ポップ）", file: "decision2" },
      { name: "決定音3（重厚）", file: "decision3" },
      { name: "キャンセル音1", file: "cancel1" },
      { name: "キャンセル音2", file: "cancel2" },
      { name: "カーソル移動1", file: "cursor1" },
      { name: "カーソル移動2", file: "cursor2" },
      { name: "レベルアップ1", file: "level-up1" },
      { name: "レベルアップ2（ファンファーレ）", file: "level-up2" },
      { name: "アイテム取得1", file: "item-get1" },
      { name: "アイテム取得2（レア）", file: "item-get-rare1" },
      { name: "コイン取得", file: "coin-get1" },
      { name: "警告音1", file: "warning1" },
      { name: "警告音2（緊急）", file: "warning-urgent1" },
      { name: "シャキーン（光る）", file: "flash1" },
      { name: "キラキラ1", file: "sparkle1" },
      { name: "キラキラ2", file: "sparkle2" },
      { name: "ドラムロール", file: "drumroll1" },
      { name: "ジャジャーン", file: "jajan1" },
      { name: "正解の音", file: "correct1" },
      { name: "不正解の音", file: "incorrect1" },
      { name: "タイマー音", file: "timer1" },
      { name: "カウントダウン", file: "countdown1" },
      { name: "ゲームオーバー", file: "gameover1" },
      { name: "クエストクリア", file: "quest-clear1" },
      { name: "魔法1（攻撃）", file: "magic-attack1" },
      { name: "魔法2（回復）", file: "magic-heal1" },
      { name: "魔法3（バフ）", file: "magic-buff1" },
      { name: "テレポート", file: "teleport1" },
      { name: "ワープ", file: "warp1" },
    ],
  },
  "生活": {
    path: "life",
    sounds: [
      { name: "ドアを開ける1（木製）", file: "door-open-wood1" },
      { name: "ドアを開ける2（金属）", file: "door-open-metal1" },
      { name: "ドアを閉める1", file: "door-close1" },
      { name: "ドアをノック1", file: "door-knock1" },
      { name: "ドアをノック2（強い）", file: "door-knock2" },
      { name: "ドアベル", file: "doorbell1" },
      { name: "引き戸を開ける", file: "sliding-door1" },
      { name: "足音1（コンクリート）", file: "footstep-concrete1" },
      { name: "足音2（木の床）", file: "footstep-wood1" },
      { name: "足音3（砂利）", file: "footstep-gravel1" },
      { name: "足音4（草）", file: "footstep-grass1" },
      { name: "足音5（水たまり）", file: "footstep-puddle1" },
      { name: "走る足音", file: "running1" },
      { name: "階段を上がる", file: "stairs-up1" },
      { name: "水の音1（蛇口）", file: "water-faucet1" },
      { name: "水の音2（注ぐ）", file: "water-pour1" },
      { name: "水の音3（飲む）", file: "water-drink1" },
      { name: "水しぶき", file: "water-splash1" },
      { name: "食器の音1（置く）", file: "dish-place1" },
      { name: "食器の音2（洗う）", file: "dish-wash1" },
      { name: "食べる音（咀嚼）", file: "eating1" },
      { name: "料理（炒める）", file: "cooking-fry1" },
      { name: "料理（包丁）", file: "cooking-knife1" },
      { name: "電子レンジ", file: "microwave1" },
      { name: "電話の着信音1", file: "phone-ring1" },
      { name: "電話の着信音2（スマホ）", file: "phone-ring-smart1" },
      { name: "電話を切る", file: "phone-hangup1" },
      { name: "目覚まし時計", file: "alarm-clock1" },
      { name: "拍手1", file: "clap1" },
      { name: "拍手2（大勢）", file: "clap-crowd1" },
      { name: "くしゃみ", file: "sneeze1" },
      { name: "咳", file: "cough1" },
      { name: "ため息", file: "sigh1" },
      { name: "笑い声1", file: "laugh1" },
      { name: "笑い声2（大笑い）", file: "laugh-loud1" },
      { name: "赤ちゃんの泣き声", file: "baby-cry1" },
      { name: "心臓の音", file: "heartbeat1" },
      { name: "ジッパーを開ける", file: "zipper1" },
      { name: "紙をめくる", file: "page-turn1" },
      { name: "紙を破る", file: "paper-tear1" },
      { name: "鍵を開ける", file: "key-unlock1" },
      { name: "スイッチを押す", file: "switch1" },
    ],
  },
  "自然": {
    path: "nature",
    sounds: [
      { name: "雷1（遠い）", file: "thunder-far1" },
      { name: "雷2（近い）", file: "thunder-close1" },
      { name: "雷3（連続）", file: "thunder-rolling1" },
      { name: "雨1（弱い）", file: "rain-light1" },
      { name: "雨2（強い）", file: "rain-heavy1" },
      { name: "雨3（屋内から聞く）", file: "rain-indoor1" },
      { name: "風1（そよ風）", file: "wind-light1" },
      { name: "風2（強風）", file: "wind-strong1" },
      { name: "風3（嵐）", file: "wind-storm1" },
      { name: "鳥のさえずり1", file: "bird-chirp1" },
      { name: "鳥のさえずり2（ウグイス）", file: "bird-nightingale1" },
      { name: "カラスの鳴き声", file: "bird-crow1" },
      { name: "フクロウ", file: "bird-owl1" },
      { name: "波の音1（穏やか）", file: "wave-calm1" },
      { name: "波の音2（荒い）", file: "wave-rough1" },
      { name: "川のせせらぎ", file: "river-stream1" },
      { name: "滝の音", file: "waterfall1" },
      { name: "虫の声1（夏の夜）", file: "insects-summer1" },
      { name: "虫の声2（秋の夜）", file: "insects-autumn1" },
      { name: "蝉の声", file: "cicada1" },
      { name: "犬の鳴き声", file: "dog-bark1" },
      { name: "猫の鳴き声", file: "cat-meow1" },
      { name: "馬のいななき", file: "horse-neigh1" },
      { name: "狼の遠吠え", file: "wolf-howl1" },
      { name: "地震の揺れ", file: "earthquake1" },
      { name: "火が燃える音", file: "fire-burning1" },
      { name: "焚き火", file: "campfire1" },
      { name: "雪を踏む音", file: "snow-step1" },
      { name: "氷が割れる", file: "ice-crack1" },
      { name: "木が倒れる", file: "tree-fall1" },
      { name: "森の環境音", file: "forest-ambience1" },
      { name: "夜の森", file: "forest-night1" },
    ],
  },
  "機械": {
    path: "machine",
    sounds: [
      { name: "車のエンジン始動", file: "car-engine-start1" },
      { name: "車のエンジン（アイドリング）", file: "car-engine-idle1" },
      { name: "車の走行音", file: "car-drive1" },
      { name: "車のブレーキ", file: "car-brake1" },
      { name: "車のクラクション", file: "car-horn1" },
      { name: "車のドアを閉める", file: "car-door1" },
      { name: "バイクのエンジン", file: "motorcycle1" },
      { name: "自転車のベル", file: "bicycle-bell1" },
      { name: "電車の走行音", file: "train-running1" },
      { name: "電車の発車メロディ", file: "train-departure1" },
      { name: "踏切の音", file: "railroad-crossing1" },
      { name: "飛行機（ジェット）", file: "airplane-jet1" },
      { name: "ヘリコプター", file: "helicopter1" },
      { name: "タイピング1（キーボード）", file: "typing-keyboard1" },
      { name: "タイピング2（メカニカル）", file: "typing-mechanical1" },
      { name: "マウスクリック", file: "mouse-click1" },
      { name: "カメラのシャッター1", file: "camera-shutter1" },
      { name: "カメラのシャッター2（連写）", file: "camera-burst1" },
      { name: "時計の秒針", file: "clock-tick1" },
      { name: "時計のアラーム", file: "clock-alarm1" },
      { name: "プリンター", file: "printer1" },
      { name: "工事の音（ドリル）", file: "drill1" },
      { name: "チェーンソー", file: "chainsaw1" },
      { name: "ロボットの動作音", file: "robot-move1" },
      { name: "サイレン（救急車）", file: "siren-ambulance1" },
      { name: "サイレン（パトカー）", file: "siren-police1" },
      { name: "サイレン（消防車）", file: "siren-fire1" },
      { name: "エレベーター", file: "elevator1" },
      { name: "自動ドア", file: "auto-door1" },
    ],
  },
  "楽器": {
    path: "instrument",
    sounds: [
      { name: "ピアノ（単音）", file: "piano-note1" },
      { name: "ピアノ（和音）", file: "piano-chord1" },
      { name: "ギター（ストローク）", file: "guitar-strum1" },
      { name: "エレキギター（ディストーション）", file: "eguitar-distortion1" },
      { name: "ドラム（キック）", file: "drum-kick1" },
      { name: "ドラム（スネア）", file: "drum-snare1" },
      { name: "ドラム（シンバル）", file: "drum-cymbal1" },
      { name: "トランペット", file: "trumpet1" },
      { name: "ベル（教会の鐘）", file: "church-bell1" },
      { name: "風鈴", file: "wind-chime1" },
      { name: "和太鼓", file: "taiko1" },
      { name: "琴", file: "koto1" },
      { name: "三味線", file: "shamisen1" },
      { name: "バイオリン", file: "violin1" },
      { name: "オルゴール", file: "music-box1" },
    ],
  },
};

const KEYWORD_MAP: Record<string, string[]> = {
  punch: ["戦闘"], kick: ["戦闘"], hit: ["戦闘"], impact: ["戦闘"],
  explosion: ["戦闘"], sword: ["戦闘"], battle: ["戦闘"], fight: ["戦闘"],
  gun: ["戦闘"], shot: ["戦闘"], weapon: ["戦闘"], attack: ["戦闘"],
  slash: ["戦闘"], break: ["戦闘"], crash: ["戦闘"], smash: ["戦闘"],
  click: ["演出"], button: ["演出"], ui: ["演出"], notification: ["演出"],
  decision: ["演出"], cancel: ["演出"], level: ["演出"], magic: ["演出"],
  sparkle: ["演出"], correct: ["演出"], wrong: ["演出"], game: ["演出"],
  door: ["生活"], footstep: ["生活"], walk: ["生活"], step: ["生活"],
  water: ["生活", "自然"], phone: ["生活"], ring: ["生活"], eat: ["生活"],
  cook: ["生活"], clap: ["生活"], laugh: ["生活"], cry: ["生活"],
  paper: ["生活"], key: ["生活"], switch: ["生活"], voice: ["生活"],
  thunder: ["自然"], rain: ["自然"], wind: ["自然"], bird: ["自然"],
  nature: ["自然"], wave: ["自然"], ocean: ["自然"], sea: ["自然"],
  river: ["自然"], fire: ["自然"], animal: ["自然"], dog: ["自然"],
  cat: ["自然"], insect: ["自然"], forest: ["自然"], snow: ["自然"],
  car: ["機械"], engine: ["機械"], machine: ["機械"], train: ["機械"],
  type: ["機械"], camera: ["機械"], clock: ["機械"], siren: ["機械"],
  robot: ["機械"], helicopter: ["機械"], airplane: ["機械"],
  piano: ["楽器"], guitar: ["楽器"], drum: ["楽器"], trumpet: ["楽器"],
  bell: ["楽器"], violin: ["楽器"], flute: ["楽器"], music: ["楽器"],
  instrument: ["楽器"], cymbal: ["楽器"], synth: ["楽器"],
  "パンチ": ["戦闘"], "キック": ["戦闘"], "爆発": ["戦闘"], "衝撃": ["戦闘"],
  "打撃": ["戦闘"], "剣": ["戦闘"], "銃": ["戦闘"], "戦闘": ["戦闘"],
  "攻撃": ["戦闘"], "武器": ["戦闘"], "ガラス": ["戦闘"],
  "決定": ["演出"], "キャンセル": ["演出"], "クリック": ["演出"], "ボタン": ["演出"],
  "レベル": ["演出"], "魔法": ["演出"], "キラキラ": ["演出"], "正解": ["演出"],
  "不正解": ["演出"], "ゲーム": ["演出"], "アイテム": ["演出"],
  "ドア": ["生活"], "足音": ["生活"], "水": ["生活", "自然"], "電話": ["生活"],
  "料理": ["生活"], "拍手": ["生活"], "笑い": ["生活"], "赤ちゃん": ["生活"],
  "紙": ["生活"], "鍵": ["生活"], "心臓": ["生活"], "食べる": ["生活"],
  "雷": ["自然"], "雨": ["自然"], "風": ["自然"], "鳥": ["自然"],
  "自然": ["自然"], "波": ["自然"], "海": ["自然"], "川": ["自然"],
  "火": ["自然"], "犬": ["自然"], "猫": ["自然"], "虫": ["自然"],
  "森": ["自然"], "雪": ["自然"], "地震": ["自然"], "蝉": ["自然"],
  "車": ["機械"], "エンジン": ["機械"], "機械": ["機械"], "電車": ["機械"],
  "タイピング": ["機械"], "カメラ": ["機械"], "時計": ["機械"], "サイレン": ["機械"],
  "ロボット": ["機械"], "ヘリ": ["機械"], "飛行機": ["機械"],
  "ピアノ": ["楽器"], "ギター": ["楽器"], "ドラム": ["楽器"], "ベル": ["楽器"],
  "バイオリン": ["楽器"], "笛": ["楽器"], "音楽": ["楽器"], "楽器": ["楽器"],
  "太鼓": ["楽器"], "琴": ["楽器"], "三味線": ["楽器"], "オルゴール": ["楽器"],
  "鈴": ["楽器"], "鐘": ["楽器"], "風鈴": ["楽器"],
};

export async function searchSoundEffectLab(
  query: string,
  limit: number = 10
): Promise<SoundResult[]> {
  const queryLower = query.toLowerCase();
  const matchedCategories = new Set<string>();

  for (const [keyword, categories] of Object.entries(KEYWORD_MAP)) {
    if (queryLower.includes(keyword.toLowerCase()) || query.includes(keyword)) {
      categories.forEach((c) => matchedCategories.add(c));
    }
  }

  if (matchedCategories.size === 0) {
    for (const [catName, cat] of Object.entries(CATEGORIES)) {
      for (const sound of cat.sounds) {
        if (sound.name.includes(query) || sound.file.includes(queryLower)) {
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
        id: `sel-${cat.path}-${sound.file}`,
        title: sound.name,
        description: `効果音ラボ「${catName}」カテゴリ`,
        source: "soundeffect-lab",
        sourceUrl: `https://soundeffect-lab.info/sound/${cat.path}/`,
        previewUrl: `https://soundeffect-lab.info/sound/${cat.path}/mp3/${sound.file}.mp3`,
        tags: [catName, ...sound.name.split(/[（）\s]+/).filter(Boolean)],
        license: "フリー（商用利用可）",
      };

      const nameMatch =
        sound.name.includes(query) ||
        queryLower.split(/\s+/).some((w) =>
          sound.name.toLowerCase().includes(w) || sound.file.includes(w)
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
