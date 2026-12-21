import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { IMG, trips } from "@/data/trips";
import { site, whatsappLink } from "@/data/site";
import { PageHero } from "@/components/ui";
import { EnquiryForm, type EnquiryTrip } from "./EnquiryForm";
import { getSeasons } from "@/lib/seasons";
import { getCategoriesLite } from "@/lib/explore";
import { MapEmbed } from "./MapEmbed";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact a Local Tour Guide in Kandy",
  description: "Plan your Sri Lanka hike or tour with a certified local guide in Kandy. Message us on WhatsApp, call or email with your dates and interests.",
};

export default async function ContactPage() {
  const seasons = await getSeasons();
  const tripOptions: EnquiryTrip[] = trips.map((t) => ({
    slug: t.slug,
    title: t.title,
    ...(t.seasonal && { seasonal: { season: seasons[t.slug] ?? null } }),
    ...(t.stops?.pick && { pickLabel: t.stops.pick.label }),
  }));
  const details = [
    { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: whatsappLink() },
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Based in", value: site.address },
    { icon: Clock, label: "Hours", value: "Every day, 7am – 9pm (Sri Lanka time)" },
  ];

  return (
    <>
      <PageHero image={IMG.kandy} eyebrow="Contact" title="Plan my tour">
        <p className="mt-4 max-w-xl text-white/85">
          Tell us what you&apos;d like to do and a local guide will get back to you with dates, a route and a custom quote.
        </p>
      </PageHero>

      <section className="mx-auto grid max-w-[1400px] gap-3 px-3 py-3 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[var(--radius-panel)] bg-card p-6 sm:p-10">
          <h2 className="display text-3xl text-moss-dark">Get a custom quote</h2>
          <div className="mt-8">
            <Suspense fallback={<div className="h-[480px]" />}>
              <EnquiryForm trips={tripOptions} categories={await getCategoriesLite()} />
            </Suspense>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-[var(--radius-panel)] bg-moss p-6 text-white sm:p-10">
            <h2 className="display text-3xl">Talk to us directly</h2>
            <ul className="mt-6 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-white/70" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/90">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="inline-block py-1 text-sm font-semibold hover:underline"
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="min-h-[280px] flex-1 overflow-hidden rounded-[var(--radius-panel)] bg-line">
            <MapEmbed address={site.address} />
          </div>
        </div>
      </section>
    </>
  );
}
