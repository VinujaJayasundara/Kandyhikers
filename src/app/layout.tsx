import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WarpReveal } from "@/components/WarpReveal";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Snowfall } from "@/components/Snowfall";
import { TrailCursor } from "@/components/TrailCursor";
import { PlannerBar } from "@/components/planner/PlannerBar";
import { getCategoriesLite } from "@/lib/explore";
import { site } from "@/data/site";
import { IMG } from "@/data/catalog";
import { JsonLd, organizationLd } from "@/components/JsonLd";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Sri Lanka tour guide",
    "Kandy hiking",
    "Sri Lanka tailor-made tours",
    "Knuckles Mountain Range hike",
    "Pekoe Trail",
    "Sri Lanka private guide",
    "Sigiriya tour",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    images: [{ url: IMG.heroSigiriya, alt: "Aerial view of Sigiriya rock in Sri Lanka" }],
  },
  twitter: { card: "summary_large_image" },
};

// Colours the phone browser bar to match the site.
export const viewport: Viewport = {
  themeColor: "#f4f3ee",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategoriesLite(); // cached; refreshed when the admin edits categories
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={organizationLd()} />
        <Header categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer categories={categories} />
        <PlannerBar categories={categories} />
        <WhatsAppButton />
        <WarpReveal />
        <ScrollReveal />
        <TrailCursor />
        <Snowfall /> {/* December only; turns itself off in January */}
      </body>
    </html>
  );
}
