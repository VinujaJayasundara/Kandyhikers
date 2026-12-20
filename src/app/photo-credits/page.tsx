import type { Metadata } from "next";
import Image from "next/image";
import { photoCredits } from "@/data/photoCredits";

export const metadata: Metadata = {
  alternates: { canonical: "/photo-credits" },
  title: "Photo credits",
  description: "Credits and licences for photos used on this site from Wikimedia Commons.",
};

export default function PhotoCreditsPage() {
  const list = Object.entries(photoCredits);
  return (
    <section className="mx-auto max-w-5xl px-3 pb-20 pt-28 sm:px-6">
      <h1 className="display text-4xl text-moss-dark sm:text-5xl">Photo credits</h1>
      <p className="mt-4 max-w-2xl text-sm text-muted">
        Most photos on this site are our own. The ones below come from Wikimedia Commons and are used under the free
        licences shown, with thanks to their photographers. Some are illustrative and were not taken at the place
        itself; that is noted where it applies.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {list.map(([src, c]) => (
          <li key={src} className="flex gap-4 rounded-[var(--radius-panel)] bg-card p-4">
            <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
              <Image src={src} alt="" fill sizes="112px" className="object-cover" />
            </div>
            <div className="min-w-0 text-sm">
              <p className="font-semibold">{c.title}</p>
              {c.note && <p className="text-xs text-muted">{c.note}</p>}
              <p className="mt-1 text-xs text-muted">
                By{" "}
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline">
                  {c.author}
                </a>{" "}
                ·{" "}
                {c.licenceUrl ? (
                  <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline">
                    {c.licence}
                  </a>
                ) : (
                  c.licence
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
