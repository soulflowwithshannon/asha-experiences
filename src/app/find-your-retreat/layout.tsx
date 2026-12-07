import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Do You Need Right Now? A Quiz for Women",
  description: "Six honest questions to name what you need right now, with three small things to try this week and the women's retreat that holds it, in Kenya or Spain.",
  keywords: [
    "which women's retreat is right for me",
    "women's retreat quiz",
    "find your retreat",
    "women's retreat Kenya Spain",
    "what do I need right now quiz",
    "how to choose a women's retreat",
  ],
  alternates: {
    canonical: "/find-your-retreat",
  },
  openGraph: {
    title: "What Do You Need Right Now? | ASHA Experiences",
    description: "Six honest questions, three small things to try this week, and the retreat that holds it when you're ready.",
    url: "https://ashaexperiences.com/find-your-retreat",
    images: [{ url: "/images/Return to Love group sunset.jpg", width: 1200, height: 630, alt: "What do you need right now? A quiz by ASHA Experiences" }],
  },
};

export default function FindYourRetreatLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
