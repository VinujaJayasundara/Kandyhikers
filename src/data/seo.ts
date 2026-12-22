// Titles and descriptions for Google and link previews only. The headings visitors see on the
// pages come from the trip, place and topic data and are not affected by this file.
// Pages not listed here use their normal name and summary. " | Kandy Hikers" is added to titles.
// Only state facts that are also on the page.
type Seo = { title?: string; description?: string };

export const tripSeo: Record<string, Seo> = {
  "sigiriya-rock-fortress": {
    title: "Sigiriya Rock Fortress Tour with a Private Guide",
    description: "Climb Sigiriya, Sri Lanka's 5th-century Lion Rock, with a local guide. See the frescoes, the mirror wall and the summit palace on a full-day tour.",
  },
  "little-adams-peak-ella": {
    title: "Little Adam's Peak Hike, Ella",
    description: "An easy half-day guided hike in Ella: climb Little Adam's Peak through tea estates to a ridge-top view over Ella Gap.",
  },
  "national-parks-safari": {
    title: "Sri Lanka Safari Tours: Yala, Wilpattu & More",
    description: "Build your own Sri Lanka safari across Yala, Wilpattu, Minneriya, Udawalawe and more. See leopards, elephant herds and rich birdlife.",
  },
  "sri-lanka-diving-experience": {
    title: "Beginner Scuba Diving in Sri Lanka",
    description: "Try scuba diving in Sri Lanka on a beginner-friendly half-day reef dive with a certified instructor. No experience needed.",
  },
  "sacred-kandy-tour": {
    title: "Kandy City Tour: Temple of the Tooth",
    description: "A half-day guided tour of Kandy: the Temple of the Tooth (Sri Dalada Maligawa), the royal lake and a Kandyan cultural show.",
  },
  "sri-lanka-beach-escapes": {
    title: "Sri Lanka Beach Holidays & Tours",
    description: "Add 2 to 4 days by the sea to your Sri Lanka trip. Choose from Mirissa, Unawatuna, Arugam Bay, Nilaveli and more, and we plan the route.",
  },
  "galle-fort-heritage-tour": {
    title: "Galle Fort Walking Tour",
    description: "Walk the ramparts of Galle Fort, a 17th-century Dutch fort on Sri Lanka's southern coast, on a half-day tour with a local guide.",
  },
  "hanthana-mountain-range": {
    title: "Hanthana Hike, Kandy: Guided Mountain Trek",
    description: "Hike the Hanthana mountain range on Kandy's doorstep with a local guide: seven peaks, misty grasslands and tea estates in 4 to 6 hours.",
  },
  "knuckles-mountain-range": {
    title: "Knuckles Mountain Range Guided Hike",
    description: "A full-day guided hike in Sri Lanka's Knuckles Mountain Range, through cloud forest, past waterfalls and into remote villages.",
  },
  "pekoe-trail": {
    title: "Pekoe Trail Guided Hikes, Sri Lanka",
    description: "Walk the Pekoe Trail with a local guide. Choose one or more stages of Sri Lanka's 300 km trail through tea country, one day per stage.",
  },
  "hunasgiriya-hike": {
    title: "Hunasgiriya Hike near Knuckles",
    description: "A challenging 5 to 6 hour guided hike up Hunasgiriya, a steep and quieter summit with wide views across the Knuckles range.",
  },
  "alagalla-mountain": {
    title: "Alagalla Mountain Hike near Kandy",
    description: "Hike Alagalla Mountain with a local guide: forest and rock faces above the Kandy railway line, with views over the Kadugannawa pass.",
  },
  "devils-staircase": {
    title: "Devil's Staircase Hike, Haputale",
    description: "A challenging full-day guided hike on the Devil's Staircase near Haputale: steep, zig-zagging climbs through tea country and forest.",
  },
  "ravana-cave-ella": { title: "Ravana Cave & Nil Diya Pokuna, Ella" },
  padayathra: { title: "Kataragama Pada Yatra Guided Pilgrimage Walk" },
  "pollebedda-vedda-village": { title: "Vedda Village Visit, Pollebedda" },
  "jungle-heritage-of-the-veddas": { title: "Vedda Jungle Heritage Experience, Sri Lanka" },
  "nuwara-eliya-tour": {
    title: "Nuwara Eliya Tour: Tea Estates & Waterfalls",
    description: "Visit Nuwara Eliya, Sri Lanka's \"Little England\", on a 1 to 2 day guided tour of tea estates, colonial landmarks, lakes and waterfalls.",
  },
};

export const topicSeo: Record<string, Seo> = {
  cultural: {
    title: "UNESCO Sites & Cultural Tours in Sri Lanka",
    description: "Guided cultural tours in Sri Lanka: the Cultural Triangle and more, with ancient cities, cave temples and sacred relics.",
  },
  eco: {
    title: "Rainforest & Nature Tours in Sri Lanka",
    description: "Explore Sri Lanka's rainforests, cloud forests and wild mountain ranges with a local guide, and add the places you like to your own trip.",
  },
  safaris: {
    title: "Wildlife Safaris in Sri Lanka",
    description: "See leopards, elephants and birdlife in Sri Lanka's national parks. Pick one park or several and we'll plan the safari around you.",
  },
  beaches: {
    title: "Best Beaches to Visit in Sri Lanka",
    description: "Surf bays, quiet coves and reefs on Sri Lanka's south and east coasts. Pick the beaches you like and add them to your own trip.",
  },
  community: {
    title: "Village Experiences in Sri Lanka",
    description: "Stay, cook and walk with village families in Sri Lanka, on their terms. Local visits you can add to any tailor-made trip.",
  },
  sports: {
    title: "Water Sports in Sri Lanka: Rafting & Diving",
    description: "White-water rafting, river safaris, diving and snorkeling in Sri Lanka. Choose your adventures and we'll fit them into your trip.",
  },
  hikes: {
    title: "Guided Hikes in Sri Lanka",
    description: "Hike Sri Lanka's ridges, summits and tea-country trails with local guides, including Knuckles, Hanthana, Alagalla and the Pekoe Trail.",
  },
  cycling: { title: "Cycling Tours in Sri Lanka" },
  waterfalls: { title: "Waterfalls to Visit in Sri Lanka" },
  caves: {
    title: "Caves to Explore in Sri Lanka",
    description: "Discover Sri Lanka's legendary caves and hidden pools on foot with a local guide, and add them to your own tailor-made trip.",
  },
  handicrafts: { title: "Sri Lankan Arts & Crafts Experiences" },
  untouched: {
    title: "Hidden Sri Lanka: Off the Beaten Track",
    description: "Go off the beaten track in Sri Lanka with a local guide: rare cultural and jungle experiences that most travellers never see.",
  },
  shows: { title: "Kandyan Dance & Cultural Shows" },
  gems: {
    title: "Sri Lanka Gem Museums & Mining Tours",
    description: "See how Sri Lanka's sapphires are mined, cut and polished, and visit the gem museums and gem shops in Kandy.",
  },
  spices: {
    title: "Spice Garden Tours in Sri Lanka",
    description: "Smell, taste and learn in Sri Lanka's spice gardens and cinnamon estates, and add a visit to your own tailor-made trip.",
  },
};

export const placeSeo: Record<string, Seo> = {
  "kandy-nature": { title: "Nature Around Kandy" },
  ambuluwawa: {
    title: "Ambuluwawa Tower, Gampola",
    description: "Visit Ambuluwawa near Kandy with a local guide: a forested peak with a spiral white tower and wide views over the hill country.",
  },
  sinharaja: { title: "Sinharaja Rainforest" },
  "horton-plains-eco": { title: "Horton Plains Cloud Forest" },
  "horton-plains": { title: "Horton Plains National Park" },
  "white-water-rafting": { title: "White-Water Rafting in Sri Lanka" },
  "boat-safaris": { title: "Boat Safaris in Sri Lanka" },
  snorkeling: { title: "Snorkeling in Sri Lanka" },
  "tea-plantation-bike-ride": { title: "Tea Plantation Bike Ride, Sri Lanka" },
  "batik-workshops": { description: "Join a batik workshop in Sri Lanka: learn the wax-and-dye method and make your own piece of batik to take home." },
  yala: { title: "Yala National Park Safari" },
  wilpattu: { title: "Wilpattu National Park Safari" },
  minneriya: { title: "Minneriya National Park Elephant Safari" },
  udawalawe: { title: "Udawalawe National Park Elephant Safari" },
  wasgamuwa: { title: "Wasgamuwa National Park Safari" },
  kumana: { title: "Kumana National Park Safari" },
  weligama: { title: "Weligama Beach, Sri Lanka" },
  "arugam-bay": { title: "Arugam Bay Beach, Sri Lanka" },
  unawatuna: { title: "Unawatuna Beach, Sri Lanka" },
  mirissa: { title: "Mirissa Beach, Sri Lanka" },
  nilaveli: { title: "Nilaveli Beach, Sri Lanka" },
  hikkaduwa: { title: "Hikkaduwa Beach, Sri Lanka" },
  bentota: { title: "Bentota Beach, Sri Lanka" },
  pasikudah: { title: "Pasikudah Beach, Sri Lanka" },
  tangalle: { title: "Tangalle Beach, Sri Lanka" },
  uppuveli: { title: "Uppuveli Beach, Trincomalee" },
};
