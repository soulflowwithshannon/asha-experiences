import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PostHogProvider from "@/components/PostHogProvider";
import ContactBubble from "@/components/ContactBubble";
import SmoothScroll from "@/components/SmoothScroll";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Fonts live in ./fonts rather than next/font/google, so a build never depends
// on reaching Google (a failed download broke the Dec 13, 2026 deploy).
// Latin subsets only; licences sit beside the files.
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "300 600", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "300 600", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  src: [{ path: "./fonts/dm-sans.woff2", weight: "300 500", style: "normal" }],
});

// Headings. DM Serif Display ships in one weight only (400); globals.css
// turns off fake bolding wherever this font is used.
const headingFont = localFont({
  variable: "--font-heading",
  src: [
    { path: "./fonts/dm-serif-display.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-serif-display-italic.woff2", weight: "400", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

// Monoline neon-style script, used only for the Casa Amor (Spain) title.
// preload: false so other pages never download it.
const scriptFont = localFont({
  variable: "--font-script",
  src: [{ path: "./fonts/sacramento.woff2", weight: "400", style: "normal" }],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "ASHA Experiences — Small-Group Retreats for Women in Spain & Kenya",
    template: "%s | ASHA Experiences",
  },
  description: "Small-group, all-inclusive retreats for women in Spain and Kenya, hosted start to finish by Ashley and Shannon. Yoga, sound healing, ceremony and sisterhood, ten women at a time.",
  keywords: [
    // core retreat searches
    "women's retreat",
    "international retreat for women",
    "transformational travel for women",
    "women's wellness retreat",
    "spiritual retreat for women",
    "luxury retreat for women",
    "women's group retreat",
    "women's travel retreat",
    "women's retreat 2026",
    "women's retreat 2027",
    // healing + inner work
    "women's healing retreat",
    "self-love retreat for women",
    "self-discovery retreat women",
    "women's inner healing retreat",
    "emotional healing retreat women",
    "retreat for women who need a reset",
    "retreat for burnt out women",
    "retreat for overwhelmed women",
    "women finding themselves again",
    "retreat to reconnect with yourself",
    "women's mental wellness retreat",
    // practices
    "women's yoga retreat",
    "sound healing retreat",
    "sound bath retreat women",
    "meditation retreat for women",
    "visualization retreat women",
    "somatic retreat women",
    "women's ceremony retreat",
    "reiki retreat women",
    "breathwork retreat women",
    "yoga and healing retreat",
    "yoga sound healing retreat",
    // community + sisterhood
    "women's sisterhood retreat",
    "women's community retreat",
    "women's connection retreat",
    "women's circle retreat",
    "retreat to find your community",
    "women supporting women retreat",
    "group retreat for women",
    "women's friendship retreat",
    // destinations
    "Kenya retreat for women",
    "Morocco retreat for women",
    "safari retreat women",
    "desert retreat women",
    // brand
    "ASHA Experiences",
    "transformational retreat 2026",
  ],
  authors: [{ name: "ASHA Experiences" }],
  creator: "ASHA Experiences",
  metadataBase: new URL("https://ashaexperiences.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ashaexperiences.com",
    siteName: "ASHA Experiences",
    title: "ASHA Experiences — International Retreats for Women",
    description: "ASHA Experiences creates transformational international retreats for women — in Spain and Kenya. Come back to yourself.",
    images: [{ url: "/images/Return to Love group sunset.jpg", width: 1200, height: 630, alt: "ASHA Experiences — Women's Retreat" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ASHA Experiences — International Retreats for Women",
    description: "ASHA Experiences creates transformational international retreats for women — in Spain and Kenya. Come back to yourself.",
    images: ["/images/Return to Love group sunset.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

// Site-wide identity. The retreat pages add their own Event schema on top.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ashaexperiences.com/#organization",
      name: "ASHA Experiences",
      legalName: "ASHA Experiences LLC",
      url: "https://ashaexperiences.com",
      logo: {
        "@type": "ImageObject",
        url: "https://ashaexperiences.com/images/asha-logo-brown.webp",
      },
      description:
        "Small-group, all-inclusive retreats for women in Spain and Kenya, hosted start to finish by co-founders Ashley and Shannon. Ten women per retreat, most of them travelling solo.",
      email: "connect@ashaexperiences.com",
      sameAs: ["https://instagram.com/asha_experiences"],
      founder: [
        { "@type": "Person", name: "Ashley" },
        { "@type": "Person", name: "Shannon" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ashaexperiences.com/#website",
      url: "https://ashaexperiences.com",
      name: "ASHA Experiences",
      publisher: { "@id": "https://ashaexperiences.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${headingFont.variable} ${scriptFont.variable}`}>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <PostHogProvider>
          <SmoothScroll>
          <Nav />
          {children}
          <Footer />
          <ContactBubble />
          </SmoothScroll>
        </PostHogProvider>
        <SpeedInsights />

        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NJZM4JDKZP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NJZM4JDKZP');
          `}
        </Script>
      </body>
    </html>
  );
}
