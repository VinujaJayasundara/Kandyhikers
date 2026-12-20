// Tourism categories and the places in them: the backbone of /experiences, the category pages and
// the custom-trip planner. Client-safe (types, colours, small helpers only).
//
// The live list is stored in Redis / data/explore.json and edited at /admin/catalog; the starting
// list is in exploreDefaults.ts.

import type { Region } from "./destinations";

/** Category colours. Every one keeps white text at 5:1 contrast or better. */
export const swatches = {
  red: { label: "Temple red", hex: "#a1272b" },
  teal: { label: "Forest teal", hex: "#0f766e" },
  rose: { label: "Rose", hex: "#9d174d" },
  blue: { label: "Blue", hex: "#1d4ed8" },
  leaf: { label: "Leaf green", hex: "#3b7a1e" },
  violet: { label: "Violet", hex: "#6d28d9" },
  amber: { label: "Amber", hex: "#b45309" },
  fuchsia: { label: "Fuchsia", hex: "#86198f" },
  sky: { label: "Sky blue", hex: "#0369a1" },
  stone: { label: "Stone", hex: "#57534e" },
  ochre: { label: "Ochre", hex: "#854d0e" },
  orange: { label: "Sunset orange", hex: "#c2410c" },
  olive: { label: "Jungle olive", hex: "#4d6b18" },
  indigo: { label: "Indigo", hex: "#4338ca" },
  slate: { label: "Slate", hex: "#334155" },
  pink: { label: "Pink", hex: "#be185d" },
} as const;
export type SwatchKey = keyof typeof swatches;

/** Icons an admin can pick for a category (mapped to lucide icons in CategoryIcon.tsx). */
export const iconKeys = [
  "landmark",
  "leaf",
  "users",
  "waves",
  "mountain",
  "gem",
  "sprout",
  "palette",
  "droplets",
  "flashlight",
  "binoculars",
  "palm",
  "compass",
  "wind",
  "camera",
  "tent",
  "bike",
] as const;
export type IconKey = (typeof iconKeys)[number];

export interface CategoryGroup {
  id: string;
  name: string;
}

export interface Category {
  id: string; // URL slug: /experiences/type/<id>
  name: string;
  tagline: string;
  color: SwatchKey;
  icon: IconKey;
  /** Optional sub-groups shown as headings on the category page (e.g. Water / Air for sports). */
  groups?: CategoryGroup[];
  /** Photo for the topic card. Missing = the first place in the topic that has a photo. */
  image?: string;
}

/** The detail page of a place without its own trip page (/experiences/place/<id>). */
export interface PlaceDetails {
  overview: string;
  highlights: string[];
  bestTime?: string;
  fromKandy?: string;
  tips?: string[];
  /** Sub-parts of this place (e.g. the caves on a hike), each shown as its own card. */
  parts?: { title: string; items: PlacePart[] };
}

export interface PlacePart {
  name: string;
  blurb: string;
  /** Leave out until there is a real photo; an icon tile is shown instead. */
  image?: string;
}

export interface Place {
  id: string;
  name: string;
  category: string; // Category id
  group?: string; // CategoryGroup id
  region?: Region;
  blurb: string;
  /** Typical length, used by the duration filter (e.g. "Half day", "Full day", "2–3 days"). */
  duration?: string;
  /** A photo path under /images (optional; cards show a coloured placeholder without one). */
  image?: string;
  /** More photos, shown on the place's own page under the overview. */
  gallery?: string[];
  /** Slug of a detailed trip page this place opens. */
  trip?: string;
  /** Its own detail page. Missing = use placeDetails.ts; null = no detail page (removed by an admin). */
  details?: PlaceDetails | null;
}

export interface Catalog {
  categories: Category[];
  places: Place[];
}

/** What a place card needs (server fills in trip details so the client never loads trips.ts). */
export interface PlaceCardData extends Omit<Place, "details"> {
  /** Where "Details" goes: the place's own page, else its trip page. */
  href?: string;
  image?: string;
  seasonal?: boolean;
  tags?: string[];
  regionLabel?: string;
}

/** Light category info for the header, footer and badges. */
export type CategoryLite = Pick<Category, "id" | "name" | "color" | "icon">;
export const lite = (c: Category): CategoryLite => ({ id: c.id, name: c.name, color: c.color, icon: c.icon });

export const colorOf = (c: Pick<Category, "color"> | undefined) => swatches[c?.color ?? "slate"]?.hex ?? swatches.slate.hex;

/** "Sigiriya Rock Fortress" → "sigiriya-rock-fortress" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
