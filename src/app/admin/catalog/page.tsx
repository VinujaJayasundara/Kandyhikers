import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IMG, trips } from "@/data/trips";
import { regions, type Region } from "@/data/destinations";
import { guestPhotos } from "@/data/guests";
import { colorOf } from "@/data/explore";
import { adminEnabled, isAdmin } from "@/lib/admin";
import { canSaveCatalog, detailsOf, readCatalog, toPlaceCard } from "@/lib/explore";
import { CategoryIcon } from "@/components/CategoryIcon";
import { adminLogout } from "../actions";
import { LoginForm } from "../reviews/LoginForm";
import { CategoryForm, DeleteButton, MoveButtons, PlaceForm, type Option } from "./CatalogForms";

export const metadata: Metadata = {
  title: "Categories & places",
  robots: { index: false, follow: false },
};

export default function AdminCatalogPage() {
  return (
    <section className="mx-auto max-w-5xl px-3 pb-20 pt-28 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">Categories &amp; places</h1>
      <p className="mt-2 text-sm text-muted">
        Add, edit and remove the experience categories and the places in them. Changes show on the site straight
        away.{" "}
        <Link href="/admin/reviews" className="font-semibold text-moss underline">Reviews</Link> ·{" "}
        <Link href="/admin/seasons" className="font-semibold text-moss underline">Season dates</Link>
      </p>
      {/* Reads the login cookie, so it renders per request. */}
      <Suspense fallback={<p className="mt-6 text-sm text-muted">Loading…</p>}>
        <Editor />
      </Suspense>
    </section>
  );
}

const fileLabel = (src: string) => src.replace(/^\/images\//, "");

async function Editor() {
  if (!adminEnabled()) {
    return (
      <div className="mt-6 rounded-[var(--radius-panel)] bg-card p-6 text-sm leading-relaxed text-muted">
        <p className="font-semibold text-ink">Admin is off.</p>
        <p className="mt-2">
          Set an <code>ADMIN_PASSWORD</code> environment variable (Vercel → Settings → Environment Variables, or{" "}
          <code>.env.local</code> locally) and redeploy to edit categories here.
        </p>
      </div>
    );
  }
  if (!(await isAdmin())) return <LoginForm />;

  const catalog = await readCatalog();
  const { categories, places } = catalog;

  const regionOptions: Option[] = (Object.keys(regions) as Region[]).map((r) => ({ value: r, label: regions[r].label }));
  const tripOptions: Option[] = trips.map((t) => ({ value: t.slug, label: t.title })).sort((a, b) => a.label.localeCompare(b.label));
  const imageSet = new Set<string>([
    ...Object.values(IMG),
    ...trips.flatMap((t) => t.images),
    ...guestPhotos.map((g) => g.src),
    ...places.flatMap((p) => (p.image ? [p.image] : [])),
  ]);
  const imageOptions: Option[] = [...imageSet]
    .filter((src) => src.startsWith("/images/"))
    .sort()
    .map((src) => ({ value: src, label: fileLabel(src) }));
  const formProps = { categories, regions: regionOptions, images: imageOptions, trips: tripOptions };

  return (
    <div className="mt-6">
      <div className="flex justify-end">
        <form action={adminLogout}>
          <button className="text-sm font-semibold text-moss underline">Sign out</button>
        </form>
      </div>
      {!canSaveCatalog && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
          No database is connected, so changes can&apos;t be saved here. Add Upstash for Redis in Vercel → Storage.
        </p>
      )}

      {/* Jump list */}
      <nav aria-label="Categories" className="mt-4 flex flex-wrap gap-2">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#cat-${c.id}`}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
            style={{ backgroundColor: colorOf(c) }}
          >
            <CategoryIcon icon={c.icon} className="h-3.5 w-3.5" />
            {c.name}
          </a>
        ))}
        <a href="#new-category" className="rounded-full border border-ink px-3 py-1.5 text-xs font-semibold">+ New category</a>
      </nav>

      <ul className="mt-6 space-y-6">
        {categories.map((c) => {
          const inCat = places.filter((p) => p.category === c.id);
          return (
            <li key={c.id} id={`cat-${c.id}`} className="scroll-mt-24 overflow-hidden rounded-[var(--radius-panel)] bg-card">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-white sm:p-6" style={{ backgroundColor: colorOf(c) }}>
                <h2 className="flex items-center gap-2 font-display text-xl font-extrabold uppercase">
                  <CategoryIcon icon={c.icon} className="h-5 w-5" /> {c.name}
                  <span className="text-xs font-semibold normal-case opacity-80">· {inCat.length} places</span>
                </h2>
                <Link href={`/experiences/type/${c.id}`} className="text-xs font-semibold underline">View page</Link>
              </div>
              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-end gap-1">
                  <MoveButtons kind="category" id={c.id} />
                  <DeleteButton kind="category" id={c.id} name={c.name} />
                </div>
                <details className="rounded-2xl border border-line p-4">
                  <summary className="cursor-pointer text-sm font-semibold">Edit category</summary>
                  <div className="mt-4">
                    <CategoryForm category={c} />
                  </div>
                </details>

                <h3 className="pt-2 text-xs font-semibold uppercase tracking-widest text-muted">Places</h3>
                <ul className="space-y-2">
                  {inCat.map((p) => {
                    const card = toPlaceCard(p);
                    return (
                      <li key={p.id} className="rounded-2xl border border-line">
                        <details className="group p-4">
                          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                            <span className="min-w-0">
                              <span className="block font-semibold">{p.name}</span>
                              <span className="block text-xs text-muted">
                                {[card.regionLabel, card.duration, detailsOf(p) ? "detail page" : p.trip ? "trip page" : "no page", card.image ? null : "no photo"]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            </span>
                            <span className="text-xs font-semibold text-moss group-open:hidden">Edit</span>
                          </summary>
                          <div className="mt-4">
                            <PlaceForm place={{ ...p, details: detailsOf(p) }} {...formProps} />
                            <div className="mt-3 flex flex-wrap items-center justify-end gap-1 border-t border-line pt-3">
                              <MoveButtons kind="place" id={p.id} />
                              <DeleteButton kind="place" id={p.id} name={p.name} />
                            </div>
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
                <details className="rounded-2xl bg-paper p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-moss-dark">+ Add a place to {c.name}</summary>
                  <div className="mt-4">
                    <PlaceForm defaultCategory={c.id} {...formProps} />
                  </div>
                </details>
              </div>
            </li>
          );
        })}
      </ul>

      <div id="new-category" className="mt-8 scroll-mt-24 rounded-[var(--radius-panel)] bg-card p-5 sm:p-6">
        <h2 className="font-display text-xl font-extrabold uppercase">New category</h2>
        <div className="mt-4">
          <CategoryForm />
        </div>
      </div>
    </div>
  );
}
