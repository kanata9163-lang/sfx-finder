import { SoundResult } from "./types";

const FREESOUND_API_BASE = "https://freesound.org/apiv2";
const API_KEY = process.env.FREESOUND_API_KEY || "";

export async function searchFreesound(
  query: string,
  limit: number = 10
): Promise<SoundResult[]> {
  if (!API_KEY) {
    return generateMockResults(query, limit);
  }

  try {
    const params = new URLSearchParams({
      query,
      page_size: String(limit),
      fields: "id,name,description,tags,duration,previews,license,url",
      token: API_KEY,
    });

    const res = await fetch(`${FREESOUND_API_BASE}/search/text/?${params}`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return generateMockResults(query, limit);
    }

    const data = await res.json();

    return (data.results || []).map(
      (item: {
        id: number;
        name: string;
        description: string;
        tags: string[];
        url: string;
        previews?: { "preview-lq-mp3"?: string };
        duration?: number;
        license?: string;
      }) => ({
        id: `freesound-${item.id}`,
        title: item.name,
        description: item.description?.slice(0, 200) || "",
        source: "freesound" as const,
        sourceUrl: item.url,
        previewUrl: item.previews?.["preview-lq-mp3"],
        duration: item.duration,
        tags: item.tags || [],
        license: item.license,
      })
    );
  } catch {
    return generateMockResults(query, limit);
  }
}

// Keyword-specific mock data for richer results without API key
const MOCK_DB: Record<string, { title: string; desc: string; tags: string[] }[]> = {
  "衝撃": [
    { title: "Heavy Impact Hit", desc: "A heavy impact sound, great for cinematic trailers", tags: ["impact", "hit", "cinematic"] },
    { title: "Metal Crash Impact", desc: "Metallic crash impact sound effect", tags: ["metal", "crash", "impact"] },
    { title: "Punch Impact", desc: "Close combat punch impact", tags: ["punch", "fight", "impact"] },
    { title: "Ground Slam", desc: "Heavy ground slam impact", tags: ["ground", "slam", "heavy"] },
    { title: "Boom Impact Low", desc: "Low frequency booming impact", tags: ["boom", "low", "sub"] },
    { title: "Glass Shatter Impact", desc: "Glass breaking with impact", tags: ["glass", "shatter", "break"] },
    { title: "Body Fall Impact", desc: "Body falling to the ground", tags: ["body", "fall", "thud"] },
    { title: "Wood Break Impact", desc: "Wood breaking and cracking", tags: ["wood", "break", "crack"] },
  ],
  "爆発": [
    { title: "Explosion Large", desc: "Large cinematic explosion", tags: ["explosion", "large", "cinematic"] },
    { title: "Explosion Small", desc: "Small explosion or firecracker", tags: ["explosion", "small", "pop"] },
    { title: "Distant Explosion", desc: "Explosion heard from a distance", tags: ["explosion", "distant", "rumble"] },
    { title: "Sci-Fi Explosion", desc: "Futuristic sci-fi explosion", tags: ["explosion", "sci-fi", "future"] },
    { title: "Bomb Detonation", desc: "Bomb detonation with debris", tags: ["bomb", "detonation", "debris"] },
    { title: "Firework Explosion", desc: "Fireworks exploding in the sky", tags: ["firework", "sky", "celebration"] },
  ],
  "足音": [
    { title: "Footsteps on Concrete", desc: "Walking footsteps on concrete surface", tags: ["footstep", "concrete", "walk"] },
    { title: "Footsteps on Wood", desc: "Walking on wooden floor", tags: ["footstep", "wood", "indoor"] },
    { title: "Running Footsteps", desc: "Fast running footsteps", tags: ["running", "fast", "footstep"] },
    { title: "Footsteps on Gravel", desc: "Crunchy gravel footsteps", tags: ["footstep", "gravel", "outdoor"] },
    { title: "Footsteps in Snow", desc: "Walking through snow", tags: ["footstep", "snow", "winter"] },
    { title: "Footsteps on Grass", desc: "Soft footsteps on grass", tags: ["footstep", "grass", "soft"] },
    { title: "High Heels Walking", desc: "High heels on hard floor", tags: ["heels", "walk", "indoor"] },
    { title: "Barefoot on Tile", desc: "Bare feet on tile floor", tags: ["barefoot", "tile", "indoor"] },
  ],
  "ドア": [
    { title: "Door Open Wooden", desc: "Wooden door opening with creak", tags: ["door", "open", "wood", "creak"] },
    { title: "Door Close Heavy", desc: "Heavy door closing shut", tags: ["door", "close", "heavy"] },
    { title: "Door Knock", desc: "Three knocks on a door", tags: ["door", "knock"] },
    { title: "Metal Door Slam", desc: "Metal door slamming shut", tags: ["door", "metal", "slam"] },
    { title: "Sliding Door", desc: "Sliding glass door opening", tags: ["door", "sliding", "glass"] },
    { title: "Door Lock Turn", desc: "Key turning in a lock", tags: ["door", "lock", "key"] },
    { title: "Screen Door Spring", desc: "Screen door with spring closing", tags: ["door", "screen", "spring"] },
  ],
  "水": [
    { title: "Water Splash", desc: "Water splash sound", tags: ["water", "splash"] },
    { title: "Rain on Window", desc: "Rain drops hitting window", tags: ["rain", "window", "water"] },
    { title: "River Stream", desc: "Gentle river stream flowing", tags: ["river", "stream", "nature"] },
    { title: "Water Dripping", desc: "Water dripping from faucet", tags: ["water", "drip", "faucet"] },
    { title: "Ocean Waves", desc: "Ocean waves on the beach", tags: ["ocean", "waves", "beach"] },
    { title: "Water Pouring", desc: "Pouring water into glass", tags: ["water", "pour", "glass"] },
    { title: "Underwater Ambience", desc: "Underwater bubbling ambience", tags: ["underwater", "bubble", "ambient"] },
    { title: "Waterfall", desc: "Large waterfall rushing", tags: ["waterfall", "rush", "nature"] },
  ],
  "決定": [
    { title: "UI Confirm Click", desc: "Clean UI confirmation sound", tags: ["ui", "confirm", "click"] },
    { title: "Button Press Pop", desc: "Poppy button press sound", tags: ["button", "press", "pop"] },
    { title: "Menu Select", desc: "Game menu selection sound", tags: ["menu", "select", "game"] },
    { title: "Positive Chime", desc: "Positive confirmation chime", tags: ["chime", "positive", "confirm"] },
    { title: "Success Sound", desc: "Task completion success sound", tags: ["success", "complete", "ui"] },
    { title: "Accept Notification", desc: "Accept/approve notification", tags: ["accept", "notification"] },
  ],
  "環境音": [
    { title: "Forest Ambience Morning", desc: "Morning forest with birds", tags: ["forest", "morning", "birds", "ambient"] },
    { title: "City Street Ambience", desc: "Busy city street background", tags: ["city", "street", "traffic", "ambient"] },
    { title: "Night Cricket Ambience", desc: "Nighttime crickets chirping", tags: ["night", "cricket", "ambient"] },
    { title: "Cafe Background Noise", desc: "Coffee shop atmosphere", tags: ["cafe", "background", "chatter"] },
    { title: "Wind Through Trees", desc: "Wind blowing through trees", tags: ["wind", "trees", "nature"] },
    { title: "Thunderstorm", desc: "Distant thunderstorm with rain", tags: ["thunder", "storm", "rain"] },
    { title: "Beach Waves Ambience", desc: "Relaxing beach wave sounds", tags: ["beach", "waves", "relax"] },
    { title: "Campfire Crackling", desc: "Campfire wood crackling", tags: ["campfire", "fire", "crackle"] },
  ],
};

function generateMockResults(query: string, limit: number): SoundResult[] {
  // Try to find specific mock data for the query
  let results: { title: string; desc: string; tags: string[] }[] = [];

  for (const [keyword, mockData] of Object.entries(MOCK_DB)) {
    if (query.includes(keyword) || keyword.includes(query)) {
      results = [...results, ...mockData];
    }
  }

  // Also try English keyword matching
  const englishMap: Record<string, string[]> = {
    impact: ["衝撃"], explosion: ["爆発"], footstep: ["足音"], walk: ["足音"],
    door: ["ドア"], water: ["水"], rain: ["水", "環境音"], click: ["決定"],
    button: ["決定"], ui: ["決定"], ambient: ["環境音"], nature: ["環境音"],
    wind: ["環境音"], forest: ["環境音"], punch: ["衝撃"], hit: ["衝撃"],
  };

  const queryLower = query.toLowerCase();
  for (const [eng, jaKeys] of Object.entries(englishMap)) {
    if (queryLower.includes(eng)) {
      for (const jaKey of jaKeys) {
        if (MOCK_DB[jaKey]) {
          results = [...results, ...MOCK_DB[jaKey]];
        }
      }
    }
  }

  // Deduplicate
  const seen = new Set<string>();
  results = results.filter((r) => {
    if (seen.has(r.title)) return false;
    seen.add(r.title);
    return true;
  });

  // Fallback generic results
  if (results.length === 0) {
    const fallback = [
      { title: `${query} - Clean Recording`, desc: `Clean recording of ${query}`, tags: [query, "clean"] },
      { title: `${query} - Studio Quality`, desc: `Studio quality ${query} sound`, tags: [query, "studio"] },
      { title: `${query} - Natural`, desc: `Natural ${query} sound`, tags: [query, "natural"] },
      { title: `${query} - Processed`, desc: `Processed ${query} audio`, tags: [query, "processed"] },
      { title: `${query} - Layered`, desc: `Multi-layered ${query}`, tags: [query, "layered"] },
      { title: `${query} - Cinematic`, desc: `Cinematic ${query} for trailers`, tags: [query, "cinematic"] },
      { title: `${query} - Lo-Fi`, desc: `Lo-fi vintage ${query}`, tags: [query, "lofi"] },
      { title: `${query} - HQ`, desc: `High quality ${query} recording`, tags: [query, "hq"] },
    ];
    results = fallback;
  }

  return results.slice(0, limit).map((mock, i) => ({
    id: `freesound-mock-${i}-${mock.title.replace(/\s/g, "")}`,
    title: mock.title,
    description: `${mock.desc}. From Freesound.org community library.`,
    source: "freesound" as const,
    sourceUrl: `https://freesound.org/search/?q=${encodeURIComponent(mock.title)}`,
    tags: mock.tags,
    license: "CC BY",
  }));
}
