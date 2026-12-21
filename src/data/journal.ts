// Journal posts. Each body is a list of simple blocks, rendered by
// src/app/journal/[slug]/page.tsx. To add a post, add an object to `posts`.
// The starter posts below are drafts written for launch — review the facts
// and add your own stories and photos before publishing.

import { IMG } from "./trips";
import { site } from "./site";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "trip"; slug: string; label: string } // link to a tour page
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type PostCategory = "Trail guides" | "Culture" | "Planning" | "Wildlife";

export interface Post {
  slug: string;
  title: string;
  seoTitle?: string; // shorter title for Google, if the headline is long
  excerpt: string;
  category: PostCategory;
  date: string; // ISO yyyy-mm-dd
  updated?: string; // ISO yyyy-mm-dd, after a real rewrite
  author: string;
  image: string;
  relatedTrips: string[]; // trip slugs
  body: Block[];
  draft?: boolean;
}

const TEAM = `${site.name} team`;

export const posts: Post[] = [
  {
    slug: "choosing-a-hike-near-kandy", // keep: this address is already in Google's sitemap
    title: "Best hikes near Kandy: Hanthana, Knuckles, Alagalla & Hunasgiriya",
    seoTitle: "Best Hikes near Kandy: 4 Guided Trails Compared",
    excerpt: "Four guided hikes near Kandy compared by time, difficulty and scenery, so you can pick the one that suits your day and your legs.",
    category: "Trail guides",
    date: "2026-11-10",
    updated: "2026-12-21",
    author: TEAM,
    image: IMG.hanthanaRidge,
    relatedTrips: ["hanthana-mountain-range", "knuckles-mountain-range", "alagalla-mountain", "hunasgiriya-hike"],
    draft: true,
    body: [
      { type: "p", text: "One of the best things about staying in Kandy is how quickly you can leave the town behind. There are open ridges, cloud forest and rocky summits all around it. The question we get most often is simply: which hike should I do?" },
      { type: "p", text: "The short answer: choose Hanthana if it's your first hike or you're short on time, Knuckles for a full day in wild forest, Alagalla for a rocky climb, and Hunasgiriya for a tough, quiet summit." },
      { type: "h2", text: "The four hikes at a glance" },
      { type: "table", head: ["Hike", "Time", "Difficulty", "Best for"], rows: [
        ["Hanthana", "4–6 hours", "Moderate", "First hikes and views over Kandy"],
        ["Knuckles", "Full day", "Challenging", "Cloud forest, waterfalls and villages"],
        ["Alagalla", "3.5–4.5 hours", "Moderate to challenging", "Rock scrambles and railway views"],
        ["Hunasgiriya", "5–6 hours", "Challenging", "Quiet trails and a rocky summit"],
      ] },
      { type: "h2", text: "Hanthana: the classic Kandy hike" },
      { type: "p", text: "Hanthana rises right behind the city, so it's the quickest to reach. The trail starts near the Hanthana tea estate, crosses open grassland and a series of peaks, and comes back down through pine forest. On a clear morning you look back over the whole of Kandy." },
      { type: "p", text: "It's the best choice if you only have half a day, or if you want a warm-up before something bigger." },
      { type: "trip", slug: "hanthana-mountain-range", label: "See the Hanthana hike" },
      { type: "h2", text: "Knuckles: the wild one" },
      { type: "p", text: "The Knuckles range, north-east of Kandy, is part of the Central Highlands UNESCO World Heritage Site, and it feels remote in a way few places near a city do. The trek goes through cloud forest and cardamom plantations to viewpoints and waterfalls, with a home-cooked lunch in a village." },
      { type: "image", src: IMG.knucklesGuide, alt: "Kandy Hikers guide standing on a rock above the forested Knuckles mountains", caption: "Looking out over the forest in the Knuckles range." },
      { type: "p", text: "The weather can change fast here. Plan a full day, bring a rain layer and leech socks, and expect to get muddy." },
      { type: "trip", slug: "knuckles-mountain-range", label: "See the Knuckles hike" },
      { type: "h2", text: "Alagalla: the climber's choice" },
      { type: "p", text: "Alagalla stands above the Kadugannawa pass, between Kandy and Colombo. It's shorter than a day in Knuckles but steeper, with a forest trail first and rocky sections near the top. The reward is a wide view down the pass, with the old railway line winding through it." },
      { type: "trip", slug: "alagalla-mountain", label: "See the Alagalla hike" },
      { type: "h2", text: "Hunasgiriya: the quiet summit" },
      { type: "p", text: "Hunasgiriya is one of the less-visited peaks near the Knuckles range. Steep jungle trails open up to a rocky summit with long views across the mountains. Choose it if you're fit, have hiked before and would rather not share the trail." },
      { type: "image", src: "/images/commons/hunasgiriya.jpg", alt: "View over a lake and distant hills from the Hunasgiriya area" },
      { type: "trip", slug: "hunasgiriya-hike", label: "See the Hunasgiriya hike" },
      { type: "h2", text: "Which one should you choose?" },
      { type: "list", items: [
        "Only half a day free: Hanthana or Alagalla.",
        "New to hiking: Hanthana, at an easy pace.",
        "Forest, waterfalls and village life: Knuckles.",
        "A steep, rocky climb: Alagalla.",
        "Fit, experienced and looking for quiet: Hunasgiriya.",
        "A bigger group: Hanthana or Alagalla. We keep Knuckles and Hunasgiriya to small groups of up to three.",
      ] },
      { type: "tip", text: "Whichever you pick, start early. Trails are cooler, views are clearer and you're more likely to be back before afternoon showers." },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "What is the easiest hike near Kandy?" },
      { type: "p", text: "Of these four, Hanthana. It's rated moderate, so you'll still need reasonable fitness, but there's no long, steep climb like the one on Hunasgiriya." },
      { type: "h3", text: "Can I hike Knuckles as a day trip from Kandy?" },
      { type: "p", text: "Yes. We leave Kandy early, hike with a guide and drive back the same day. Keep the whole day free for it." },
      { type: "h3", text: "Do I need a guide?" },
      { type: "p", text: "We recommend one. Mist can come in quickly and paths aren't always easy to follow, especially in Knuckles and on Hunasgiriya. A guide also sets the pace and changes the plan if the weather turns." },
      { type: "h3", text: "What should I bring?" },
      { type: "p", text: "Shoes with good grip, a rain layer, water, a snack and sun protection. Add leech socks for forest trails in the wet months." },
    ],
  },
  {
    slug: "sigiriya-or-pidurangala",
    title: "Sunrise at Sigiriya or Pidurangala?",
    excerpt: "Lion Rock is the icon, but the best view of it is from next door. How to fit both into one day.",
    category: "Culture",
    date: "2026-10-22",
    author: TEAM,
    image: IMG.sigiriya,
    relatedTrips: ["sigiriya-rock-fortress"],
    draft: true,
    body: [
      { type: "p", text: "Sigiriya, the 5th-century rock fortress of King Kashyapa, is one of Sri Lanka's best-known sights and a UNESCO World Heritage Site. Just to the north is Pidurangala, a smaller rock with a Buddhist temple at its base and a famous view of Sigiriya from the top. Many visitors ask which one to climb. Our answer: both, in the right order." },
      { type: "h2", text: "Why Pidurangala for sunrise" },
      { type: "p", text: "Sigiriya's gates usually open after sunrise, while Pidurangala can be climbed in the dark with a guide and a torch. From the summit you watch the sun come up behind Lion Rock, which is the view on most postcards." },
      { type: "list", items: [
        "The path starts at the temple, so cover shoulders and knees and remove shoes where asked.",
        "The last section is a short scramble over boulders. Take it slowly.",
        "Bring water and a light layer; it can be breezy on top before dawn.",
      ] },
      { type: "image", src: IMG.pidurangala, alt: "Sigiriya rock rising above the forest, seen from Pidurangala" },
      { type: "h2", text: "Then climb Sigiriya" },
      { type: "p", text: "After breakfast, head to Sigiriya when it opens. You'll walk through the royal water gardens, pass the frescoes and the mirror wall, and climb between the giant Lion's Paws to the palace ruins on the summit. Going early means fewer crowds and less heat on the stairs." },
      { type: "tip", text: "Midday on Sigiriya can be very hot and busy. If you can't go early, the late afternoon is the next best time." },
    ],
  },
  {
    slug: "hiking-sri-lanka-monsoons",
    title: "Hiking through Sri Lanka's two monsoons",
    excerpt: "Sri Lanka has two rainy seasons that hit different sides of the island. Here's how to plan around them.",
    category: "Planning",
    date: "2026-09-30",
    author: TEAM,
    image: IMG.mistyHiker,
    relatedTrips: ["little-adams-peak-ella", "pekoe-trail"],
    draft: true,
    body: [
      { type: "p", text: "People often ask when the 'dry season' is. The honest answer is that it depends where you're going. Sri Lanka has two main monsoons, and they bring rain to different parts of the island at different times of year." },
      { type: "h2", text: "The two monsoons" },
      { type: "list", items: [
        "South-west monsoon, roughly May to September: rain on the west and south coasts and the western hill slopes. The east coast is usually dry.",
        "North-east monsoon, roughly October to January: rain in the north and east, and often in the Knuckles and around Kandy. The south and west coasts dry out.",
      ] },
      { type: "p", text: "Between the two there are inter-monsoon periods, often with afternoon thunderstorms rather than all-day rain." },
      { type: "h2", text: "What this means for hiking" },
      { type: "p", text: "For the hill country around Kandy, Ella and the tea estates, January to April is usually the most reliable time, with clear mornings and cooler air. Outside those months you can still hike well; you just plan for early starts and keep a rain jacket handy." },
      { type: "tip", text: "Rain in the hills often comes in the afternoon. A sunrise start means most of your hike is done before the clouds roll in." },
      { type: "h2", text: "Pairing hikes with the coast" },
      { type: "p", text: "Because the monsoons alternate, you can almost always pair a hill-country hike with a dry beach: the south coast from December to March, or the east coast from May to September." },
    ],
  },
  {
    slug: "first-safari-sri-lanka",
    title: "Your first safari in Sri Lanka: leopards, elephants and etiquette",
    excerpt: "Which park to choose, when to go and how to be a good guest in the wild.",
    category: "Wildlife",
    date: "2026-08-18",
    author: TEAM,
    image: IMG.leopard,
    relatedTrips: ["national-parks-safari"],
    draft: true,
    body: [
      { type: "p", text: "A jeep safari is one of the easiest ways to see Sri Lanka's wildlife up close. Two parks stand out for first-timers, and they're good for very different animals." },
      { type: "h2", text: "Yala for leopards" },
      { type: "p", text: "Yala, in the south-east, is known worldwide for its leopards, and also has elephants, sloth bears, crocodiles and a huge variety of birds. It's popular, so going early and choosing a thoughtful driver makes a big difference." },
      { type: "h2", text: "Minneriya for elephants" },
      { type: "p", text: "Minneriya, in the Cultural Triangle, is famous for 'The Gathering', when large numbers of elephants come to the reservoir in the dry months, usually from around July to October. It's easy to combine with Sigiriya." },
      { type: "image", src: IMG.elephants, alt: "A herd of elephants grazing near water" },
      { type: "h2", text: "Being a good guest" },
      { type: "list", items: [
        "Stay inside the jeep at all times.",
        "Keep your voice down and never feed animals.",
        "Don't ask your driver to chase or crowd an animal; give it space and let it move on.",
        "Take your litter out with you.",
      ] },
      { type: "tip", text: "Bring binoculars, a hat and a light scarf. Park roads are dusty, and the best sightings are often at a distance." },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function readingMinutes(post: Post) {
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "table" ? b.rows.flat().join(" ") : b.type === "image" || b.type === "trip" ? "" : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
