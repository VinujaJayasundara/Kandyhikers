// Small, client-safe pieces shared by server and client components.
// Keep heavy trip content in trips.ts so it never ships to the browser.

export type Category = "hiking" | "cultural" | "wildlife" | "beach";
export type Difficulty = "Easy" | "Moderate" | "Moderate to Challenging" | "Challenging";

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

const own = (name: string) => `/images/${name}.jpg`;

export const IMG = {
  // Real Sri Lanka photos from the business (moved over from the WordPress site),
  // served from /public/images. sigiriya + pidurangala are free Pexels photos.
  pidurangala: own("pidurangala-view"),
  sigiriya: own("sigiriya-rock"),
  sigiriyaFrescoes: own("sigiriya-frescoes"),
  sigiriyaLionPaw: own("sigiriya-lion-paw"),
  sigiriyaWaterGardens: own("sigiriya-water-gardens"),
  // Ella Rock: the business's own photos from a guided group hike.
  ellaGuests: own("ella-guests-summit"),
  ellaDescent: own("ella-rock-descent"),
  ellaGuide: own("ella-guide-trail"),
  ellaValley: own("ella-valley-view"),
  // Hanthana: the business's own photos.
  hanthanaRidge: own("hanthana-ridge-panorama"),
  hanthanaGuide: own("hanthana-guide-rock"),
  hanthanaSummit: own("hanthana-summit-hikers"),
  hanthanaPeak: own("hanthana-peak"),
  hanthanaRange: own("hanthana-range"),
  hanthanaPines: own("hanthana-pine-forest"),
  // Galle Fort
  galleAerial: own("galle-fort-aerial"),
  galleLighthouse: own("galle-lighthouse"),
  galleChurch: own("galle-all-saints-church"),
  galleMosque: own("galle-meeran-mosque"),
  // Devil's Staircase: the business's own photos.
  devilsRoad: own("devils-staircase-dirt-road"),
  devilsValley: own("devils-staircase-valley"),
  devilsWaterfall: own("devils-staircase-waterfall"),
  devilsGuide: own("devils-staircase-guide-bikes"),
  devilsVillage: own("devils-staircase-estate-village"),
  // Pekoe Trail
  pekoeRidge: own("pekoe-hiker-ridge"),
  pekoeTeaPath: own("pekoe-tea-path"),
  pekoeGroup: own("pekoe-group-walk"),
  pekoeTeaHills: own("pekoe-tea-hills"),
  pekoeBridge: own("pekoe-bridge"),
  pekoeForest: own("pekoe-forest"),
  forest: own("forest-waterfall"),
  campfire: own("guests-with-guide"),
  hikerValley: own("hikers-plains-road"),
  tent: own("rock-shelter-view"),
  mistyHiker: own("misty-peak"),
  trail: own("devils-staircase-trail"),
  diver: own("diver"),
  elephant: own("safari-elephants-jeep"),
  elephants: own("elephant-herd"),
  tea: own("tea-estate"),
  // Nuwara Eliya
  hillSunrise: own("hill-country-sunrise"),
  gregoryLake: own("gregory-lake"),
  seethaAmman: own("seetha-amman-temple"),
  moonPlains: own("moon-plains"),
  hortonPlains: own("horton-plains-stream"),
  kandy: own("kandy-temple-of-the-tooth"),
  pekoeTrail: own("pekoe-trail-hike"),
  peaksClouds: own("misty-grassland"),
  mountains: own("mountain-ridge"),
  padayathra: own("padayathra-pilgrims"),
  ravanaCave: own("ravana-cave"),
  trainTunnel: own("train-tunnel"),
  coral: own("coral-reef"),
  knucklesGuide: own("knuckles-guide"),
  kandyCity: own("kandy-city"),
  kandyLake: own("kandy-temple-lake"),
  bahirawakanda: own("bahirawakanda-buddha"),
  waterfall: own("waterfall"),
  guideIvor: own("guide-ivor-jayasundara"),
  guideVinuja: own("guide-vinuja-jayasundara"),
  // Still stock (Unsplash) — no own photos of these yet.
  nineArch: u("1566296314736-6eaac1ca0cb9"),
  beachPalms: u("1580910527739-556eb89f9d65"),
  beachWhite: u("1586500036706-41963de24d8b"),
  boats: u("1552055568-f8c4fb8c6320"),
  leopard: u("1456926631375-92c8ce872def"),
};

export const categories: Record<Category, { label: string; blurb: string; image: string }> = {
  hiking: {
    label: "Hikes & Treks",
    blurb: "Cloud forests, tea-country ridgelines and summit sunrises around Kandy and the hill country.",
    image: IMG.trail,
  },
  cultural: {
    label: "Cultural Tours",
    blurb: "Ancient rock fortresses, sacred temples and colonial forts with guides who grew up beside them.",
    image: IMG.sigiriya,
  },
  wildlife: {
    label: "Wildlife & Safari",
    blurb: "Leopards, elephants and birdlife in Sri Lanka's national parks, with responsible operators.",
    image: IMG.leopard,
  },
  beach: {
    label: "Beach & Diving",
    blurb: "Reef dives, quiet bays and coastal escapes to wind down after the mountains.",
    image: IMG.beachPalms,
  },
};

/* ───────── Hikes vs tours ─────────
   Every trip is either a Hike (the hiking category) or a Tour (everything else).
   Colours are fixed site-wide: green = hike, blue = tour (see --color-hike / --color-tour). */
export type Kind = "hike" | "tour";
export const kindOf = (c: Category): Kind => (c === "hiking" ? "hike" : "tour");
export const kindLabel: Record<Kind, { one: string; many: string }> = {
  hike: { one: "Hike", many: "Hikes" },
  tour: { one: "Tour", many: "Tours" },
};
/** Categories that count as tours, i.e. the "type of experience" filter for tours. */
export const tourTypes = (Object.keys(categories) as Category[]).filter((c) => kindOf(c) === "tour");

/* ───────── Duration groups for filtering ───────── */
export type DurationGroup = "half" | "full" | "multi";
export const durationLabel: Record<DurationGroup, string> = {
  half: "Half day (up to 6 hrs)",
  full: "Full day",
  multi: "Multi-day",
};
/** Which duration groups a free-text duration ("4–6 hrs", "Half or full day", "2–4 days") falls into. */
export function durationGroups(duration: string): DurationGroup[] {
  const d = duration.toLowerCase();
  const out = new Set<DurationGroup>();
  if (/half|hrs?\b|hours?/.test(d)) out.add("half");
  if (/full/.test(d)) out.add("full");
  if (/multi|days|per stage/.test(d)) out.add("multi");
  if (/per stage/.test(d)) out.add("full"); // each stage is a day walk
  if (!out.size) out.add("full");
  return [...out];
}

export function formatPrice(trip: { priceFrom: number | null }) {
  if (trip.priceFrom === null) return "Price on request";
  return `LKR ${trip.priceFrom.toLocaleString("en-US")}`;
}
