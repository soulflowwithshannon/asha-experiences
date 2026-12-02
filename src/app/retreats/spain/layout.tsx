import type { Metadata } from "next";

// DRAFT — Casa Amor (Spain, June 2027).
// Kept out of search, the nav, and the sitemap until it's ready to launch.
// When launching: flip robots to index, add to Nav + sitemap, and add Event
// JSON-LD (see mexico/layout.tsx) once dates, venue and price are confirmed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Casa Amor — Women's Retreat Spain 2027",
  description: "Casa Amor: a 5-night women's retreat in Andalusia, Spain, between the countryside of Vejer de la Frontera and the beaches of the Costa de la Luz. June 15–20, 2027.",
  alternates: {
    canonical: "/retreats/spain",
  },
};

export default function SpainLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
