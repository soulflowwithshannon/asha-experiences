import type { Metadata } from "next";

const description = "Casa Amor: a 6-day, all-inclusive women's retreat in Andalusia, Spain, June 15–20, 2027. A summer house near Vejer de la Frontera, yoga, flamenco and beach days. From $2,000, 10 spots.";

export const metadata: Metadata = {
  title: "Casa Amor — Women's Retreat Spain 2027",
  description,
  alternates: {
    canonical: "/retreats/spain",
  },
  openGraph: {
    title: "Casa Amor — Women's Retreat Spain 2027 | ASHA Experiences",
    description,
    url: "https://ashaexperiences.com/retreats/spain",
    images: [{ url: "/images/Vejer de la Frontera.jpeg", width: 1536, height: 2048, alt: "the white town of Vejer de la Frontera above the countryside and the sea" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Amor — Women's Retreat Spain 2027 | ASHA Experiences",
    description,
    images: ["/images/Vejer de la Frontera.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Casa Amor — Women's Retreat Spain 2027",
  "description": description,
  "startDate": "2027-06-15",
  "endDate": "2027-06-20",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Vejer de la Frontera, Andalusia",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Vejer de la Frontera",
      "addressRegion": "Andalusia",
      "addressCountry": "ES"
    }
  },
  "organizer": {
    "@type": "Organization",
    "name": "ASHA Experiences",
    "url": "https://ashaexperiences.com"
  },
  "image": "https://ashaexperiences.com/images/Vejer%20de%20la%20Frontera.jpeg",
  "url": "https://ashaexperiences.com/retreats/spain",
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": "2000",
    "highPrice": "3200",
    "priceCurrency": "USD",
    "availability": "https://schema.org/LimitedAvailability",
    "url": "https://ashaexperiences.com/retreats/spain"
  },
  "performer": [
    { "@type": "Person", "name": "Ashley" },
    { "@type": "Person", "name": "Shannon" }
  ]
};

export default function SpainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
