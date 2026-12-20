// Ready-made example trips: a starting point for visitors who don't know where to begin.
// `places` are place ids from the catalog (exploreDefaults.ts / /admin/catalog); unknown ids are skipped.
// DRAFT: day counts are a rough guide. Check with the guide before launch.

export interface SampleTrip {
  id: string;
  title: string;
  days: string;
  summary: string;
  image: string;
  places: string[];
}

export const sampleTrips: SampleTrip[] = [
  {
    id: "culture-hill-country",
    title: "Culture & hill country",
    days: "About 5 days",
    summary: "Kandy's temples, a spice garden, the Cultural Triangle and Minneriya's elephants, then up into tea country.",
    image: "/images/commons/kandy-perahera.jpg",
    places: [
      "sacred-kandy-tour",
      "matale-spice-gardens",
      "dambulla-cave-temple",
      "sigiriya-rock-fortress",
      "sigiriya-village",
      "minneriya",
      "nuwara-eliya-tour",
    ],
  },
  {
    id: "highlights-south-coast",
    title: "Highlights & the south coast",
    days: "About 8 days",
    summary: "The classic loop: Kandy, Sigiriya, the hill country and Ella, a Yala safari, then whales and beaches down south.",
    image: "/images/commons/mirissa.jpg",
    places: [
      "sacred-kandy-tour",
      "sigiriya-rock-fortress",
      "dambulla-cave-temple",
      "nuwara-eliya-tour",
      "little-adams-peak-ella",
      "yala",
      "mirissa",
      "galle-fort-heritage-tour",
    ],
  },
  {
    id: "mountains-waterfalls",
    title: "Mountains & waterfalls",
    days: "About 4 days",
    summary: "For active travellers: Knuckles and Hanthana ridges, Horton Plains, Little Adam's Peak and the falls along the way.",
    image: "/images/commons/knuckles-range.jpg",
    places: [
      "knuckles-mountain-range",
      "hanthana-mountain-range",
      "st-clairs-devon",
      "horton-plains-eco",
      "little-adams-peak-ella",
      "ravana-cave",
      "ravana-falls",
    ],
  },
];
