import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "@/data/catalog";
import type { CategoryLite } from "@/data/explore";
import { site } from "@/data/site";
import { CurrentYear } from "./CurrentYear";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/about#guides", label: "Our guides" },
      { href: "/destinations", label: "Destinations" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/guide", label: "Travel guide & FAQ" },
      { href: "/terms", label: "Booking terms" },
      { href: "/cancellation-policy", label: "Cancellation policy" },
      { href: "/privacy", label: "Privacy" },
      { href: "/photo-credits", label: "Photo credits" },
    ],
  },
];

export function Footer({ categories }: { categories: CategoryLite[] }) {
  const experiences = [
    ...categories.map((c) => ({ href: `/experiences/type/${c.id}`, label: c.name })),
    { href: "/experiences", label: "Build a custom trip" },
  ];
  return (
    <footer className="px-3 pb-3">
      {/* Closing CTA panel */}
      <section className="relative mx-auto max-w-[1400px] overflow-hidden rounded-t-[var(--radius-panel)] bg-moss text-white">
        <div className="relative z-10 flex flex-col gap-6 px-6 pb-28 pt-12 sm:px-12 sm:pb-40 sm:pt-14 md:flex-row md:items-start md:justify-between md:pb-56">
          <h2 className="display max-w-3xl text-[2.75rem] sm:text-7xl lg:text-8xl">Your Sri Lanka journey starts here</h2>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Plan My Tour <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <Image
          src={IMG.mistyHiker}
          alt=""
          width={1800}
          height={700}
          className="absolute inset-x-0 bottom-0 h-40 w-full object-cover sm:h-56 object-top opacity-80 mix-blend-luminosity md:h-72"
          style={{ maskImage: "linear-gradient(to bottom, transparent, black 45%)" }}
        />
      </section>

      <div className="mx-auto max-w-[1400px] rounded-b-[var(--radius-panel)] bg-ink px-6 py-12 text-white/80 sm:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1.8fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo className="text-white" />
            <p className="max-w-xs text-sm leading-relaxed">{site.description}</p>
            <p className="text-sm">{site.address}</p>
          </div>
          <div>
            <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-white">Experiences</h3>
            <ul className="columns-2 gap-6 text-sm">
              {experiences.map((l) => (
                <li key={l.href} className="break-inside-avoid">
                  <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-white">{col.title}</h3>
              <ul className="space-y-0.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="-my-2 flex gap-5">
            <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-white">Facebook</a>
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-white">Instagram</a>
            <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-white">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
