// Single source of truth for brand + contact details.
// Contact details match the WordPress site (hiking.local).
export const site = {
  name: "Kandy Hikers",
  tagline: "Tailor-made tours in Sri Lanka with an experienced guide",
  description:
    "Plan your tours in Sri Lanka with an experienced local guide, Subhau Jayasundara: temples, misty mountains, hidden villages and golden beaches, planned around you.",
  address: "109 Ampitiya Road, Kandy, Sri Lanka",
  phone: "+94 71 429 3251",
  email: "ivorjaysundara@gmail.com",
  whatsapp: "94714293251", // digits only, country code first
  leadGuide: "Subhau Jayasundara",
  // Airport pickup + flexible start points, shown on the home hero, "Why us", tour pages and contact.
  pickup: {
    title: "Free pickup",
    short: "Free pickup from the airport, Kandy, or anywhere",
    line: "Free pickup from the airport, Kandy, or anywhere in Sri Lanka.",
    points: ["Bandaranaike International Airport (CMB)", "Kandy city & hotels", "Your hotel anywhere in Sri Lanka"],
  },
  // Group sizes we guide, shown on every place and tour page.
  groupSizes: [
    { area: "Kandy area", size: "1–12 people" },
    { area: "Outside Kandy", size: "1–3 people" },
  ],
  socials: {
    facebook: "https://www.facebook.com/kandy.hikers.2025",
    instagram: "https://www.instagram.com/hikerskandy",
    youtube: "https://www.youtube.com/@ivorjayasundara7256",
  },
};

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
