import { SearchParams, SearchResponse, SourceSite, SoundResult } from "./types";
import { searchFreesound } from "./freesound";
import { searchSoundEffectLab } from "./soundeffect-lab";
import { searchOtologic } from "./otologic";
import { searchMaou } from "./maou";

const ALL_SOURCES: SourceSite[] = ["freesound", "soundeffect-lab", "otologic", "maou"];

type SearchFn = (query: string, limit: number) => Promise<SoundResult[]>;

const SEARCH_FUNCTIONS: Record<SourceSite, SearchFn> = {
  freesound: searchFreesound,
  "soundeffect-lab": searchSoundEffectLab,
  otologic: searchOtologic,
  maou: searchMaou,
};

export async function searchAll(params: SearchParams): Promise<SearchResponse> {
  const sources = params.sources ?? ALL_SOURCES;
  const limit = params.limit ?? 8;

  const promises = sources.map(async (source) => {
    try {
      const results = await SEARCH_FUNCTIONS[source](params.query, limit);
      return { source, results, error: null };
    } catch (e) {
      return {
        source,
        results: [] as SoundResult[],
        error: e instanceof Error ? e.message : "Unknown error",
      };
    }
  });

  const settled = await Promise.all(promises);

  const results: SoundResult[] = [];
  const errors: { source: SourceSite; message: string }[] = [];

  for (const { source, results: r, error } of settled) {
    results.push(...r);
    if (error) {
      errors.push({ source, message: error });
    }
  }

  return { results, errors: errors.length > 0 ? errors : undefined };
}
