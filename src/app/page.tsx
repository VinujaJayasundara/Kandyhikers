import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Users, Leaf, Compass, MapPinned, HeartHandshake, SlidersHorizontal, MessageCircle } from "lucide-react";
import { IMG } from "@/data/trips";
import { site, whatsappLink } from "@/data/site";
import { ButtonLink, Tag } from "@/components/ui";
import { CategoryTiles } from "@/components/CategoryTiles";
import { getCatalog } from "@/lib/explore";
import { Accordion } from "@/components/Accordion";
import { RecentReviews } from "@/components/testimonials/RecentReviews";
import { BounceCards } from "@/components/BounceCards";
import { guestPhotos } from "@/data/guests";
import { FootstepTrail } from "@/components/FootstepTrail";
import { SocialIcons } from "@/components/SocialIcons";
import { ZoomImage } from "@/components/ZoomImage";

// Five guest photos for the bouncing stack (guests-NN.jpg).
const bounceGuests = [20, 4, 5, 12, 9].map((n) => guestPhotos.find((p) => p.src.endsWith(`-${String(n).padStart(2, "0")}.jpg`))!);

const steps = [
  {
    n: "01",
    title: "Choose your places",
    body: "Browse temples, mountains, villages, waterfalls, safaris and beaches, and add what you like to your trip. Or just tell us what you're after and we'll suggest a route.",
    bg: "bg-clay",
  },
  {
    n: "02",
    title: "Plan it with a local guide",
    body: "We shape the itinerary around your pace, dates and group, then send a custom quote over WhatsApp or email. No payment until it's right.",
    bg: "bg-sand",
  },
  {
    n: "03",
    title: "Hit the trail",
    body: "Meet your certified guide and set off on the trail. Water, permits and local know-how are sorted.",
    bg: "bg-moss text-white",
  },
];

const packing = [
  {
    title: "Footwear — grippy, broken-in, ankle support",
    body: "Trails around Kandy get muddy and rocky after rain. Trail runners work for easy walks; hiking boots for Knuckles and Alagalla.",
  },
  {
    title: "Rain layer — the hills make their own weather",
    body: "Afternoon showers are common in the hill country all year. A light, packable rain jacket is enough.",
  },
  {
    title: "Water, sun & snacks",
    body: "Carry 1.5–2 litres per person. Your guide brings extra water and a snack pack on most trips.",
  },
  {
    title: "Temple-ready clothing",
    body: "Cover shoulders and knees for temple visits like Sri Dalada Maligawa. Bring socks for hot stone floors.",
  },
  {
    title: "Leech socks for forest trails",
    body: "In wet months the Knuckles forests have leeches. They're harmless, but leech socks make the walk more comfortable.",
  },
];

const why = [
  { icon: ShieldCheck, title: "Certified guides", body: "Licensed, first-aid trained locals." },
  { icon: Users, title: "Small groups", body: "Up to 12 around Kandy, 1–3 further afield." },
  { icon: Leaf, title: "Responsible travel", body: "Leave-no-trace, local suppliers." },
  { icon: Compass, title: "Tailor-made", body: "Every journey planned around you." },
];

const reasons = [
  { icon: MapPinned, title: "Local knowledge", body: "Born and raised in Sri Lanka, we know the quiet trails, the best light and the places most visitors never find." },
  { icon: ShieldCheck, title: "Safe & flexible travel", body: "First-aid trained, licensed guiding, and plans that change with the weather, your energy and your interests." },
  { icon: HeartHandshake, title: "Authentic experiences", body: "Village meals, temple rituals and time with local communities, arranged respectfully and never staged." },
];

export default async function Home() {
  const catalog = await getCatalog();

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="px-3 pt-3">
        <div className="relative mx-auto flex min-h-[640px] max-w-[1400px] flex-col justify-end overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white md:h-[calc(100svh-1.5rem)] md:max-h-[860px]">
          <Image
            src={IMG.pidurangala}
            alt="Misty rock summit rising above the Sri Lankan forest"
            fill
            fetchPriority="high"
            loading="eager"
            quality={60}
            sizes="100vw"
            // The rock is in the middle of the photo, where the headline sits. Zoom in from the bottom
            // (bottom-left on wider screens) so it moves up into the open sky, above and right of the text.
            className="origin-bottom scale-[1.6] object-cover md:origin-bottom-left md:scale-150"
          />
          {/* Phones: darker from the middle down so the text stays readable over the bright sky. */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/45 to-black/80 md:from-black/45 md:via-transparent md:to-black/60" />
          {/* Yellow footprints follow the mouse over the photo (desktop only), like the trail in the logo. */}
          <FootstepTrail className="text-sun" />

          <div className="relative px-5 pb-6 pt-28 sm:px-10 md:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-sm sm:tracking-[0.2em]">
              Personally guided by {site.leadGuide}
            </p>
            <h1 className="display mt-3 max-w-5xl text-[2.1rem] leading-[0.95] [text-shadow:0_2px_16px_rgb(0_0_0/0.35)] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Plan Your Tours in Sri Lanka with an Experienced Guide
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white sm:mt-5 sm:text-base">
              From the UNESCO Cultural Triangle to misty cloud forests and rainforests, hidden villages to golden beaches,
              we plan journeys around you.
            </p>

            <div className="mt-5 flex flex-col gap-6 text-xs sm:mt-6 sm:flex-row sm:items-end sm:justify-between sm:border-t sm:border-white/25 sm:pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-moss-dark"
                >
                  Plan My Tour <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ButtonLink href="/experiences" variant="light">
                  Explore Experiences
                </ButtonLink>
                {/* Small and quiet, so they don't compete with the two buttons. */}
                <span className="mx-1 hidden h-6 w-px bg-white/30 sm:block" aria-hidden />
                <SocialIcons />
              </div>
              <dl className="hidden grid-cols-3 gap-6 text-white/70 sm:grid sm:min-w-[380px]">
                <div>
                  <dt>Base</dt>
                  <dd className="mt-1 font-semibold text-white">Kandy</dd>
                </div>
                <div>
                  <dt>Best season</dt>
                  <dd className="mt-1 font-semibold text-white">Dec – Apr</dd>
                </div>
                <div>
                  <dt>Highest peak</dt>
                  <dd className="mt-1 font-semibold text-white">2,524 m</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Introduction ───── */}
      <section className="mx-auto max-w-[1400px] px-3 py-3">
        <div data-reveal-children className="grid gap-3 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col justify-between rounded-[var(--radius-panel)] bg-moss p-7 text-white sm:p-10">
            <Tag dark>Welcome</Tag>
            <div className="mt-10">
              <h2 className="display text-3xl sm:text-4xl">Ayubowan, welcome to Sri Lanka</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90">
                We&apos;re a local guiding team from Kandy, in the heart of Sri Lanka. Every trip is
                personally planned and guided by {site.leadGuide}, a local guide with more than 30 years of hiking and
                leadership experience across the island.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90">
                Explore the island your way, from Kandy&apos;s UNESCO World Heritage city to the UNESCO Cultural
                Triangle, from national parks to golden beaches, from Peak Wilderness and UNESCO sites to authentic
                village experiences, and from scenic hikes to white-water rafting.
              </p>
            </div>
          </div>

          <div className="relative min-h-[260px] overflow-hidden rounded-[var(--radius-panel)]">
            <Image src={IMG.campfire} alt="Kandy Hikers guide with guests on a hill-country trip" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>

          <div className="rounded-[var(--radius-panel)] bg-card p-6 sm:p-8 lg:col-span-2">
            <h2 className="display text-2xl text-moss-dark sm:text-3xl">Why travel with us</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {reasons.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-moss/10 text-moss">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="mt-3 font-display text-base font-bold uppercase">{title}</p>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="tailor-made" className="flex scroll-mt-24 flex-col gap-6 rounded-[var(--radius-panel)] bg-moss-dark p-6 text-white sm:p-8 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun text-ink">
                <SlidersHorizontal className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase">Tailor-made itineraries</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">
                  We build your itinerary the way you want it. Choose your interests and activities, set your pace, and we&apos;ll plan the rest. Because every trip is custom, prices vary depending on your itinerary, group size and
                  duration.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-stretch xl:flex-row xl:items-center">
              <p className="text-center">
                <span className="block text-[11px] uppercase tracking-widest text-white/70">Pricing</span>
                <span className="font-display text-lg font-extrabold uppercase">Price on request</span>
                <span className="block text-[11px] text-white/70">Free quote · reply within hours</span>
              </p>
              <Link
                href="/contact"
                className="rounded-full bg-sun px-5 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                Get a custom quote
              </Link>
              <a
                href={whatsappLink("Hi! I'd like a custom quote for a tailor-made Sri Lanka trip.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Explore by type (mint band + map contours) ───── */}
      <div className="band band-mint contours ridges">
        <section className="mx-auto max-w-[1400px] px-3 py-12 sm:px-6 sm:py-16">
          <div className="text-center">
            <Tag>Explore by category</Tag>
            <h2 className="display mx-auto mt-4 max-w-4xl text-4xl text-moss-dark sm:text-6xl">
              One island, every kind of journey
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-muted">
              Pick a category, add the places you like to your trip, and mix as many as you want. We&apos;ll plan the
              route.
            </p>
          </div>
          <div data-reveal className="mt-10">
            <CategoryTiles catalog={catalog} />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <ButtonLink href="/experiences">Browse everything &amp; build a custom trip</ButtonLink>
            <ButtonLink href="/experiences#sample-trips" variant="outline">See sample trips</ButtonLink>
          </div>
        </section>
      </div>

      {/* ───── How it works — stacked cards ───── */}
      <section className="mx-auto max-w-[1400px] px-3 pb-0 pt-14 sm:px-6 sm:pt-20">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Tag>How it works</Tag>
            <h2 className="display mt-4 text-[2rem] text-moss-dark min-[360px]:text-4xl sm:text-5xl">From first message to trailhead</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              No booking engine and no hidden fees. Talk to a real guide, agree on the plan, and go.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact">Start planning</ButtonLink>
            </div>
          </div>
          {/* Cards stick as you scroll; each leaves its number and title showing above the next (--stack-step). */}
          <ol className="relative [--stack-step:3.6rem] [--stack-top:5.5rem] sm:[--stack-step:4.6rem] sm:[--stack-top:7rem]">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className={`sticky mb-4 rounded-[var(--radius-panel)] p-5 shadow-[0_-6px_24px_rgb(0_0_0/0.10)] sm:p-8 ${s.bg}`}
                style={{ top: `calc(var(--stack-top) + ${i} * var(--stack-step))` }}
              >
                <div className="flex items-baseline gap-3 sm:justify-between sm:gap-6">
                  <span className="display shrink-0 text-2xl opacity-60 sm:order-last sm:text-3xl">{s.n}</span>
                  <h3 className="display text-2xl leading-tight sm:text-4xl">{s.title}</h3>
                </div>
                <p className="mt-4 sm:mt-6 max-w-md text-sm leading-relaxed opacity-90">{s.body}</p>
                {s.n === "03" && (
                  <div className="relative mt-8 h-56 overflow-hidden rounded-2xl">
                    <Image src={IMG.pekoeRidge} alt="Hiker on a ridge path on the Pekoe Trail, with cliffs and blue sky ahead" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
              </li>
            ))}
            {/* Scroll room inside the list (sticky cards ignore padding): the finished stack stays pinned a while. */}
            <li aria-hidden className="h-[55vh] lg:h-[40vh]" />
          </ol>
        </div>
      </section>

      {/* ───── Reviews: 3 best-rated, plus the review form ───── */}
      <div className="band band-sand contours pt-14 sm:pt-20">
        <RecentReviews limit={3} sort="top" collapsibleForm />
      </div>

      {/* ───── Past guests photo wall (src/data/guests.ts) ───── */}
      <section id="guests" className="mx-auto max-w-[1400px] scroll-mt-24 overflow-x-clip px-3 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Tag>Our guests</Tag>
            <h2 className="display mt-4 max-w-3xl text-4xl text-moss-dark sm:text-5xl">Travellers we&apos;ve guided</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              Real moments from real trips: couples, families and friends from around the world, on the trails, tea
              estates and safaris of Sri Lanka.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about#guests" variant="outline">
                See all {guestPhotos.length} photos
              </ButtonLink>
            </div>
          </div>
          <BounceCards
            className="mx-auto"
            images={bounceGuests.map((p) => ({ src: p.src, alt: `Kandy Hikers guests: ${p.caption}` }))}
            containerWidth={640}
            containerHeight={360}
            cardSize={220}
            spread={80}
            rotation={7}
            arc={6}
            pushDistance={90}
            hoverScale={1.08}
            bounciness={0.6}
            animationDelay={0.2}
            animationStagger={0.08}
            borderWidth={6}
            borderColor="#fbfaf6"
            radius={26}
          />
        </div>

        {/* Collage of guests with {site.leadGuide} */}
        <figure data-reveal className="mx-auto mt-12 max-w-3xl">
          <div className="overflow-hidden rounded-[var(--radius-panel)] bg-white p-2 shadow-xl ring-1 ring-line sm:p-3">
            {/* Click to see the collage full screen. */}
            <ZoomImage
              src="/images/guests/guests-collage.jpg"
              alt={`Collage of Kandy Hikers guests from around the world with ${site.leadGuide}, at tea estates, waterfalls and lakes in Sri Lanka`}
              width={1400}
              height={1400}
            >
              <Image
                src="/images/guests/guests-collage.jpg"
                alt={`Collage of Kandy Hikers guests from around the world with ${site.leadGuide}, at tea estates, waterfalls and lakes in Sri Lanka`}
                width={1400}
                height={1400}
                sizes="(min-width: 768px) 768px, 100vw"
                className="h-auto w-full rounded-[calc(var(--radius-panel)-0.5rem)]"
              />
            </ZoomImage>
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted">
            {site.leadGuide} with guests from around the world, at tea estates, waterfalls and lakes across Sri Lanka.
          </figcaption>
        </figure>
      </section>

      {/* ───── Packing guide (accordion) ───── */}
      <section className="mx-auto max-w-[1400px] px-3 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Tag>Travel guide</Tag>
            <h2 className="display mt-4 text-[2rem] text-moss-dark min-[360px]:text-4xl sm:text-5xl">What to pack for a Sri Lankan trail</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Tropical heat at the trailhead, cool mist on the ridge, sometimes both in one morning. Here&apos;s what our
              guides tell every group.
            </p>
            <div data-reveal className="relative mt-8 hidden h-72 overflow-hidden rounded-[var(--radius-panel)] lg:block">
              <Image src={IMG.tent} alt="Hiker resting under a rock overhang above the valley" fill sizes="50vw" className="object-cover" />
            </div>
          </div>
          <div data-reveal className="lg:pt-16">
            <Accordion items={packing} />
            <Link href="/guide" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-moss hover:underline">
              Read the full travel guide <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───── Why us strip (mint band) ───── */}
      <div className="band band-mint contours ridges mb-3 pt-14 sm:pt-16">
        <section className="mx-auto max-w-[1400px] px-3 pb-14 sm:px-6 sm:pb-16">
          <Tag>Why choose us</Tag>
          <div data-reveal className="mt-4 grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className={`p-8 ${i === 0 ? "bg-sand/60" : "bg-card"}`}>
                <Icon className="h-7 w-7 text-moss" />
                <p className="mt-4 font-display text-base font-bold uppercase">{title}</p>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
