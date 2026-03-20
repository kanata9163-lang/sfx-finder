/**
 * AI検索エンジン — 擬音語・自然言語から効果音を検索
 * 「ポンって感じの音」「ドカーンみたいな爆発」「静かな森の音」等に対応
 */

// ===== 擬音語 → 検索キーワードマッピング =====
const ONOMATOPOEIA_MAP: Record<string, { keywords: string[]; description: string }> = {
  // 衝撃・爆発系
  "ドカン": { keywords: ["爆発", "explosion"], description: "大きな爆発音" },
  "ドカーン": { keywords: ["爆発", "explosion"], description: "大きな爆発音" },
  "ドーン": { keywords: ["爆発", "衝撃"], description: "重い衝撃・爆発音" },
  "バーン": { keywords: ["爆発", "銃声"], description: "爆発・銃声" },
  "ボカン": { keywords: ["爆発"], description: "コミカルな爆発" },
  "ガシャーン": { keywords: ["ガラス", "割れる"], description: "ガラスが割れる音" },
  "バリバリ": { keywords: ["破壊", "壊れる"], description: "何かが壊れる音" },
  "メキメキ": { keywords: ["壊れる", "木"], description: "木がきしむ・折れる音" },
  "ガラガラ": { keywords: ["崩れる", "壊れる"], description: "崩れ落ちる音" },
  "ドガッ": { keywords: ["衝撃", "打撃"], description: "強い衝撃音" },
  "ズドン": { keywords: ["衝撃", "爆発"], description: "重い衝撃" },
  "ズガーン": { keywords: ["爆発", "衝撃"], description: "派手な爆発" },

  // 打撃系
  "バシッ": { keywords: ["パンチ", "打撃"], description: "叩く・打つ音" },
  "ドスッ": { keywords: ["パンチ", "打撃"], description: "重い打撃音" },
  "ゴツン": { keywords: ["打撃", "衝撃"], description: "硬いものがぶつかる" },
  "ガツン": { keywords: ["打撃", "衝撃"], description: "強い打撃" },
  "パシッ": { keywords: ["ビンタ", "打撃"], description: "叩く音" },
  "ボコッ": { keywords: ["パンチ", "打撃"], description: "殴る音" },
  "バキッ": { keywords: ["打撃", "壊れる"], description: "折れる・殴る音" },
  "パンチ": { keywords: ["パンチ", "打撃"], description: "パンチの音" },

  // UI・決定系
  "ポン": { keywords: ["決定", "ボタン", "通知"], description: "軽い決定音・通知音" },
  "ピッ": { keywords: ["決定", "クリック"], description: "電子的なクリック音" },
  "ピコン": { keywords: ["通知", "決定"], description: "通知・お知らせ音" },
  "ピロン": { keywords: ["通知", "レベルアップ"], description: "明るい通知音" },
  "ポロン": { keywords: ["通知", "決定"], description: "柔らかい通知音" },
  "チーン": { keywords: ["ベル", "完了"], description: "ベル・完了音" },
  "チン": { keywords: ["ベル", "完了", "電子レンジ"], description: "チン音" },
  "カチッ": { keywords: ["クリック", "スイッチ"], description: "スイッチ・クリック音" },
  "カチカチ": { keywords: ["クリック", "時計"], description: "連続クリック・時計音" },
  "ピンポン": { keywords: ["正解", "チャイム", "ドアベル"], description: "正解音・チャイム" },
  "ブー": { keywords: ["不正解", "エラー"], description: "不正解・エラー音" },
  "ブブー": { keywords: ["不正解", "エラー"], description: "不正解音" },

  // キラキラ・魔法系
  "キラキラ": { keywords: ["キラキラ", "魔法"], description: "キラキラ輝く音" },
  "シャキーン": { keywords: ["シャキーン", "光る"], description: "光る・輝く演出音" },
  "シャラン": { keywords: ["キラキラ", "魔法"], description: "きらめく音" },
  "キラーン": { keywords: ["キラキラ", "光る"], description: "光り輝く音" },
  "ファー": { keywords: ["魔法", "回復"], description: "魔法・回復の音" },
  "シュイーン": { keywords: ["魔法", "ワープ"], description: "魔法・ワープ音" },

  // 水系
  "ジャー": { keywords: ["水", "蛇口"], description: "水が流れる音" },
  "ポチャン": { keywords: ["水", "水滴"], description: "水滴が落ちる音" },
  "ザブーン": { keywords: ["波", "水しぶき"], description: "大きな水しぶき" },
  "パシャ": { keywords: ["水しぶき", "水"], description: "水がはねる音" },
  "ザーザー": { keywords: ["雨", "水"], description: "雨が降る音" },
  "ポタポタ": { keywords: ["水滴", "水"], description: "水滴が落ちる音" },
  "チョロチョロ": { keywords: ["川", "水"], description: "小さな水の流れ" },
  "ゴポゴポ": { keywords: ["水", "泡"], description: "水中の泡の音" },
  "ジャバジャバ": { keywords: ["水", "水しぶき"], description: "水をかき分ける音" },

  // 風・自然系
  "ヒュー": { keywords: ["風", "強風"], description: "風が吹く音" },
  "ビュー": { keywords: ["風", "強風"], description: "強い風の音" },
  "サワサワ": { keywords: ["風", "葉", "森"], description: "葉がそよぐ音" },
  "ザワザワ": { keywords: ["森", "環境音", "人混み"], description: "ざわめきの音" },
  "ゴロゴロ": { keywords: ["雷", "雷鳴"], description: "遠くの雷" },
  "ピカッ": { keywords: ["雷", "稲妻"], description: "雷光" },
  "パチパチ": { keywords: ["焚き火", "火"], description: "火がはぜる音" },
  "メラメラ": { keywords: ["火", "炎"], description: "炎が燃える音" },

  // 動物系
  "ワンワン": { keywords: ["犬", "吠える"], description: "犬の鳴き声" },
  "ニャー": { keywords: ["猫", "鳴き声"], description: "猫の鳴き声" },
  "チュンチュン": { keywords: ["鳥", "さえずり"], description: "小鳥のさえずり" },
  "カーカー": { keywords: ["カラス", "鳥"], description: "カラスの鳴き声" },
  "ホーホー": { keywords: ["フクロウ", "鳥"], description: "フクロウの鳴き声" },
  "コケコッコー": { keywords: ["鶏", "鳥"], description: "鶏の鳴き声" },
  "ヒヒーン": { keywords: ["馬", "いななき"], description: "馬のいななき" },
  "ガオー": { keywords: ["モンスター", "咆哮"], description: "獣の咆哮" },
  "ミンミン": { keywords: ["蝉", "虫"], description: "蝉の鳴き声" },
  "リンリン": { keywords: ["虫", "鈴虫"], description: "鈴虫の鳴き声" },

  // 足音・動作系
  "タッタッ": { keywords: ["足音", "走る"], description: "軽い足音" },
  "ドスドス": { keywords: ["足音", "重い"], description: "重い足音" },
  "ザクザク": { keywords: ["足音", "砂利", "雪"], description: "砂利や雪を踏む音" },
  "ペタペタ": { keywords: ["足音", "裸足"], description: "裸足の足音" },
  "コツコツ": { keywords: ["足音", "ハイヒール"], description: "ハイヒールの足音" },

  // ドア系
  "ギィー": { keywords: ["ドア", "きしむ"], description: "ドアがきしむ音" },
  "バタン": { keywords: ["ドア", "閉める"], description: "ドアが閉まる音" },
  "ガチャ": { keywords: ["ドア", "鍵"], description: "ドアの取っ手・鍵の音" },
  "コンコン": { keywords: ["ドア", "ノック"], description: "ドアをノックする音" },
  "トントン": { keywords: ["ノック", "叩く"], description: "軽くノックする音" },

  // 機械系
  "ブルルン": { keywords: ["エンジン", "車"], description: "エンジンの始動音" },
  "ウィーン": { keywords: ["機械", "モーター"], description: "機械の駆動音" },
  "ガタガタ": { keywords: ["振動", "機械"], description: "振動・がたつき" },
  "カタカタ": { keywords: ["タイピング", "キーボード"], description: "タイピング音" },
  "プルルル": { keywords: ["電話", "着信"], description: "電話の着信音" },
  "ジリリリ": { keywords: ["目覚まし", "アラーム"], description: "目覚まし時計" },
  "ピピピ": { keywords: ["アラーム", "警告"], description: "電子アラーム音" },
  "カシャ": { keywords: ["カメラ", "シャッター"], description: "カメラのシャッター" },

  // 楽器系
  "ジャーン": { keywords: ["ギター", "和音"], description: "ギターのストローク" },
  "ポロロン": { keywords: ["ハープ", "琴"], description: "弦楽器の音" },
  "ドンドコ": { keywords: ["太鼓", "ドラム"], description: "太鼓・ドラムの音" },
  "チャラララ": { keywords: ["ファンファーレ", "トランペット"], description: "ファンファーレ" },
  "ティロリロ": { keywords: ["オルゴール", "音楽"], description: "オルゴール風" },

  // ホラー系
  "ヒタヒタ": { keywords: ["ホラー", "足音"], description: "不気味な足音" },
  "ゾクゾク": { keywords: ["ホラー", "不気味"], description: "背筋が凍る音" },
  "ギシギシ": { keywords: ["きしむ", "ホラー"], description: "床がきしむ音" },

  // 声・ボイス系
  "ワーワー": { keywords: ["歓声", "声"], description: "歓声・大勢の声" },
  "キャー": { keywords: ["悲鳴", "叫び"], description: "悲鳴" },
  "アハハ": { keywords: ["笑い", "声"], description: "笑い声" },
  "パチパチパチ": { keywords: ["拍手", "歓声"], description: "拍手の音" },

  // 生活系
  "ジュー": { keywords: ["料理", "炒める"], description: "炒める・焼く音" },
  "トントントン": { keywords: ["料理", "包丁"], description: "包丁で切る音" },
  "ビリビリ": { keywords: ["紙", "破る"], description: "紙を破る音" },
  "パラパラ": { keywords: ["紙", "めくる"], description: "紙をめくる音" },
  "ジッパー": { keywords: ["ジッパー", "チャック"], description: "ジッパーの音" },
};

// ===== 日本語の感覚的表現マッピング =====
const DESCRIPTIVE_KEYWORDS: Record<string, string[]> = {
  // ムード・雰囲気
  "怖い": ["ホラー", "不気味"],
  "不気味": ["ホラー", "不気味"],
  "暗い": ["ホラー", "不穏"],
  "明るい": ["決定", "ファンファーレ", "キラキラ"],
  "楽しい": ["ファンファーレ", "レベルアップ", "コイン"],
  "嬉しい": ["正解", "レベルアップ", "ファンファーレ"],
  "悲しい": ["ゲームオーバー", "不正解"],
  "静か": ["環境音", "森", "夜"],
  "うるさい": ["爆発", "衝撃", "機械"],
  "激しい": ["爆発", "戦闘", "嵐"],
  "穏やか": ["環境音", "波", "森"],
  "癒し": ["環境音", "川", "鳥", "オルゴール"],
  "緊張": ["ホラー", "警告", "カウントダウン"],
  "かわいい": ["決定", "コイン", "キラキラ"],
  "かっこいい": ["爆発", "シャキーン", "剣"],
  "重い": ["爆発", "打撃", "ドア"],
  "軽い": ["クリック", "決定", "ポップ"],
  "高い": ["ベル", "キラキラ", "チャイム"],
  "低い": ["爆発", "雷", "エンジン"],
  "短い": ["クリック", "決定", "打撃"],
  "長い": ["環境音", "雨", "森"],
  "電子的": ["決定", "通知", "アラーム", "ロボット"],
  "自然": ["森", "川", "鳥", "波"],
  "リアル": ["足音", "ドア", "水"],
  "ファンタジー": ["魔法", "キラキラ", "召喚"],
  "SF": ["レーザー", "ロボット", "ワープ"],
  "コミカル": ["コミカル", "ずっこけ", "ボヨン"],
  "おしゃれ": ["ピアノ", "チャイム", "決定"],
  "ゲーム": ["決定", "アイテム", "レベルアップ", "ゲームオーバー"],
  "動画": ["トランジション", "環境音", "効果音"],
  "YouTube": ["決定", "トランジション", "効果音"],
  "配信": ["通知", "決定", "コイン"],
};

// ===== メイン: AI検索クエリ解析 =====
export interface AISearchResult {
  originalQuery: string;
  interpretation: string;    // AIの解釈の説明
  searchKeywords: string[];  // 実際に使う検索キーワード
  confidence: number;        // 解釈の確信度
  isAIProcessed: boolean;
}

export function analyzeSearchQuery(query: string): AISearchResult {
  const originalQuery = query;
  const normalizedQuery = query
    .replace(/って感じ/g, "")
    .replace(/みたいな/g, "")
    .replace(/っぽい/g, "")
    .replace(/のような/g, "")
    .replace(/な感じの/g, "")
    .replace(/的な/g, "")
    .replace(/系の/g, "")
    .replace(/っていう/g, "")
    .replace(/みたいに/g, "")
    .replace(/みたいの/g, "")
    .replace(/ような/g, "")
    .replace(/効果音/g, "")
    .replace(/音源/g, "")
    .replace(/サウンド/g, "")
    .replace(/音/g, "")
    .replace(/ない？/g, "")
    .replace(/ある？/g, "")
    .replace(/ありますか/g, "")
    .replace(/ください/g, "")
    .replace(/探して/g, "")
    .replace(/欲しい/g, "")
    .replace(/が欲しい/g, "")
    .replace(/が聞きたい/g, "")
    .replace(/を探して/g, "")
    .trim();

  const matchedKeywords: string[] = [];
  const matchedDescriptions: string[] = [];
  let confidence = 0;

  // 1. 擬音語マッチング（最も優先度高い）
  for (const [onomatopoeia, data] of Object.entries(ONOMATOPOEIA_MAP)) {
    // Exact match or partial match (allow katakana/hiragana variations)
    const hiragana = katakanaToHiragana(onomatopoeia);
    const katakana = hiraganaToKatakana(onomatopoeia);

    if (
      normalizedQuery.includes(onomatopoeia) ||
      normalizedQuery.includes(hiragana) ||
      normalizedQuery.includes(katakana) ||
      query.includes(onomatopoeia) ||
      query.includes(hiragana) ||
      query.includes(katakana)
    ) {
      matchedKeywords.push(...data.keywords);
      matchedDescriptions.push(`「${onomatopoeia}」→ ${data.description}`);
      confidence = Math.max(confidence, 0.9);
    }
  }

  // 2. 感覚的表現マッチング
  for (const [desc, keywords] of Object.entries(DESCRIPTIVE_KEYWORDS)) {
    if (query.includes(desc) || normalizedQuery.includes(desc)) {
      matchedKeywords.push(...keywords);
      matchedDescriptions.push(`「${desc}」に関連する音`);
      confidence = Math.max(confidence, 0.7);
    }
  }

  // 3. 直接キーワード（擬音でも説明でもない場合はそのまま使う）
  if (matchedKeywords.length === 0) {
    // そのまま検索キーワードとして使用
    return {
      originalQuery,
      interpretation: `「${query}」で検索`,
      searchKeywords: [query],
      confidence: 0.5,
      isAIProcessed: false,
    };
  }

  // 重複排除
  const uniqueKeywords = [...new Set(matchedKeywords)];
  const interpretation = matchedDescriptions.length > 0
    ? `${matchedDescriptions.join("、")}を検索します`
    : `「${query}」で検索`;

  return {
    originalQuery,
    interpretation,
    searchKeywords: uniqueKeywords.slice(0, 3), // 最大3キーワード
    confidence,
    isAIProcessed: true,
  };
}

// ===== ひらがな ⇔ カタカナ変換ヘルパー =====
function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30A1-\u30F6]/g, (match) =>
    String.fromCharCode(match.charCodeAt(0) - 0x60)
  );
}

function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (match) =>
    String.fromCharCode(match.charCodeAt(0) + 0x60)
  );
}
