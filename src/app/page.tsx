import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

// The page itself is a client component (src/components/HomePage.tsx), so the
// home page's metadata lives here.
export const metadata: Metadata = {
  title: { absolute: "ASHA Experiences — Small-Group Retreats for Women in Spain & Kenya" },
  description:
    "Small-group, all-inclusive retreats for women: Casa Amor in Spain (June 2027) and a safari retreat in Kenya (Nov 2027). Ten women, two hosts all week, most come solo.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
