"use server";

// Add / edit / remove categories and places at /admin/catalog.

import { updateTag } from "next/cache";
import { isAdmin } from "@/lib/admin";
import { EXPLORE_TAG, canSaveCatalog, readCatalog, writeCatalog } from "@/lib/explore";
import { iconKeys, slugify, swatches, type Catalog, type Category, type IconKey, type Place, type PlaceDetails, type SwatchKey } from "@/data/explore";
import { regions, type Region } from "@/data/destinations";
import { getTrip } from "@/data/trips";

export type CatalogFormState = { ok?: string; error?: string };

const text = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().replace(/\s+/g, " ").slice(0, max);
const lines = (fd: FormData, k: string, max: number) =>
  String(fd.get(k) ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^[-•*]\s*/, "").slice(0, 200))
    .filter(Boolean)
    .slice(0, max);
const IMAGE_RE = /^\/images\/[a-z0-9/_-]+\.(jpe?g|png|webp|avif)$/i;

function uniqueId(base: string, taken: Set<string>) {
  const root = base || "item";
  let id = root;
  for (let n = 2; taken.has(id); n++) id = `${root}-${n}`;
  return id;
}

/** Signed in, storage available, then run `change` on a fresh copy and save it. */
async function edit(change: (c: Catalog) => string | CatalogFormState): Promise<CatalogFormState> {
  if (!(await isAdmin())) return { error: "Please sign in again." };
  if (!canSaveCatalog) return { error: "No database is connected, so changes can't be saved. Add Upstash for Redis in Vercel → Storage." };
  const catalog: Catalog = structuredClone(await readCatalog());
  const result = change(catalog);
  if (typeof result !== "string") return result; // validation error
  await writeCatalog(catalog);
  updateTag(EXPLORE_TAG);
  return { ok: result };
}

/* ───────── Categories ───────── */

/** Create (no `id`) or update a category. Groups: one per line, e.g. "Water" and "Air". */
export async function saveCategory(id: string, _prev: CatalogFormState, fd: FormData): Promise<CatalogFormState> {
  const name = text(fd, "name", 60);
  const tagline = text(fd, "tagline", 200);
  const color = String(fd.get("color") ?? "") as SwatchKey;
  const icon = String(fd.get("icon") ?? "") as IconKey;
  const groupNames = String(fd.get("groups") ?? "")
    .split(/\r?\n/)
    .map((g) => g.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, 8);

  if (!name) return { error: "Please give the category a name." };
  if (!(color in swatches)) return { error: "Please choose a colour." };
  if (!iconKeys.includes(icon)) return { error: "Please choose an icon." };

  return edit((c) => {
    const existing = id ? c.categories.find((x) => x.id === id) : undefined;
    if (id && !existing) return { error: "That category no longer exists. Reload the page." };
    // Keep group ids stable when names stay the same, so places stay in their group.
    const groups = groupNames.map((g) => existing?.groups?.find((x) => x.name === g) ?? { id: slugify(g) || "group", name: g });
    const next: Category = {
      id: existing?.id ?? uniqueId(slugify(name), new Set(c.categories.map((x) => x.id))),
      name,
      tagline,
      color,
      icon,
      ...(groups.length ? { groups } : {}),
    };
    if (existing) {
      Object.assign(existing, next);
      if (!groups.length) delete existing.groups;
      const groupIds = new Set(groups.map((g) => g.id));
      for (const p of c.places) if (p.category === existing.id && p.group && !groupIds.has(p.group)) delete p.group;
      return `Saved “${name}”.`;
    }
    c.categories.push(next);
    return `Added “${name}”. Add places to it below.`;
  });
}

/** Delete a category. Only when it has no places, so nothing disappears by accident. */
export async function deleteCategory(id: string): Promise<CatalogFormState> {
  return edit((c) => {
    const n = c.places.filter((p) => p.category === id).length;
    if (n) return { error: `Move or delete its ${n} ${n === 1 ? "place" : "places"} first.` };
    const before = c.categories.length;
    c.categories = c.categories.filter((x) => x.id !== id);
    return c.categories.length < before ? "Category deleted." : { error: "That category no longer exists." };
  });
}

/** Move a category up or down in the menus and filters. */
export async function moveCategory(id: string, dir: -1 | 1): Promise<CatalogFormState> {
  return edit((c) => {
    const i = c.categories.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= c.categories.length) return { error: "Can't move that way." };
    [c.categories[i], c.categories[j]] = [c.categories[j], c.categories[i]];
    return "Order saved.";
  });
}

/* ───────── Places ───────── */

/** Create (no `id`) or update a place. */
export async function savePlace(id: string, _prev: CatalogFormState, fd: FormData): Promise<CatalogFormState> {
  const name = text(fd, "name", 80);
  const category = String(fd.get("category") ?? "");
  const group = String(fd.get("group") ?? "");
  const region = String(fd.get("region") ?? "") as Region | "";
  const blurb = text(fd, "blurb", 400);
  const duration = text(fd, "duration", 40);
  const image = String(fd.get("image") ?? "").trim();
  const trip = String(fd.get("trip") ?? "");
  // Detail page (optional): an overview turns it on.
  const overview = String(fd.get("overview") ?? "").trim().slice(0, 1500);
  const details: PlaceDetails | null = overview
    ? {
        overview,
        highlights: lines(fd, "highlights", 8),
        ...(text(fd, "bestTime", 160) ? { bestTime: text(fd, "bestTime", 160) } : {}),
        ...(text(fd, "fromKandy", 120) ? { fromKandy: text(fd, "fromKandy", 120) } : {}),
        tips: lines(fd, "tips", 6),
      }
    : null; // saved as null so the default detail page doesn't come back

  if (!name) return { error: "Please give the place a name." };
  if (!blurb) return { error: "Please add a short description." };
  if (region && !(region in regions)) return { error: "Unknown region." };
  if (image && !IMAGE_RE.test(image)) return { error: "Choose a photo from the list (a path under /images/)." };
  if (trip && !getTrip(trip)) return { error: "Unknown trip page." };

  return edit((c) => {
    const cat = c.categories.find((x) => x.id === category);
    if (!cat) return { error: "Please choose a category." };
    const next: Place = {
      id: "",
      name,
      category,
      ...(group && cat.groups?.some((g) => g.id === group) ? { group } : {}),
      ...(region ? { region } : {}),
      blurb,
      ...(duration ? { duration } : {}),
      ...(image ? { image } : {}),
      ...(trip ? { trip } : {}),
      details,
    };
    if (id) {
      const i = c.places.findIndex((p) => p.id === id);
      if (i < 0) return { error: "That place no longer exists. Reload the page." };
      c.places[i] = { ...next, id };
      return `Saved “${name}”.`;
    }
    next.id = uniqueId(slugify(name), new Set(c.places.map((p) => p.id)));
    c.places.push(next);
    return `Added “${name}” to ${cat.name}.`;
  });
}

export async function deletePlace(id: string): Promise<CatalogFormState> {
  return edit((c) => {
    const before = c.places.length;
    c.places = c.places.filter((p) => p.id !== id);
    return c.places.length < before ? "Place deleted." : { error: "That place no longer exists." };
  });
}

/** Move a place up or down within its category. */
export async function movePlace(id: string, dir: -1 | 1): Promise<CatalogFormState> {
  return edit((c) => {
    const i = c.places.findIndex((p) => p.id === id);
    if (i < 0) return { error: "That place no longer exists." };
    const cat = c.places[i].category;
    let j = i + dir;
    while (j >= 0 && j < c.places.length && c.places[j].category !== cat) j += dir;
    if (j < 0 || j >= c.places.length) return { error: "Can't move that way." };
    [c.places[i], c.places[j]] = [c.places[j], c.places[i]];
    return "Order saved.";
  });
}
