import { NextRequest, NextResponse } from "next/server";
import { searchAll } from "@/lib/search";
import { SourceSite } from "@/lib/search/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("q");
  const sourcesParam = searchParams.get("sources");
  const limitParam = searchParams.get("limit");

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

  const response = await searchAll({ query, sources, limit });

  return NextResponse.json(response);
}
