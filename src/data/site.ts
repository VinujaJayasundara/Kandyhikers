// Single source of truth for brand + contact details.
// Contact details match the WordPress site (hiking.local).
// The public address of the site, used for the sitemap, links shared on social media and
// Google's structured data. On Vercel this follows the production domain automatically, so it
// switches to kandyhikers.com as soon as that domain is connected in Vercel.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : "https://kandyhikers.vercel.app";

export const site = {
  name: "Kandy Hikers",
  url: siteUrl,
  tagline: "Tailor-made tours in Sri Lanka with an experienced guide",
  description:
    "Plan your tours in Sri Lanka with experienced local guide Major Subahu Jayasundara (Rtd): temples, misty mountains, villages and beaches, planned around you.",
  address: "Kandy, Sri Lanka", // home-based: never put the street address on the site
  phone: "+94 71 429 3251",
  email: "ivorjaysundara@gmail.com",
  whatsapp: "94714293251", // digits only, country code first
  leadGuide: "Major Subahu Jayasundara (Rtd)",
  // Group sizes we guide, shown on every place and tour page.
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
