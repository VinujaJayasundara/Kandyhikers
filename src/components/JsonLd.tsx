// Structured data (schema.org JSON-LD) that tells Google what each page is about: the business,
// a tour, a place to visit or a journal article. Check it with Google's Rich Results Test
// (https://search.google.com/test/rich-results) after changes.
import { site } from "@/data/site";

type Ld = Record<string, unknown>;

/** Makes a site path like /images/x.jpg into a full URL. */
export const absolute = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

const ORG_ID = `${site.url}/#organization`;

/** Renders one JSON-LD block. "<" is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: Ld }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** The business itself: on every page, so Google links all pages to one tour company in Kandy. */
export function organizationLd(): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": ORG_ID,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: absolute("/apple-icon.png"),
    image: absolute("/images/hero-sigiriya-aerial.jpg"),
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kandy",
      addressRegion: "Central Province",
      addressCountry: "LK",
    },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    founder: { "@type": "Person", name: "Subahu Jayasundara", honorificPrefix: "Major", honorificSuffix: "(Rtd)", jobTitle: "Lead guide" },
    sameAs: Object.values(site.socials),
  };
}

/** A tour or hike page. */
export function tripLd(trip: {
  slug: string;
  title: string;
  summary: string;
  images: string[];
  itinerary: { title: string; detail: string }[];
}): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.title,
    description: trip.summary,
    url: `${site.url}/experiences/${trip.slug}`,
    image: trip.images.slice(0, 4).map(absolute),
    touristType: ["Hikers", "Nature lovers", "Culture seekers"],
    provider: { "@id": ORG_ID },
    ...(trip.itinerary.length > 0 && {
      itinerary: {
        "@type": "ItemList",
        itemListElement: trip.itinerary.map((step, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "TouristAttraction", name: step.title, description: step.detail },
        })),
      },
    }),
  };
}

/** A place to visit (a waterfall, a temple, a beach...). */
export function placeLd(place: { id: string; name: string; description: string; image?: string }): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: place.name,
    description: place.description,
    url: `${site.url}/experiences/place/${place.id}`,
    ...(place.image && { image: absolute(place.image) }),
    containedInPlace: { "@type": "Country", name: "Sri Lanka" },
  };
}

/** A journal post. */
export function articleLd(post: { slug: string; title: string; excerpt: string; date: string; updated?: string; author: string; image: string }): Ld {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${site.url}/journal/${post.slug}`,
    image: absolute(post.image),
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Organization", name: post.author, url: site.url },
    publisher: { "@id": ORG_ID },
  };
}
