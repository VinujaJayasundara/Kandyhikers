import { site } from "@/data/site";

// Outline brand icons in the same style as the rest of the site's icons (24×24, 2px stroke).
const paths = {
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  YouTube: (
    <>
      <path d="M2.5 7.1A2.8 2.8 0 0 1 4.5 5C6.3 4.5 12 4.5 12 4.5s5.7 0 7.5.5a2.8 2.8 0 0 1 2 2.1c.5 1.8.5 4.9.5 4.9s0 3.1-.5 4.9a2.8 2.8 0 0 1-2 2.1c-1.8.5-7.5.5-7.5.5s-5.7 0-7.5-.5a2.8 2.8 0 0 1-2-2.1C2 15.1 2 12 2 12s0-3.1.5-4.9Z" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
};

const links = [
  { name: "Facebook", href: site.socials.facebook },
  { name: "Instagram", href: site.socials.instagram },
  { name: "YouTube", href: site.socials.youtube },
] as const;

/** Small round icon links to Kandy Hikers on Facebook, Instagram and YouTube (open in a new tab). */
export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`} aria-label="Kandy Hikers on social media">
      {links.map((l) => (
        <li key={l.name}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Kandy Hikers on ${l.name} (opens in a new tab)`}
            title={l.name}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              {paths[l.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
