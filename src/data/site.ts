// Single source of truth for brand + contact details.
// Contact details match the WordPress site (hiking.local).
export const site = {
  name: "Kandy Hikers",
  tagline: "Guided hikes & adventure tours from Kandy",
  description:
    "Explore Kandy, Sri Lanka — a hub of scenic mountains, tea plantations and ancient heritage — with certified local guides.",
  address: "109 Ampitiya Road, Kandy, Sri Lanka",
  phone: "+94 71 429 3251",
  email: "ivorjaysundara@gmail.com",
  whatsapp: "94714293251", // digits only, country code first
  leadGuide: "Major Ivor Jayasundara",
  // Airport pickup + flexible start points, shown on the home hero, "Why us", tour pages and contact.
  pickup: {
    title: "Airport pickup",
    short: "Start from the airport, Kandy, or anywhere",
    line: "Start from the airport, Kandy, or anywhere in Sri Lanka. We pick you up from your location.",
    points: ["Bandaranaike International Airport (CMB)", "Kandy city & hotels", "Your hotel anywhere in Sri Lanka"],
  },
  socials: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    x: "https://x.com/",
  },
};

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
