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
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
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
