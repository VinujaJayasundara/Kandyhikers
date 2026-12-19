// The starting categories and places. Used until an admin saves changes at /admin/catalog,
// after which the saved copy (Redis / data/explore.json) is used instead.
// Short descriptions and durations for places without a trip page are draft copy: check before launch.
// Each place's detail page text lives in placeDetails.ts.

import { IMG, trips } from "./trips";
import type { Catalog, Category, Place } from "./explore";
import { photoCredits } from "./photoCredits";

const categories: Category[] = [
  { id: "cultural", name: "Cultural Tourism", tagline: "The Cultural Triangle and more: ancient cities, cave temples and sacred relics.", color: "red", icon: "landmark" },
  { id: "eco", name: "Eco Tourism", tagline: "Rainforests, cloud forests and wild mountain ranges, explored gently.", color: "teal", icon: "leaf" },
  { id: "community", name: "Community-Based Tourism", tagline: "Stay, cook and walk with village families, on their terms.", color: "rose", icon: "users" },
  {
    id: "sports",
    name: "Sports Tourism",
    tagline: "Rafting, diving and paragliding: adventure on the water and in the air.",
    color: "blue",
    icon: "waves",
    groups: [
      { id: "water", name: "Water" },
      { id: "air", name: "Air" },
    ],
  },
  { id: "hikes", name: "Hikes", tagline: "Ridges, summits and tea-country trails, led by local guides.", color: "leaf", icon: "mountain" },
  { id: "gems", name: "Gems", tagline: "See how Sri Lanka's sapphires are mined, cut and polished.", color: "violet", icon: "gem" },
  { id: "spices", name: "Spices", tagline: "Spice gardens and cinnamon estates: smell, taste and learn.", color: "amber", icon: "sprout" },
  { id: "handicrafts", name: "Handicrafts", tagline: "Masks, brass, lace and batik, made by families who've done it for generations.", color: "fuchsia", icon: "palette" },
  { id: "waterfalls", name: "Waterfalls", tagline: "The island's tallest and most beautiful falls, from Ella to Horton Plains.", color: "sky", icon: "droplets" },
  { id: "caves", name: "Caves", tagline: "Legendary caves and hidden pools, reached on foot.", color: "stone", icon: "flashlight" },
  { id: "safaris", name: "Safaris", tagline: "Leopards, elephants and birdlife. Pick one park or several.", color: "ochre", icon: "binoculars" },
  { id: "beaches", name: "Beaches", tagline: "Surf bays, quiet coves and reefs on the south and east coasts.", color: "orange", icon: "palm" },
  { id: "untouched", name: "Untouched Destinations", tagline: "Rare cultural and jungle experiences most travellers never see.", color: "olive", icon: "compass" },
];

/** Places that open an existing trip page (image, duration and seasonal badge come from the trip). */
const tripPlace = (slug: string, category: string, extra: Partial<Place> = {}): Place => {
  const t = trips.find((x) => x.slug === slug);
  if (!t) throw new Error(`exploreDefaults: unknown trip ${slug}`);
  return { id: slug, name: t.title, category, blurb: t.summary, trip: slug, ...extra };
};

/** Safari parks and beaches come from the stops on their trip pages, so the two stay in step. */
const fromStops = (tripSlug: string, category: string, region: (id: string) => Place["region"]): Place[] =>
  (trips.find((t) => t.slug === tripSlug)?.stops?.items ?? []).map((s) => ({
    id: s.id,
    name: s.name,
    category,
    region: region(s.id),
    blurb: s.blurb,
    duration: tripSlug === "national-parks-safari" ? "Half or full day" : "1 day or more",
    image: s.image,
    trip: tripSlug,
  }));

const parkRegion: Record<string, Place["region"]> = {
  yala: "south",
  wilpattu: "triangle",
  minneriya: "triangle",
  udawalawe: "south",
  wasgamuwa: "triangle",
  kumana: "east",
  "horton-plains": "hills",
};
const eastBeaches = new Set(["arugam-bay", "nilaveli", "pasikudah", "uppuveli"]);

const places: Place[] = [
  // Cultural
  tripPlace("sigiriya-rock-fortress", "cultural", { region: "triangle" }),
  { id: "dambulla-cave-temple", name: "Dambulla Cave Temple", category: "cultural", region: "triangle", duration: "Half day", blurb: "Five painted cave shrines under a huge granite rock, filled with Buddha statues and murals over 2,000 years old." },
  tripPlace("sacred-kandy-tour", "cultural", { name: "Temple of the Sacred Tooth Relic, Kandy", region: "hills" }),
  { id: "polonnaruwa", name: "Polonnaruwa Ancient City", category: "cultural", region: "triangle", duration: "Full day", blurb: "The medieval royal capital: palaces, stupas and the great carved Buddhas of Gal Vihara, best explored by bicycle." },
  { id: "anuradhapura", name: "Anuradhapura Sacred City", category: "cultural", region: "triangle", duration: "Full day", blurb: "Sri Lanka's first capital, with giant white stupas and the sacred Bodhi tree, one of the oldest planted trees in the world." },
  tripPlace("galle-fort-heritage-tour", "cultural", { region: "south" }),
  tripPlace("padayathra", "cultural", { region: "east" }),

  // Eco
  { id: "kandy-nature", name: "Kandy", category: "eco", region: "hills", duration: "Half day", blurb: "Forest reserves, the Royal Botanic Gardens and green hills on the edge of the city, our home base.", image: IMG.kandyLake },
  { id: "peak-wilderness", name: "Peak Wilderness Sanctuary", category: "eco", region: "hills", duration: "1–2 days", blurb: "The protected forest around Adam's Peak, rich in endemic birds, streams and misty montane forest.", image: IMG.peaksClouds },
  tripPlace("knuckles-mountain-range", "eco", { id: "knuckles-eco", name: "Knuckles Mountain Range", region: "hills" }),
  { id: "sinharaja", name: "Rainforests: Sinharaja Forest Reserve", category: "eco", region: "south", duration: "Full day", blurb: "The island's last large lowland rainforest and a UNESCO site, with mixed flocks of endemic birds.", image: IMG.forest },
  { id: "horton-plains-eco", name: "Cloud forests & misty mountains: Horton Plains", category: "eco", region: "hills", duration: "Half day", blurb: "Highland grassland and cloud forest at 2,000 m, ending at the World's End cliff.", image: IMG.hortonPlains },
  tripPlace("nuwara-eliya-tour", "eco", { region: "hills" }),

  // Community
  { id: "heeloya-village", name: "Heeloya Village Experience (Knuckles)", category: "community", region: "hills", duration: "1–2 days", blurb: "Stay with a farming village in the Knuckles valley: paddy fields, river walks and home-cooked meals with your hosts.", image: IMG.devilsVillage },
  { id: "sigiriya-village", name: "Sigiriya Village Experience", category: "community", region: "triangle", duration: "Half day", blurb: "A village walk, a bullock-cart ride and farm-to-table cooking with a local family near Sigiriya." },

  // Sports: water
  { id: "white-water-rafting", name: "White-water rafting", category: "sports", group: "water", region: "hills", duration: "Half day", blurb: "Grade 2–3 rapids on the Kelani River at Kitulgala, with trained rafting crews." },
  { id: "boat-safaris", name: "Boat safaris", category: "sports", group: "water", region: "south", duration: "Half day", blurb: "Mangrove and river safaris (Madu Ganga, Bentota) for crocodiles, monitor lizards and birds." },
  tripPlace("sri-lanka-diving-experience", "sports", { name: "Scuba diving", group: "water", region: "south" }),
  { id: "snorkeling", name: "Snorkeling", category: "sports", group: "water", region: "east", duration: "Half day", blurb: "Clear, shallow reefs at Pigeon Island (east) and Hikkaduwa (south), depending on the season.", image: IMG.coral },
  // Sports: air
  { id: "paragliding", name: "Paragliding", category: "sports", group: "air", region: "hills", duration: "Half day", blurb: "Tandem flights with licensed pilots over the hill country, weather permitting." },
  { id: "hot-air-ballooning", name: "Hot air ballooning", category: "sports", group: "air", region: "triangle", duration: "Half day", blurb: "Sunrise balloon flights over the jungle, lakes and rock fortresses of the Cultural Triangle." },
  { id: "paramotoring", name: "Paramotoring", category: "sports", group: "air", region: "south", duration: "Half day", blurb: "Powered paraglider flights along the coast with a certified pilot." },
  { id: "skydiving", name: "Skydiving", category: "sports", group: "air", duration: "Full day", blurb: "Tandem skydives on special event days, run by licensed operators. Ask us for the next dates." },

  // Hikes: every hike already on the site
  ...trips.filter((t) => t.category === "hiking").map((t) => tripPlace(t.slug, "hikes")),

  // Gems
  { id: "ratnapura-gems", name: "Ratnapura gem mines & gem museum", category: "gems", region: "south", duration: "Full day", blurb: "Visit a working gem pit in the 'City of Gems' and a gem museum, with expert explanations of sapphires and more." },
  { id: "gem-cutting", name: "Traditional gem mining & cutting", category: "gems", region: "south", duration: "Half day", blurb: "Watch miners wash gravel by hand, then see gems cut and polished on traditional lathes." },

  // Spices
  { id: "matale-spice-gardens", name: "Matale spice gardens", category: "spices", region: "hills", duration: "Half day", blurb: "Walk among pepper, cardamom, cloves and nutmeg, and learn how spices are used in cooking and Ayurveda." },
  { id: "cinnamon-plantations", name: "Cinnamon plantations (south coast)", category: "spices", region: "south", duration: "Half day", blurb: "See true Ceylon cinnamon peeled and rolled by hand on a south-coast estate." },

  // Handicrafts
  { id: "ambalangoda-masks", name: "Ambalangoda traditional masks", category: "handicrafts", region: "south", duration: "Half day", blurb: "Hand-carved, hand-painted masks for devil dances and folk theatre, with a small mask museum." },
  { id: "dumbara-mats", name: "Dumbara mat weaving (Kandy area)", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Watch weavers make colourful patterned mats from dyed hana fibre on hand looms, near Kandy." },
  { id: "pilimathalawa-brass", name: "Pilimathalawa brass work", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Traditional brass casting and engraving in a village of craftsmen just outside Kandy." },
  { id: "beeralu-lace", name: "Beeralu lace (Galle)", category: "handicrafts", region: "south", duration: "Half day", blurb: "Delicate bobbin lace made by hand, a craft brought by the Portuguese and kept alive around Galle." },
  { id: "batik-workshops", name: "Batik workshops", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Learn wax-and-dye batik and make your own piece to take home." },

  // Waterfalls
  { id: "ravana-falls", name: "Ravana Falls (Ella)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A wide, tiered waterfall beside the Ella road, linked to the Ramayana legend.", image: "/images/guests/guests-08.jpg" },
  { id: "diyaluma-falls", name: "Diyaluma Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "One of the island's highest falls, with natural rock pools to swim in at the top." },
  { id: "bambarakanda-falls", name: "Bambarakanda Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "Sri Lanka's tallest waterfall, dropping 263 m through pine forest." },
  { id: "st-clairs-devon", name: "St. Clair's and Devon Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "Two famous falls in the tea country around Talawakelle, best seen on the drive to Nuwara Eliya.", image: IMG.waterfall },
  { id: "bakers-falls", name: "Baker's Falls (Horton Plains)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A pretty waterfall on the Horton Plains walking loop, on the way back from World's End." },
  { id: "dunhinda-falls", name: "Dunhinda Falls (Badulla)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A misty, veil-like waterfall reached by a short forest walk near Badulla." },

  // Caves
  { id: "nuwaragala-cave", name: "Nuwaragala Cave", category: "caves", region: "east", duration: "Full day", blurb: "A huge rock and cave complex in the eastern jungle, with ancient inscriptions and wide views." },
  { id: "knuckles-caves", name: "Caves of the Knuckles Mountain Range", category: "caves", region: "hills", duration: "Full day", blurb: "Rock shelters and caves along the Knuckles trails, some once used by monks and villagers.", image: IMG.tent },
  tripPlace("ravana-cave-ella", "caves", { id: "ravana-cave", region: "hills" }), // also called Nil Diya Pokuna

  // Safaris and beaches (from the trip pages)
  ...fromStops("national-parks-safari", "safaris", (id) => parkRegion[id]),
  ...fromStops("sri-lanka-beach-escapes", "beaches", (id) => (eastBeaches.has(id) ? "east" : "south")),

  // Untouched destinations
  ...trips.filter((t) => t.hidden).map((t) => tripPlace(t.slug, "untouched", { region: "east" })),
];

/** Places without their own photo use the Wikimedia Commons photo saved as /images/commons/<id>.jpg (see photoCredits.ts). */
const withPhotos = places.map((p) => {
  const commons = `/images/commons/${p.id}.jpg`;
  return p.image || !photoCredits[commons] ? p : { ...p, image: commons };
});

export const defaultCatalog: Catalog = { categories, places: withPhotos };
