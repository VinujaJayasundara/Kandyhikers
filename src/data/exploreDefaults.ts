// The starting categories and places. Used until an admin saves changes at /admin/catalog,
// after which the saved copy (Redis / data/explore.json) is used instead.
// Short descriptions and durations for places without a trip page are draft copy: check before launch.
// Each place's detail page text lives in placeDetails.ts.

import { IMG, trips } from "./trips";
import type { Catalog, Category, Place } from "./explore";
import { photoCredits } from "./photoCredits";

const categories: Category[] = [
  { id: "cultural", name: "UNESCO Cultural Sites", tagline: "The Cultural Triangle and more: ancient cities, cave temples and sacred relics.", color: "red", icon: "landmark" },
  { id: "eco", name: "Nature & Rainforests", tagline: "Rainforests, cloud forests and wild mountain ranges, explored gently.", color: "teal", icon: "leaf" },
  { id: "safaris", name: "Wildlife Safaris", tagline: "Leopards, elephants and birdlife. Pick one park or several.", color: "ochre", icon: "binoculars" },
  { id: "beaches", name: "Beaches", tagline: "Surf bays, quiet coves and reefs on the south and east coasts.", color: "orange", icon: "palm" },
  { id: "community", name: "Village Life", tagline: "Stay, cook and walk with village families, on their terms.", color: "rose", icon: "users" },
  {
    id: "sports",
    name: "Water Adventures",
    tagline: "White-water rafting, river safaris, diving and snorkeling.",
    color: "blue",
    icon: "waves",
  },
  { id: "hikes", name: "Hiking", tagline: "Ridges, summits and tea-country trails, led by local guides.", color: "leaf", icon: "mountain" },
  { id: "cycling", name: "Cycling", tagline: "Bike rides through tea estates, past lakes and along quiet village lanes.", color: "indigo", icon: "bike", image: "/images/cycling-lake.jpg" },
  { id: "waterfalls", name: "Waterfalls", tagline: "The island's tallest and most beautiful falls, from Ella to Horton Plains.", color: "sky", icon: "droplets" },
  { id: "caves", name: "Caves", tagline: "Legendary caves and hidden pools, reached on foot.", color: "stone", icon: "flashlight" },
  { id: "handicrafts", name: "Arts & Crafts", tagline: "Masks, brass, lace and batik, made by families who've done it for generations.", color: "fuchsia", icon: "palette" },
  { id: "untouched", name: "Hidden Sri Lanka", tagline: "Rare cultural and jungle experiences most travellers never see.", color: "olive", icon: "compass" },
  { id: "shows", name: "Cultural Shows", tagline: "The Kandyan cultural show, fire walking and the great Esala Perahera procession.", color: "orange", icon: "camera" },
  { id: "gems", name: "Gems & Mining", tagline: "See how Sri Lanka's sapphires are mined, cut and polished.", color: "violet", icon: "gem", image: "/images/gems-colours.jpg" },
  { id: "spices", name: "Spice Gardens", tagline: "Spice gardens and cinnamon estates: smell, taste and learn.", color: "amber", icon: "sprout", image: "/images/spices.jpg" },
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
    gallery: s.gallery,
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
  { id: "polonnaruwa", name: "Polonnaruwa Ancient City", category: "cultural", region: "triangle", duration: "Full day", blurb: "The medieval royal capital: palaces, stupas and the great carved Buddhas of Gal Vihara." },
  { id: "anuradhapura", name: "Anuradhapura Sacred City", category: "cultural", region: "triangle", duration: "Full day", blurb: "Sri Lanka's first capital, with giant white stupas and the sacred Bodhi tree, one of the oldest planted trees in the world." },
  tripPlace("galle-fort-heritage-tour", "cultural", { region: "south" }),
  tripPlace("padayathra", "cultural", { region: "east" }),

  // Eco
  { id: "peradeniya", name: "Royal Botanic Gardens, Peradeniya", category: "eco", region: "hills", duration: "Half day", blurb: "Sri Lanka's oldest and largest botanic garden, just outside Kandy: orchids, giant bamboo, palm avenues and huge old trees.", gallery: ["/images/commons/peradeniya-2.jpg"] },
  { id: "kandyan-dance", name: "Kandyan cultural show", category: "shows", region: "hills", duration: "1 hour, evenings", blurb: "Drummers, acrobatic dancers in silver headdresses and a fire-walking finale, in an evening show in Kandy." },
  { id: "esala-perahera", name: "Kandy Esala Perahera", category: "shows", region: "hills", duration: "Evenings, July or August", blurb: "Ten nights of procession through Kandy with decorated elephants, dancers, drummers and fire performers.", image: "/images/commons/kandy-perahera.jpg" },
  { id: "udawattakele", name: "Udawatta Kele Forest Reserve", category: "eco", region: "hills", duration: "2–3 hours", blurb: "The old royal forest right above the Temple of the Tooth: shady trails, giant lianas, monkeys and lots of birds.", gallery: ["/images/commons/udawattakele-2.jpg"] },
  { id: "dunumadalawa", name: "Dunumadalawa Forest Reserve", category: "eco", region: "hills", duration: "Half day", blurb: "A quiet forest reserve on the hills above Kandy, around the old Wakarawatta reservoir, with walking trails and a nature centre.", gallery: ["/images/commons/dunumadalawa-2.jpg"] },
  { id: "ambuluwawa", name: "Ambuluwawa Tower & Biodiversity Complex", category: "eco", region: "hills", duration: "Half day", blurb: "A forested peak near Gampola crowned by a white spiral tower, with wide views over the hills and mountains around Kandy.", image: "/images/ambuluwawa-wide.jpg", gallery: ["/images/ambuluwawa-tower-full.jpg"] },
  { id: "kandy-nature", name: "Kandy", category: "eco", region: "hills", duration: "Half day", blurb: "Forest reserves, the Royal Botanic Gardens and green hills on the edge of the city, our home base." },
  { id: "peak-wilderness", name: "Peak Wilderness Sanctuary", category: "eco", region: "hills", duration: "1–2 days", blurb: "The protected forest around Adam's Peak, rich in endemic birds, streams and misty montane forest." },
  tripPlace("knuckles-mountain-range", "eco", { id: "knuckles-eco", name: "Knuckles Mountain Range", region: "hills" }),
  { id: "sinharaja", name: "Rainforests: Sinharaja Forest Reserve", category: "eco", region: "south", duration: "Full day", blurb: "The island's last large lowland rainforest and a UNESCO site, with mixed flocks of endemic birds." },
  { id: "horton-plains-eco", name: "Cloud forests & misty mountains: Horton Plains", category: "eco", region: "hills", duration: "Half day", blurb: "Highland grassland and cloud forest at 2,000 m, ending at the World's End cliff.", image: IMG.hortonPlains },
  tripPlace("nuwara-eliya-tour", "eco", { region: "hills" }),

  // Community
  { id: "heeloya-village", name: "Heeloya Village Experience (Knuckles)", category: "community", region: "hills", duration: "1–2 days", blurb: "Stay with a farming village in the Knuckles valley: paddy fields, river walks and home-cooked meals with your hosts." },
  { id: "sigiriya-village", name: "Sigiriya Village Experience", category: "community", region: "triangle", duration: "Half day", blurb: "A village walk, a bullock-cart ride and farm-to-table cooking with a local family near Sigiriya." },

  // Water adventures
  { id: "white-water-rafting", name: "White-water rafting", category: "sports", region: "hills", duration: "Half day", blurb: "Grade 2–3 rapids on the Kelani River at Kitulgala, with trained rafting crews." },
  { id: "boat-safaris", name: "Boat safaris", category: "sports", region: "south", duration: "Half day", blurb: "Mangrove and river safaris (Madu Ganga, Bentota) for crocodiles, monitor lizards and birds." },
  tripPlace("sri-lanka-diving-experience", "sports", { name: "Scuba diving", region: "south" }),
  { id: "snorkeling", name: "Snorkeling", category: "sports", region: "east", duration: "Half day", blurb: "Clear, shallow reefs at Pigeon Island (east) and Hikkaduwa (south), depending on the season." },

  // Cycling
  { id: "tea-plantation-bike-ride", name: "Bike ride around the tea plantations", category: "cycling", region: "hills", duration: "Half day", blurb: "A guided mountain-bike ride on estate roads through the tea plantations near Kandy, with lake and valley views along the way.", image: "/images/cycling-tea-estate.jpg", gallery: ["/images/cycling-lake.jpg", "/images/cycling-viewpoint.jpg", "/images/cycling-rider-lake.jpg", "/images/cycling-group.jpg"] },

  // Hikes: every hike already on the site
  ...trips.filter((t) => t.category === "hiking").map((t) => tripPlace(t.slug, "hikes")),

  // Gems
  { id: "kandy-gems", name: "Gem museums & gem shops in Kandy", category: "gems", region: "hills", duration: "2–3 hours", blurb: "See sapphires, rubies, cat's eyes and moonstones at a gem museum in Kandy, watch stones being cut, and browse licensed gem shops.", image: "/images/gems-colours.jpg" },
  { id: "gem-cutting", name: "Traditional gem mining & cutting", category: "gems", region: "south", duration: "Half day", blurb: "Watch miners wash gravel by hand, then see gems cut and polished on traditional lathes." },

  // Spices
  { id: "matale-spice-gardens", name: "Matale spice gardens", category: "spices", region: "hills", duration: "Half day", blurb: "Walk among pepper, cardamom, cloves and nutmeg, and learn how spices are used in cooking and Ayurveda.", image: "/images/spices.jpg" },
  { id: "cinnamon-plantations", name: "Cinnamon plantations (south coast)", category: "spices", region: "south", duration: "Half day", blurb: "See true Ceylon cinnamon peeled and rolled by hand on a south-coast estate." },

  // Handicrafts
  { id: "ambalangoda-masks", name: "Ambalangoda traditional masks", category: "handicrafts", region: "south", duration: "Half day", blurb: "Hand-carved, hand-painted masks for devil dances and folk theatre, with a small mask museum." },
  { id: "dumbara-mats", name: "Dumbara mat weaving (Kandy area)", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Watch weavers make colourful patterned mats from dyed hana fibre on hand looms, near Kandy." },
  { id: "pilimathalawa-brass", name: "Pilimathalawa brass work", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Traditional brass casting and engraving in a village of craftsmen just outside Kandy." },
  { id: "beeralu-lace", name: "Beeralu lace (Galle)", category: "handicrafts", region: "south", duration: "Half day", blurb: "Delicate bobbin lace made by hand, a craft brought by the Portuguese and kept alive around Galle." },
  { id: "batik-workshops", name: "Batik workshops", category: "handicrafts", region: "hills", duration: "Half day", blurb: "Learn wax-and-dye batik and make your own piece to take home." },

  // Waterfalls
  { id: "ravana-falls", name: "Ravana Falls (Ella)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A wide, tiered waterfall beside the Ella road, linked to the Ramayana legend.", image: "/images/ravana-falls.jpg", gallery: ["/images/ravana-falls-guests.jpg"] },
  { id: "ramboda-falls", name: "Ramboda Falls", category: "waterfalls", region: "hills", duration: "1–2 hours", blurb: "A tall, powerful waterfall beside the Kandy to Nuwara Eliya road, with a short path to the viewpoint at its base.", image: "/images/ramboda-falls.jpg" },
  { id: "sera-ella", name: "Sera Ella", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A wide, curtain-like waterfall on the edge of the Knuckles range, falling into a green pool surrounded by forest.", image: "/images/sera-ella.jpg" },
  { id: "diyaluma-falls", name: "Diyaluma Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "One of the island's highest falls, with natural rock pools to swim in at the top." },
  { id: "bambarakanda-falls", name: "Bambarakanda Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "Sri Lanka's tallest waterfall, dropping 263 m through pine forest." },
  { id: "st-clairs-devon", name: "St. Clair's and Devon Falls", category: "waterfalls", region: "hills", duration: "Half day", blurb: "Two famous falls in the tea country around Talawakelle, best seen on the drive to Nuwara Eliya." },
  { id: "bakers-falls", name: "Baker's Falls (Horton Plains)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A pretty waterfall on the Horton Plains walking loop, on the way back from World's End." },
  { id: "dunhinda-falls", name: "Dunhinda Falls (Badulla)", category: "waterfalls", region: "hills", duration: "Half day", blurb: "A misty, veil-like waterfall reached by a short forest walk near Badulla." },

  // Caves
  { id: "maha-oya-hot-springs", name: "Maha Oya hot water springs", category: "untouched", region: "east", duration: "1–2 hours", blurb: "Seven natural hot springs in small wells near Maha Oya, each a different temperature, used by locals for bathing." },
  { id: "rajagala", name: "Rajagala ruins, Ampara", category: "untouched", region: "east", duration: "Half day", blurb: "An ancient forest monastery on a rocky hill near Ampara, with stone pillars, stupas, drip-ledge caves and old inscriptions.", gallery: ["/images/commons/rajagala-2.jpg"] },
  { id: "nuwaragala-cave", name: "Nuwaragala Cave", category: "caves", region: "east", duration: "Full day", blurb: "A huge rock and cave complex in the eastern jungle, with ancient inscriptions and wide views.", image: "/images/nuwaragala-cave.jpg" },
  { id: "knuckles-caves", name: "Caves of the Knuckles Mountain Range", category: "caves", region: "hills", duration: "Full day", blurb: "The cave behind Duwili Ella waterfall, the old Nitro Cave and other rock shelters along the Knuckles trails.", image: "/images/commons/knuckles-duwili-route.jpg" },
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
