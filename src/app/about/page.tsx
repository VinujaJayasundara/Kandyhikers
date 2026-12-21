import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Users, Leaf, Compass, HeartHandshake, Mountain } from "lucide-react";
import { IMG, trips } from "@/data/trips";
import { places } from "@/data/destinations";
import { site } from "@/data/site";
import { ButtonLink, PageHero, Tag } from "@/components/ui";
import { GuestWall } from "@/components/GuestWall";
import { guestPhotos } from "@/data/guests";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Local Tour & Hiking Guides in Kandy",
  description: `Meet the certified local guides behind ${site.name}, based in Kandy, Sri Lanka.`,
};

const values = [
  { icon: ShieldCheck, title: "Safety first", body: "Licensed guides with first-aid training, checked routes and a plan B for weather." },
  { icon: Users, title: "Small groups", body: "Up to 12 people around Kandy and 1–3 on trips further afield, so the pace suits you." },
  { icon: Leaf, title: "Leave no trace", body: "We carry out what we carry in and keep to marked trails." },
  { icon: HeartHandshake, title: "Local first", body: "Village guides, family-run guesthouses and local cooks wherever we can." },
  { icon: Compass, title: "Tailor-made", body: "Every route can be adjusted to your fitness, time and interests." },
  { icon: Mountain, title: "Know the hills", body: "We've walked these trails in every season, so we know when and where to go." },
];

// The team, as listed on the WordPress site's About page.
const guides = [
  {
    name: site.leadGuide,
    role: "Lead certified guide & mentor",
    bio: "Lead guide and psychologist with 30+ years of hiking and leadership experience. Trained in wilderness first aid, navigation and sustainable tourism.",
    image: IMG.guideIvor,
  },
  {
    name: "Vinuja Jayasundara",
    role: "Web developer",
    bio: "Designed and built the Kandy Hikers website, and keeps it running.",
    image: IMG.guideVinuja,
  },
];

export default function AboutPage() {
  const stats = [
    { value: `${trips.length}`, label: "Guided experiences" },
    { value: `${places.length}`, label: "Destinations" },
    { value: "12", label: "Max group size" },
    { value: "Kandy", label: "Home base" },
  ];

  return (
    <>
      <PageHero
        image={IMG.aboutGuests}
        alt={`${site.leadGuide} with three guests in front of the green tea hills at Labookellie`}
        heightClass="min-h-[560px] sm:min-h-[640px]"
        imageClass="object-[75%_18%]"
        overlayClass="from-black/70 via-black/10 to-black/20"
        titleClass="lg:max-w-[40rem]"
        eyebrow="About us" title="Local guides, from the hills of Kandy">
        <p className="mt-4 max-w-xl text-white/85">Certified local experts. Unforgettable trails. Responsible tourism.</p>
      </PageHero>

      {/* Story */}
      <section className="mx-auto max-w-[1400px] px-3 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Tag>Our story</Tag>
            <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">How did we get here?</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                {site.name} began as a simple idea during countless treks across Sri Lanka&apos;s forests, hills and
                sacred trails. While exploring places like Kumana, Kataragama and the Knuckles Range, our founder and
                team realised that many people wanted to experience these journeys but lacked reliable guides and clear
                information.
              </p>
              <p>
                Combining years of hiking and leadership experience with technology and planning skills, we built{" "}
                {site.name} as a trusted way to book guided hikes and eco-friendly adventure tours. What started as a
                passion project among friends has grown into a community of hikers, explorers and nature lovers with
                one shared goal: to make Sri Lanka&apos;s most beautiful trails safe, accessible and unforgettable for
                everyone.
              </p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact">Plan a trip with us</ButtonLink>
            </div>
          </div>
          <div data-reveal className="relative h-[420px] overflow-hidden rounded-[var(--radius-panel)]">
            <Image src={IMG.tea} alt="Tea plantations in the Sri Lankan hill country" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        <dl data-reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-8">
              <dd className="display text-4xl text-moss-dark sm:text-5xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Values (mint band) */}
      <div className="band band-mint contours ridges mb-20">
      <section className="mx-auto max-w-[1400px] px-3 pt-14 sm:px-6 sm:pt-20">
        <Tag>How we work</Tag>
        <h2 className="display mt-4 max-w-3xl text-4xl text-moss-dark sm:text-5xl">What you can count on</h2>
        <div data-reveal-children className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-[var(--radius-panel)] bg-card p-8">
              <Icon className="h-7 w-7 text-moss" />
              <h3 className="mt-4 font-display text-lg font-bold uppercase">{title}</h3>
              <p className="mt-2 text-sm text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>
      </div>

      {/* Founder quote */}
      <section className="mx-auto max-w-[1400px] px-3 pb-20 sm:px-6">
        <figure data-reveal className="grid overflow-hidden rounded-[var(--radius-panel)] bg-moss text-white md:grid-cols-[1.4fr_1fr]">
          <blockquote className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-xl leading-relaxed sm:text-2xl">
              &ldquo;Every trail is more than just a path through nature; it&apos;s a journey inward. My goal with{" "}
              {site.name} is to guide people safely into the wild so they can discover not only Sri Lanka&apos;s beauty
              but also their own strength and resilience.&rdquo;
            </p>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold">{site.leadGuide}</span>
              <span className="text-white/85"> · Lead guide &amp; mentor</span>
            </figcaption>
          </blockquote>
          <div className="relative min-h-[320px]">
            <Image src={IMG.knucklesGuide} alt="Our guide standing above the forest in the Knuckles Range" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
          </div>
        </figure>
      </section>

      {/* Guides */}
      <section id="guides" className="mx-auto max-w-[1400px] scroll-mt-24 px-3 pb-20 sm:px-6">
        <Tag>Our team</Tag>
        <h2 className="display mt-4 text-4xl text-moss-dark sm:text-5xl">Meet the team</h2>
        <div data-reveal-children="pop" className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
          {guides.map((g, i) => (
            <article key={g.name + i} className="overflow-hidden rounded-[var(--radius-panel)] bg-card">
              <div className="relative aspect-[4/5]">
                <Image src={g.image} alt={g.name} fill sizes="(min-width:640px) 450px, 100vw" className="object-cover object-top" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-extrabold uppercase">{g.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-moss">{g.role}</p>
                <p className="mt-3 text-sm text-muted">{g.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Past guests (sand band) */}
      <div className="band band-sand contours mb-3">
      <section id="guests" className="mx-auto max-w-[1400px] scroll-mt-24 px-3 py-14 sm:px-6 sm:py-20">
        <Tag>Our guests</Tag>
        <h2 className="display mt-4 max-w-3xl text-4xl text-moss-dark sm:text-5xl">Travellers we&apos;ve guided</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          Couples, families, friends and solo travellers from around the world, on the trails, tea estates, temples and
          safaris of Sri Lanka.
        </p>
        <div className="mt-10">
          <GuestWall photos={guestPhotos} masonry />
        </div>
      </section>
      </div>
    </>
  );
}
