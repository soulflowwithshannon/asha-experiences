import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Meet Ashley & Shannon",
  description: "Meet Ashley and Shannon, the two women behind ASHA Experiences. They plan and host every small-group retreat for women themselves, in Spain and Kenya.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About ASHA Experiences — Meet Ashley & Shannon",
    description: "The women behind ASHA Experiences, creating transformational international retreats for women.",
    url: "https://ashaexperiences.com/about",
    images: [{ url: "/images/shannonandashley.jpg", width: 1200, height: 800, alt: "Ashley and Shannon, founders of ASHA Experiences" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About ASHA Experiences — Meet Ashley & Shannon",
    description: "The women behind ASHA Experiences, creating transformational international retreats for women.",
    images: ["/images/shannonandashley.jpg"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
