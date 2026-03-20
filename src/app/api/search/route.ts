import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/lib/search";
import { SourceSite } from "@/lib/search/types";
import { analyzeSearchQuery } from "@/lib/ai-search";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q");
  const sourcesParam = searchParams.get("sources");
  const limitParam = searchParams.get("limit");
  const aiMode = searchParams.get("ai") === "1";

  if (!query) {
    return NextResponse.json(
      { error: "Missing query parameter 'q'" },
      { status: 400 }
    );
  }

  const sources = sourcesParam
    ? (sourcesParam.split(",") as SourceSite[])
    : undefined;
  const limit = limitParam ? parseInt(limitParam, 10) : 8;

  // AI検索モード: 擬音語・自然言語を解析してからキーワード検索
  if (aiMode) {
    const aiResult = analyzeSearchQuery(query);

    // 各キーワードで並列検索して結果をマージ
    const allResults = await Promise.all(
      aiResult.searchKeywords.map((kw) =>
        searchAll({ query: kw, sources, limit: Math.ceil(limit / aiResult.searchKeywords.length) })
      )
    );

    // 結果をマージ＋重複排除
    const seen = new Set<string>();
    const mergedResults = allResults.flatMap((r) => r.results).filter((r) => {
      if (seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });

    return NextResponse.json({
      results: mergedResults.slice(0, limit * 2), // AI検索は多めに返す
      ai: {
        interpretation: aiResult.interpretation,
        keywords: aiResult.searchKeywords,
        confidence: aiResult.confidence,
        isAIProcessed: aiResult.isAIProcessed,
      },
    });
  }

  const response = await searchAll({ query, sources, limit });
  return NextResponse.json(response);
}
