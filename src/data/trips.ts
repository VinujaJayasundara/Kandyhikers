// All tours and hikes live here as one list of `Trip`s.
// Every trip is tailor-made, so prices are always on request.
// Everything marked `draft: true` holds estimated copy — confirm before launch.

import { IMG, type Category, type Difficulty } from "./catalog";
import { places, type Region } from "./destinations";
export { IMG, categories, type Category, type Difficulty } from "./catalog";


export interface Trip {
  slug: string;
  title: string;
  category: Category;
  destination: string;
  summary: string;
  overview: string;
  duration: string;
  difficulty: Difficulty;
  groupSize: string;
  highlights: string[];
  itinerary: { title: string; detail: string }[];
  included: string[];
  excluded: string[];
  bring: string[];
  images: string[];
  /** Which part of the first photo to keep in view when it is cropped (CSS object-position), e.g. "50% 15%" to keep the top. */
  coverFocus?: string;
  featured?: boolean;
  draft?: boolean;
  /** Places on the route (sights, beaches), or choices the guest picks (national parks). */
  stops?: TripStops;
  /** Part of the "Hidden Sri Lanka" collection: shown in its own section, with these hashtags. */
  hidden?: { tags: string[] };
  /** Seasonal trip: bookable only for dates inside the season an admin sets at /admin/seasons. */
  seasonal?: { usually: string; note: string };
}

export interface TripStop {
  id: string;
  name: string;
  blurb: string;
  /** Short extra line, e.g. best months. */
  meta?: string;
  /** Leave out until there is a real photo of this place; a placeholder tile is shown instead. */
  image?: string;
  /** More photos, shown on the place's own page. */
  gallery?: string[];
}

export interface TripStops {
  title: string;
  intro?: string;
  items: TripStop[];
  /** When set, guests tick the stops they want and the list goes into their enquiry. */
  pick?: { label: string };
}

/** Hashtags for the Hidden Sri Lanka collection. */
const HIDDEN_TAGS = ["#HiddenGem", "#IndigenousCulture", "#VeddaHeritage", "#JungleTrail", "#OffTheBeatenPath", "#AuthenticSriLanka"];

const STD_BRING = ["Comfortable hiking shoes", "1.5–2 L of water", "Rain jacket", "Sun protection", "Light snacks"];

export const trips: Trip[] = [
  // ───────────── Tours ─────────────
  {
    slug: "sigiriya-rock-fortress",
    title: "Sigiriya Rock Fortress Tour",
    category: "cultural",
    destination: "Sigiriya",
    summary: "Climb the 5th-century Lion Rock past frescoes and the mirror wall to a summit palace.",
    overview:
      "A guided day at Sri Lanka's most famous UNESCO site, the 5th-century rock fortress of King Kashyapa. We start early to beat the heat and the crowds and walk you through every part of it: the water gardens at the foot of the rock, the boulder gardens and terrace gardens, the painted frescoes, the mirror wall with its ancient poems and the giant Lion's Paw, before the final climb to the summit palace ruins and views across the central plains.",
    duration: "Full day",
    difficulty: "Moderate",
    groupSize: "1–3 people",
    highlights: ["Water, boulder and terrace gardens", "Frescoes and the mirror wall", "Lion's Paw terrace", "Summit palace ruins"],
    itinerary: [
      { title: "Early pick-up", detail: "Hotel pick-up in Kandy and drive to Sigiriya." },
      { title: "Gardens", detail: "Walk the water gardens, the boulder gardens and the terrace gardens at the foot of the rock." },
      { title: "Frescoes & mirror wall", detail: "Climb the spiral staircase to the frescoes, then follow the mirror wall." },
      { title: "Lion's Paw & summit", detail: "Pass between the giant Lion's Paw and climb to the summit palace ruins." },
      { title: "Lunch & return", detail: "Village lunch, then back to Kandy." },
    ],
    included: ["Certified guide", "Transport", "Bottled water"],
    excluded: ["Site entrance ticket", "Lunch", "Tips"],
    bring: STD_BRING,
    // Keep the rock (top of the photo) in view in the wide cover frame.
    coverFocus: "50% 15%",
    images: ["/images/sigiriya-guest-gardens.jpg", IMG.sigiriya, IMG.sigiriyaFrescoes, IMG.sigiriyaLionPaw, IMG.sigiriyaWaterGardens, IMG.pidurangala],
    featured: true,
    stops: {
      title: "What you'll see on the climb",
      intro: "Sigiriya is far more than the rock itself. In the order you reach them, these are the parts of the site we walk you through.",
      items: [
        {
          id: "water-gardens",
          name: "Water gardens",
          blurb: "Symmetrical pools, fountains and channels at the foot of the rock, some of the oldest landscaped gardens in the world. The fountains still work in the rainy season.",
          image: IMG.sigiriyaWaterGardens,
        },
        {
          id: "boulder-gardens",
          name: "Boulder gardens",
          blurb: "Winding paths between huge natural boulders, with rock shelters, caves and the notches of old buildings that once stood on top of them.",
          image: "/images/commons/sigiriya-boulder-garden.jpg",
        },
        {
          id: "terrace-gardens",
          name: "Terrace gardens",
          blurb: "Brick and stone terraces built up the lower slopes of the rock, linked by limestone staircases that lead to the start of the climb.",
          image: "/images/commons/sigiriya-terrace-garden.jpg",
        },
        {
          id: "frescoes",
          name: "Frescoes",
          blurb: "Up a spiral staircase in a sheltered pocket of the rock are the famous paintings of graceful women, still bright after some 1,500 years.",
          image: IMG.sigiriyaFrescoes,
        },
        {
          id: "mirror-wall",
          name: "Mirror wall",
          blurb: "A wall once polished so smooth the king could see his reflection. Visitors from the 8th century onwards scratched poems on it: some of the oldest writing in Sinhala.",
          image: "/images/commons/sigiriya-mirror-wall.jpg",
        },
        {
          id: "lion-paw",
          name: "Lion's Paw",
          blurb: "Two giant carved paws on a terrace halfway up, all that is left of the brick lion whose mouth was once the gateway to the summit. Sigiriya means 'Lion Rock'.",
          image: IMG.sigiriyaLionPaw,
        },
        {
          id: "summit",
          name: "Summit",
          blurb: "The ruins of King Kashyapa's palace, with its throne, pools and terraces, on top of the rock about 200 m above the plains, with views in every direction.",
          image: "/images/commons/sigiriya-summit.jpg",
        },
      ],
    },
  },
  {
    slug: "little-adams-peak-ella",
    title: "Little Adam's Peak (Ella)",
    category: "hiking",
    destination: "Ella",
    summary: "An easy climb through tea estates to a ridge-top view over Ella Gap.",
    overview:
      "A short, rewarding hike from Ella town: walk through the tea estates and climb the steps to the summit of Little Adam's Peak, with views across Ella Gap to Ella Rock and the southern plains. Go early for a cool start and soft morning light. We can stop at the Nine Arch Bridge on the way back if the train timings work in our favour.",
    duration: "Half day",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Ella Gap viewpoint", "Tea estate trail", "Summit Buddha statue", "Nine Arch Bridge"],
    itinerary: [
      { title: "Start in Ella", detail: "Early start from your hotel in Ella town." },
      { title: "Tea estate walk", detail: "Follow the path through the tea fields to the foot of the peak." },
      { title: "Summit", detail: "Climb the steps to the top for breakfast with a view over Ella Gap." },
      { title: "Nine Arch Bridge", detail: "Optional stop on the way back." },
    ],
    included: ["Certified guide", "Breakfast pack", "Bottled water"],
    excluded: ["Transport to Ella", "Tips"],
    bring: STD_BRING,
    images: ["/images/commons/little-adams-peak.jpg", "/images/commons/little-adams-peak-2.jpg", "/images/commons/little-adams-peak-3.jpg", IMG.nineArch, IMG.trainTunnel],
    featured: true,
  },
  {
    slug: "national-parks-safari",
    title: "National Parks Safari",
    category: "wildlife",
    destination: "Yala / Minneriya",
    summary: "Build your own safari across Yala, Wilpattu, Minneriya and more: leopards, elephant herds and rich birdlife.",
    overview:
      "Build your own safari: pick one park or several and we plan the route, the jeeps and the timing around the seasons. Yala for leopards, Minneriya for the elephant gathering, Wilpattu for quiet lakes, and more. We work with operators who keep a respectful distance from the animals.",
    duration: "Half day to multi-day",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Leopard tracking", "Elephant herds", "Birdwatching"],
    itinerary: [
      { title: "Pick-up", detail: "Early pick-up and drive to the park gate." },
      { title: "Game drive", detail: "3–4 hours tracking wildlife with a naturalist." },
      { title: "Return", detail: "Lunch stop and return." },
    ],
    included: ["Safari jeep", "Naturalist guide", "Bottled water"],
    excluded: ["Park entrance fees", "Meals", "Tips"],
    bring: ["Binoculars", "Neutral-coloured clothing", "Hat", "Sun protection"],
    images: ["/images/commons/national-parks-safari.jpg", "/images/commons/yala.jpg", "/images/commons/minneriya.jpg", "/images/commons/wilpattu.jpg", "/images/commons/udawalawe.jpg", "/images/commons/wasgamuwa.jpg", "/images/commons/kumana.jpg", "/images/commons/horton-plains-sambar.jpg"],
    featured: true,
    stops: {
      title: "Choose your national parks",
      intro: "Tick one or more parks. We'll suggest the best order, the best time of day and how many days you need.",
      pick: { label: "National parks" },
      items: [
        {
          id: "yala",
          name: "Yala",
          blurb: "Sri Lanka's most famous park, with one of the highest densities of leopards in the world, plus elephants, sloth bears and crocodiles.",
          meta: "South-east · best Feb – Jul",
          image: "/images/commons/yala.jpg",
        },
        {
          id: "wilpattu",
          name: "Wilpattu",
          blurb: "The island's largest park: quiet forest tracks around natural lakes (villus), with leopards, sloth bears and far fewer jeeps.",
          meta: "North-west · best Feb – Oct",
          image: "/images/commons/wilpattu.jpg",
        },
        {
          id: "minneriya",
          name: "Minneriya",
          blurb: "Home of \"The Gathering\": in the dry season hundreds of elephants come to graze on the shores of the ancient Minneriya tank.",
          meta: "Cultural Triangle · best Jul – Oct",
          image: "/images/commons/minneriya.jpg",
        },
        {
          id: "udawalawe",
          name: "Udawalawe",
          blurb: "Open grassland around a large reservoir, with elephant herds seen almost year-round. Close to the Elephant Transit Home.",
          meta: "South · all year",
          image: "/images/safari-elephant-calf.jpg",
          gallery: ["/images/safari-elephant-herd.jpg", "/images/safari-udawalawe-jeep.jpg", "/images/commons/udawalawe.jpg"],
        },
        {
          id: "wasgamuwa",
          name: "Wasgamuwa",
          blurb: "A wild, little-visited park between the Mahaweli and Amban rivers, known for big elephant herds and rich birdlife.",
          meta: "Central · best Jun – Sep",
          image: "/images/commons/wasgamuwa.jpg",
        },
        {
          id: "kumana",
          name: "Kumana",
          blurb: "A bird lover's park next to Yala, with mangrove lagoons that host huge nesting colonies, plus leopards and elephants.",
          meta: "East · best Apr – Jul",
          image: "/images/commons/kumana.jpg",
        },
        {
          id: "horton-plains",
          name: "Horton Plains",
          blurb: "Not a jeep safari but a highland walk: cloud forest and grassland at 2,000 m, ending at the World's End cliff. Look out for sambar deer.",
          image: "/images/commons/horton-plains-sambar.jpg",
          meta: "Hill country · best Jan – Mar",
        },
      ],
    },
  },
  {
    slug: "sri-lanka-diving-experience",
    title: "Sri Lanka Diving Experience",
    category: "beach",
    destination: "South coast",
    summary: "A beginner-friendly reef dive with a certified instructor. No experience needed.",
    overview:
      "Try scuba diving on a shallow reef with a certified instructor. The session covers a pool or shore briefing, kit fitting and a guided dive. Certified divers can book deeper wreck and reef dives.",
    duration: "Half day",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Coral reef", "Tropical fish", "Certified instructor"],
    itinerary: [
      { title: "Briefing", detail: "Safety briefing and equipment fitting." },
      { title: "Shallow practice", detail: "Practise skills in calm, shallow water." },
      { title: "Reef dive", detail: "Guided dive on the reef." },
    ],
    included: ["Full dive equipment", "Instructor", "Boat transfer"],
    excluded: ["Transport to the coast", "Underwater photos"],
    bring: ["Swimwear", "Towel", "Reef-safe sunscreen"],
    images: ["/images/diving-wreck-propeller.jpg", "/images/diving-wreck-deck.jpg", "/images/diving-wreck-guest.jpg", "/images/diving-coral.jpg", IMG.diver, IMG.coral, "/images/diving-wreck-car.jpg", IMG.boats],
  },
  {
    slug: "sacred-kandy-tour",
    title: "Sacred Kandy Tour",
    category: "cultural",
    destination: "Kandy",
    summary: "Temple of the Tooth (Sri Dalada Maligawa), the royal lake and a Kandyan cultural show.",
    overview:
      "A half-day walk through Sri Lanka's hill capital: the Temple of the Sacred Tooth Relic, the Kandy Lake promenade, the royal botanical gardens at Peradeniya and an evening cultural show.",
    duration: "Half day",
    difficulty: "Easy",
    groupSize: "1–12 people",
    highlights: ["Sri Dalada Maligawa", "Kandy Lake", "Peradeniya Gardens", "Kandyan cultural show"],
    itinerary: [
      { title: "Temple of the Tooth", detail: "Guided visit at puja time." },
      { title: "Lake walk", detail: "Stroll around Kandy Lake." },
      { title: "Cultural show", detail: "Evening Kandyan cultural show: dance, drumming and fire walking." },
    ],
    included: ["Certified guide", "Transport within Kandy"],
    excluded: ["Entrance tickets", "Tips"],
    bring: ["Clothing that covers shoulders and knees", "Socks for temple floors"],
    images: [IMG.kandy, IMG.kandyLake, IMG.bahirawakanda],
    draft: true,
  },
  {
    slug: "sri-lanka-beach-escapes",
    title: "Sri Lanka Beach Escapes",
    category: "beach",
    destination: "South & east coast",
    summary: "Unwind on palm-lined bays after your highland adventures.",
    overview:
      "A flexible coastal add-on. We arrange transfers and recommend stays on the south or east coast depending on the monsoon season, with optional snorkelling and whale-watching.",
    duration: "2–4 days",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Palm-lined bays", "Snorkelling", "Seasonal whale watching"],
    itinerary: [
      { title: "Transfer", detail: "Private transfer from Kandy to the coast." },
      { title: "Beach days", detail: "Free days with optional activities." },
    ],
    included: ["Transfers", "Trip planning"],
    excluded: ["Accommodation", "Activities"],
    bring: ["Swimwear", "Reef-safe sunscreen"],
    images: ["/images/beach-unawatuna-2.jpg", "/images/beach-mirissa.jpg", "/images/beach-arugam-bay.jpg", "/images/beach-tangalle.jpg", "/images/beach-pasikudah.jpg", "/images/beach-hikkaduwa.jpg", "/images/beach-bentota.jpg", "/images/beach-nilaveli.jpg", "/images/beach-uppuveli.jpg"],
    draft: true,
    stops: {
      title: "Beaches we can take you to",
      intro:
        "Sri Lanka has two beach seasons: the south and west coasts are best from November to April, the east coast from May to September. Tell us which beaches you like and we'll plan around the weather.",
      items: [
        {
          id: "weligama",
          name: "Weligama",
          blurb: "A wide, sandy bay with gentle waves: one of the best places on the island to take your first surf lesson.",
          meta: "South coast · Nov – Apr",
        },
        {
          id: "arugam-bay",
          image: "/images/beach-arugam-bay.jpg",
          name: "Arugam Bay",
          blurb: "A world-famous surf point with a laid-back village, close to Kumana National Park and the Pada Yatra route.",
          meta: "East coast · May – Sep",
        },
        {
          id: "unawatuna",
          image: "/images/beach-unawatuna-2.jpg",
          gallery: ["/images/beach-unawatuna.jpg", "/images/beach-jungle-beach.jpg"],
          name: "Unawatuna",
          blurb: "A sheltered, curved bay a few minutes from Galle Fort, with calm water for swimming and snorkelling.",
          meta: "South coast · Nov – Apr",
        },
        {
          id: "mirissa",
          image: "/images/beach-mirissa.jpg",
          name: "Mirissa",
          blurb: "Palm-backed beach and the island's best-known spot for blue whale and dolphin watching trips. Don't miss Coconut Tree Hill.",
          meta: "South coast · Nov – Apr",
        },
        {
          id: "nilaveli",
          image: "/images/beach-nilaveli.jpg",
          name: "Nilaveli",
          blurb: "Long, quiet white sand north of Trincomalee, with boat trips to snorkel the reefs of Pigeon Island.",
          meta: "East coast · May – Sep",
        },
        {
          id: "hikkaduwa",
          image: "/images/beach-hikkaduwa.jpg",
          name: "Hikkaduwa",
          blurb: "A lively beach town with a shallow reef where sea turtles often feed close to shore.",
          meta: "South-west coast · Nov – Apr",
        },
        {
          id: "bentota",
          image: "/images/beach-bentota.jpg",
          gallery: ["/images/beach-bentota-2.jpg"],
          name: "Bentota",
          blurb: "Golden sand where the Bentota river meets the sea, with river safaris, water sports and relaxed resorts.",
          meta: "West coast · Nov – Apr",
        },
        {
          id: "pasikudah",
          image: "/images/beach-pasikudah.jpg",
          name: "Pasikudah",
          blurb: "A huge, shallow lagoon-like bay where you can wade far out in calm, clear water. Great for families.",
          meta: "East coast · May – Sep",
        },
        {
          id: "tangalle",
          image: "/images/beach-tangalle.jpg",
          gallery: ["/images/beach-tangalle-2.jpg"],
          name: "Tangalle",
          blurb: "Quiet, wide beaches and coves on the deep south coast, near the Rekawa turtle nesting beach.",
          meta: "South coast · Nov – Apr",
        },
        {
          id: "uppuveli",
          image: "/images/beach-uppuveli.jpg",
          name: "Uppuveli (Trincomalee)",
          blurb: "A relaxed beach close to Trincomalee town, its temples and harbour, with whale and dolphin trips in season.",
          meta: "East coast · May – Sep",
        },
      ],
    },
  },
  {
    slug: "galle-fort-heritage-tour",
    title: "Galle Fort Heritage Tour",
    category: "cultural",
    destination: "Galle",
    summary: "Walk the ramparts of a 17th-century Dutch fort on the southern coast.",
    overview:
      "A guided walk inside the UNESCO-listed Galle Fort: ramparts, the lighthouse, colonial churches and the boutique lanes, finishing with a sunset on the walls.",
    duration: "Half day",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Fort ramparts", "Lighthouse", "Colonial architecture", "Sunset on the walls"],
    itinerary: [
      { title: "Ramparts", detail: "Walk the fort walls." },
      { title: "Old town", detail: "Lanes, churches and museums." },
      { title: "Sunset", detail: "Sunset from Flag Rock." },
    ],
    included: ["Certified guide"],
    excluded: ["Transport to Galle", "Museum tickets"],
    bring: ["Hat", "Sun protection", "Water"],
    images: [IMG.galleAerial, IMG.galleLighthouse, IMG.galleChurch, IMG.galleMosque],
    draft: true,
  },

  // ───────────── Hikes ─────────────
  {
    slug: "hanthana-mountain-range",
    title: "Hanthana Mountain Range",
    category: "hiking",
    destination: "Kandy",
    summary: "Seven peaks, misty grasslands and tea estates right on Kandy's doorstep.",
    overview:
      "The classic Kandy hike. The trail crosses grassland ridges and pine forest above the city, with views back over Kandy on clear mornings.",
    duration: "4–6 hrs",
    difficulty: "Moderate",
    groupSize: "1–12 people",
    highlights: ["Ridge-top views over Kandy", "Pine forest", "Tea estates"],
    itinerary: [
      { title: "Trailhead", detail: "Start near the Hanthana tea estate." },
      { title: "Ridge walk", detail: "Cross the grassland peaks." },
      { title: "Descent", detail: "Return through pine forest." },
    ],
    included: ["Certified guide", "Bottled water", "Snack pack"],
    excluded: ["Transport", "Tips"],
    bring: STD_BRING,
    images: [IMG.hanthanaRidge, IMG.hanthanaGuide, IMG.hanthanaSummit, IMG.hanthanaPeak, IMG.hanthanaRange, IMG.hanthanaPines],
    featured: true,
    draft: true,
  },
  {
    slug: "knuckles-mountain-range",
    title: "Knuckles Mountain Range",
    category: "hiking",
    destination: "Knuckles",
    summary: "Cloud forest, waterfalls and remote villages in a UNESCO biosphere.",
    overview:
      "A full-day trek in the Knuckles Conservation Forest north-east of Kandy, through cloud forest and cardamom plantations to ridge viewpoints and waterfalls.",
    duration: "Full day",
    difficulty: "Challenging",
    groupSize: "1–3 people",
    highlights: ["Cloud forest", "Waterfalls", "Village lunch"],
    itinerary: [
      { title: "Drive", detail: "Early drive from Kandy to the reserve." },
      { title: "Trek", detail: "Guided trek through the cloud forest." },
      { title: "Village lunch", detail: "Home-cooked lunch in a village." },
    ],
    included: ["Certified guide", "Lunch", "Forest permit"],
    excluded: ["Tips"],
    bring: [...STD_BRING, "Leech socks"],
    coverFocus: "50% 85%",
    images: [IMG.knucklesRidge, IMG.knucklesGuide, IMG.forest, IMG.waterfall],
    featured: true,
    draft: true,
  },
  {
    slug: "pekoe-trail",
    title: "Pekoe Trail",
    category: "hiking",
    destination: "Hill country",
    summary: "Sections of Sri Lanka's 300 km long-distance trail through tea country.",
    overview:
      "Walk one or more stages of the Pekoe Trail along old tea-estate roads, between colonial bungalows, factories and hill-country villages.",
    duration: "1 day per stage",
    difficulty: "Moderate",
    groupSize: "1–3 people",
    highlights: ["Tea estates", "Colonial bungalows", "Hill-country villages"],
    itinerary: [
      { title: "Stage start", detail: "Transfer to the chosen stage." },
      { title: "Trail", detail: "Guided walk through tea country." },
      { title: "Finish", detail: "Pick-up at the stage end." },
    ],
    included: ["Certified guide", "Bottled water"],
    excluded: ["Accommodation", "Transport"],
    bring: STD_BRING,
    coverFocus: "50% 45%",
    images: [IMG.pekoeWalker, IMG.pekoeRidge, IMG.pekoeSelfie, IMG.pekoeTeaPath, IMG.pekoeGroup, IMG.pekoeTeaHills, IMG.pekoeBridge, IMG.pekoeForest, IMG.pekoeTrail, IMG.tea, IMG.hikerValley],
    draft: true,
  },
  {
    slug: "hunasgiriya-hike",
    title: "Hunasgiriya Hike",
    category: "hiking",
    destination: "Knuckles",
    summary: "A steep, quieter summit with wide views across the Knuckles range.",
    overview:
      "Hunasgiriya is one of the less-visited peaks near the Knuckles range. Steep jungle trails open up to a rocky summit with long views.",
    duration: "5–6 hrs",
    difficulty: "Challenging",
    groupSize: "1–3 people",
    highlights: ["Quiet trails", "Rocky summit", "Knuckles views"],
    itinerary: [
      { title: "Trailhead", detail: "Drive to the village trailhead." },
      { title: "Summit", detail: "Steep climb to the rocky summit." },
      { title: "Return", detail: "Descent and drive back to Kandy." },
    ],
    included: ["Certified guide", "Bottled water"],
    excluded: ["Transport", "Tips"],
    bring: STD_BRING,
    images: ["/images/commons/hunasgiriya.jpg", "/images/commons/hunasgiriya-2.jpg"],
    draft: true,
  },
  {
    slug: "alagalla-mountain",
    title: "Alagalla Mountain",
    category: "hiking",
    destination: "Kadugannawa",
    summary: "Rock faces and forest above the Kandy railway line, with views over the Kadugannawa pass.",
    overview:
      "Alagalla rises above the Kadugannawa pass between Kandy and Colombo. The trail goes through forest and up exposed rock to views over the railway and the valleys below.",
    duration: "3.5–4.5 hrs",
    difficulty: "Moderate to Challenging",
    groupSize: "1–12 people",
    highlights: ["Rock scrambles", "Railway views", "Forest trail"],
    itinerary: [
      { title: "Trailhead", detail: "Start from the village below Alagalla." },
      { title: "Climb", detail: "Forest trail and rock sections." },
      { title: "Summit & return", detail: "Views over the pass, then descent." },
    ],
    included: ["Certified guide", "Bottled water"],
    excluded: ["Transport", "Tips"],
    bring: STD_BRING,
    images: ["/images/alagalla-peak.jpg", IMG.tent, IMG.mountains, IMG.mistyHiker],
  },

  // ─── From the WordPress home page. Details beyond its one-line summaries are estimates. ───
  {
    slug: "devils-staircase",
    title: "Devil's Staircase",
    category: "hiking",
    destination: "Haputale",
    summary: "A thrilling hill-country trail with steep, zig-zagging climbs.",
    overview:
      "The Devil's Staircase is one of Sri Lanka's most dramatic mountain trails: a steep, winding route through tea country and forest, with wide views over the southern hills as you climb.",
    duration: "Full day",
    difficulty: "Challenging",
    groupSize: "1–3 people",
    highlights: ["Steep zig-zag climbs", "Tea-country views", "Forest sections"],
    itinerary: [
      { title: "Early start", detail: "Pick-up and drive to the trailhead." },
      { title: "The staircase", detail: "Climb the steep switchbacks at a steady pace." },
      { title: "Viewpoint & return", detail: "Rest at the top, then head back." },
    ],
    included: ["Certified guide", "Bottled water"],
    excluded: ["Transport", "Meals", "Tips"],
    bring: STD_BRING,
    images: [IMG.devilsValley, IMG.trail, IMG.devilsRoad, IMG.devilsWaterfall, IMG.devilsGuide, IMG.devilsVillage, IMG.peaksClouds],
    draft: true,
  },
  {
    slug: "ravana-cave-ella",
    title: "Ravana Cave & Nil Diya Pokuna (Ella)",
    category: "hiking",
    destination: "Ella",
    summary: "A legendary cave linked to King Ravana, also known as Nil Diya Pokuna for its clear blue pool, with hill-country views.",
    overview:
      "A short but steep climb to the Ravana Cave above Ella, also known as Nil Diya Pokuna ('blue water pool') for the clear pool inside, lit blue by light from the entrance. The cave is linked to the legend of King Ravana. It's full of mystery and history, and the views back over the hill country are worth every step.",
    duration: "Half day",
    difficulty: "Moderate",
    groupSize: "1–3 people",
    highlights: ["Ravana legend and history", "Nil Diya Pokuna, the clear blue cave pool", "Cave visit", "Hill-country views"],
    itinerary: [
      { title: "Meet in Ella", detail: "Meet your guide in Ella town." },
      { title: "Climb to the cave", detail: "Steep stone steps up to the cave entrance." },
      { title: "Explore & return", detail: "Explore the cave and its blue pool, hear the legend, then walk back down." },
    ],
    included: ["Certified guide", "Bottled water"],
    excluded: ["Entrance ticket", "Transport", "Tips"],
    bring: STD_BRING,
    images: [IMG.ravanaCave, "/images/commons/ravana-cave-2.jpg"],
    draft: true,
  },
  {
    slug: "padayathra",
    title: "Kataragama Pada Yatra",
    category: "cultural",
    destination: "Kumana & Kataragama",
    summary: "Walk the ancient foot pilgrimage to Kataragama: about 90 km through the Kumana and Yala jungles.",
    overview:
      "The Pada Yatra is one of Sri Lanka's oldest traditions: a foot pilgrimage to the sacred town of Kataragama, walked by Hindu, Buddhist and Vedda devotees alike. The final jungle stretch covers about 90 km through Kumana and Yala, with nights spent in the jungle along the way. We walk with you at the pilgrims' pace, in a spirit of respect, and arrive in Kataragama in time for the Esala festival.",
    duration: "Multi-day",
    difficulty: "Challenging",
    groupSize: "1–3 people",
    highlights: ["About 90 km on foot", "Kumana & Yala jungle route", "Nights in the jungle", "Arrival for the Esala festival"],
    itinerary: [
      { title: "Okanda", detail: "Meet the pilgrims at Okanda, where the jungle route through Kumana opens." },
      { title: "Jungle walking days", detail: "Walk with the pilgrims through Kumana and Yala, about 15–20 km a day, camping in the jungle at night." },
      { title: "Kataragama", detail: "Cross the Menik Ganga and arrive in Kataragama for the start of the Esala festival." },
    ],
    included: ["Certified guide", "Route planning", "Camping support"],
    excluded: ["Transport to Okanda", "Meals", "Tips"],
    bring: [...STD_BRING, "Clothes that cover shoulders and knees", "Light sleeping bag", "Head torch"],
    images: [IMG.padayathra, "/images/commons/kataragama.jpg"],
    draft: true,
    seasonal: {
      usually: "June – July",
      note: "The jungle route through Kumana opens shortly before the Kataragama Esala festival, and the exact dates change every year.",
    },
  },

  // ─── Hidden Sri Lanka: off the beaten path. To add another (e.g. Dambana, Rathugala),
  //     copy one of these and keep `hidden: { tags: HIDDEN_TAGS }`. ───
  {
    slug: "pollebedda-vedda-village",
    title: "Pollebedda Vedda Village Experience",
    category: "cultural",
    destination: "Maha Oya",
    summary: "Meet one of Sri Lanka's indigenous Vedda communities in the Maha Oya area, on a visit led by the community itself.",
    overview:
      "The Vedda, who call themselves Wanniyala-Aetto (\"forest dwellers\"), are the island's indigenous people. At Pollebedda, near Maha Oya, members of the community welcome small groups into their village to share their way of life in their own words: how they live with the forest, their language, their beliefs and the changes they face today. This is a visit, not a show. The community decides what is shared, part of the fee goes directly to the village, and photos are only taken with permission.",
    duration: "Full day",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Visit led by the community", "Life with the forest", "Fee shared with the village", "Small groups only"],
    itinerary: [
      { title: "Drive to Maha Oya", detail: "Morning drive from Kandy through the Mahiyanganaya hills." },
      { title: "Welcome to the village", detail: "Meet your hosts, who introduce their community, history and customs." },
      { title: "Time together", detail: "Walk, talk and share a simple meal, at the pace our hosts set." },
      { title: "Return", detail: "Drive back to Kandy in the late afternoon." },
    ],
    included: ["Certified guide", "Transport from Kandy", "Contribution to the community"],
    excluded: ["Tips", "Personal purchases"],
    bring: ["Modest clothing", "Comfortable walking shoes", "Water", "Sun protection"],
    images: ["/images/commons/pollebedda.jpg", "/images/commons/pollebedda-2.jpg"],
    draft: true,
    hidden: { tags: HIDDEN_TAGS },
  },
  {
    slug: "jungle-heritage-of-the-veddas",
    title: "Jungle Heritage of the Veddas",
    category: "cultural",
    destination: "Maha Oya",
    summary: "Learn about traditional forest life, hunting heritage and ancient customs, from Vedda guides in their own forest.",
    overview:
      "A forest walk with Vedda guides who grew up in these jungles. They show how their families have lived from the forest for generations: finding honey and medicinal plants, reading animal tracks, and the hunting skills and customs passed down from their ancestors. The walk is shaped by our hosts, and they decide what they share. Part of the fee goes directly to the community.",
    duration: "Half day",
    difficulty: "Moderate",
    groupSize: "1–3 people",
    highlights: ["Walk with Vedda guides", "Forest knowledge & medicinal plants", "Hunting heritage & customs", "Fee shared with the community"],
    itinerary: [
      { title: "Meet your guides", detail: "Meet the Vedda guides at the edge of the forest near Maha Oya." },
      { title: "Forest walk", detail: "2–3 hours on forest trails, with stories and skills along the way." },
      { title: "Rest & talk", detail: "Time to ask questions and share tea before heading back." },
    ],
    included: ["Certified guide", "Vedda forest guides", "Contribution to the community"],
    excluded: ["Transport", "Tips"],
    bring: ["Long trousers", "Closed shoes", "Insect repellent", "Water"],
    images: ["/images/commons/veddas.jpg", "/images/commons/veddas-2.jpg"],
    draft: true,
    hidden: { tags: HIDDEN_TAGS },
  },

  // ─── Nuwara Eliya ───
  {
    slug: "nuwara-eliya-tour",
    title: "Nuwara Eliya Hill Country Tour",
    category: "cultural",
    destination: "Nuwara Eliya",
    summary: "\"Little England\": tea estates, colonial landmarks, lakes, waterfalls and cool highland air.",
    overview:
      "Nuwara Eliya sits at nearly 1,900 m, the highest town in Sri Lanka. Its cool climate, colonial buildings and rolling tea estates earned it the name \"Little England\". We build the day (or two) around the places you most want to see, from a tea factory visit to sunrise at Moon Plains.",
    duration: "1–2 days",
    difficulty: "Easy",
    groupSize: "1–3 people",
    highlights: ["Tea factory visit", "Gregory Lake", "Colonial post office", "Moon Plains viewpoint"],
    itinerary: [
      { title: "Drive up from Kandy", detail: "About 2.5 hours through tea country, with waterfall stops on the way." },
      { title: "Town & tea", detail: "Gregory Lake, Victoria Park, the post office and a tea factory visit." },
      { title: "Hills & views", detail: "Moon Plains, Single Tree Hill or Hakgala Garden, depending on the weather." },
    ],
    included: ["Certified guide", "Transport", "Tea factory visit"],
    excluded: ["Entrance tickets", "Meals", "Accommodation", "Tips"],
    bring: ["Warm layer (evenings are cold)", "Rain jacket", "Comfortable shoes"],
    images: [IMG.hillSunrise, IMG.seethaAmman, IMG.gregoryLake, IMG.moonPlains],
    draft: true,
    stops: {
      title: "Places you can visit",
      intro: "Choose your favourites and we'll plan the route.",
      items: [
        {
          id: "gregory-lake",
          name: "Gregory Lake",
          blurb: "A colonial-era lake at the edge of town, with boat rides, pony rides and a lakeside walking path.",
          image: IMG.gregoryLake,
        },
        {
          id: "victoria-park",
          name: "Victoria Park",
          blurb: "A Victorian park in the town centre, with flower beds, a stream and some of the best birdwatching in town.",
        },
        {
          id: "hakgala",
          name: "Hakgala Botanical Garden",
          blurb: "Terraced gardens below Hakgala Rock, famous for roses, ferns and cool cloud-forest air.",
        },
        {
          id: "seetha-amman",
          name: "Seetha Amman Temple",
          blurb: "A colourful Hindu temple beside a mountain stream, linked to the Ramayana legend of Sita.",
          image: IMG.seethaAmman,
        },
        {
          id: "lovers-leap",
          name: "Lover's Leap Waterfall",
          blurb: "A tall, slender waterfall above town, reached by a short walk through tea, with a legend of two young lovers.",
        },
        {
          id: "pedro-estate",
          name: "Pedro Tea Estate",
          blurb: "One of the area's oldest working tea factories: see how leaf becomes tea, then taste it overlooking the estate.",
        },
        {
          id: "post-office",
          name: "Nuwara Eliya Post Office",
          blurb: "A red-brick, Tudor-style colonial building from the 1890s, still working as the town's post office.",
        },
        {
          id: "moon-plains",
          name: "Moon Plains",
          blurb: "A highland grassland with a 360° view over the hills. On a clear morning you can see several of the island's highest peaks.",
          image: IMG.moonPlains,
        },
        {
          id: "ambewela",
          name: "Ambewela Farm",
          blurb: "A dairy farm on open highland pasture, often called \"Little New Zealand\", on the way to Horton Plains.",
        },
        {
          id: "single-tree-hill",
          name: "Single Tree Hill",
          blurb: "A short hike through tea estates to one of the highest points around town, with views over Nuwara Eliya and the lake.",
        },
      ],
    },
  },
];

export const getTrip = (slug: string) => trips.find((t) => t.slug === slug);

export const destinations = Array.from(new Set(trips.map((t) => t.destination)));


// Trip destinations that aren't a pin on the destinations map.
const extraRegions: Record<string, Region[]> = { Haputale: ["hills"], "Kumana & Kataragama": ["east"], "Maha Oya": ["east"] };

/** Map regions a trip belongs to (via the places on /destinations). */
export const regionsOf = (destination: string): Region[] => {
  const found = places.filter((p) => p.tripDestinations.includes(destination)).map((p) => p.region);
  return [...new Set([...found, ...(extraRegions[destination] ?? [])])];
};

/** Just the fields a trip card needs; use toCard() before passing trips to client components. */
export type TripCardData = Pick<
  Trip,
  "slug" | "title" | "category" | "destination" | "summary" | "duration" | "difficulty" | "groupSize" | "featured" | "images"
> & { regions: Region[]; seasonal: boolean; tags?: string[] };
export const toCard = (t: Trip): TripCardData => ({
  slug: t.slug,
  title: t.title,
  category: t.category,
  destination: t.destination,
  summary: t.summary,
  duration: t.duration,
  difficulty: t.difficulty,
  groupSize: t.groupSize,
  featured: t.featured,
  images: t.images.slice(0, 1),
  regions: regionsOf(t.destination),
  seasonal: Boolean(t.seasonal),
  tags: t.hidden?.tags,
});

/** The "Hidden Sri Lanka" collection. */
export const hiddenTrips = () => trips.filter((t) => t.hidden);

/** Trips at a place on the destinations map. */
export const tripsFor = (place: { tripDestinations: string[] }) =>
  trips.filter((t) => place.tripDestinations.includes(t.destination));
