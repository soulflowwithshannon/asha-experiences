"use client";

import { Bed, ForkKnife, Van, Compass, Sparkle, UsersThree } from "@phosphor-icons/react";
import FadeIn from "@/components/FadeIn";
import RetreatMap from "@/components/RetreatMap";

/**
 * "you book the flight. we handle the rest." The all-inclusive promise beside
 * the map of both retreats. Every item here is on the included list of every retreat page; flights
 * and small extras (tips, souvenirs, visas where needed) are always on her.
 */
const items = [
  { icon: Bed, label: "where you sleep" },
  { icon: ForkKnife, label: "every meal" },
  { icon: Van, label: "ground transport" },
  { icon: Compass, label: "every excursion" },
  { icon: Sparkle, label: "ceremonies & workshops" },
  { icon: UsersThree, label: "the two of us, all week" },
];

const body = { fontFamily: "var(--font-dm-sans)", fontSize: 16, lineHeight: 1.5, color: "var(--color-text-body)" };

export default function AllInclusive({
  background = "var(--color-bg-page)",
}: {
  background?: string;
}) {
  return (
    <section style={{ background, borderTop: "0.5px solid var(--color-border)", padding: "80px 32px" }}>
      <div className="incl-split" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 1fr)", gap: "clamp(32px, 5vw, 72px)", alignItems: "center" }}>
        <FadeIn>
          <RetreatMap />
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(28px,4vw,40px)",
              color: "var(--color-text-headline)",
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: 20,
              textWrap: "balance",
            }}
          >
            you book the flight.{" "}
            <em style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 500, color: "var(--color-accent)" }}>
              we handle the rest.
            </em>
          </h2>
          <p style={{ ...body, marginBottom: 24 }}>
            from the moment we meet you at the airport to the last goodbye, it&apos;s already taken care of.
            no splitting checks, no booking excursions, no figuring out the next ride.
          </p>
          <ul
            className="incl-grid"
            style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: 28, borderTop: "1px solid var(--color-border)" }}
          >
            {items.map(({ icon: Glyph, label }) => (
              <li key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 0", borderBottom: "1px solid var(--color-border)", fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.4, color: "var(--color-text-headline)" }}>
                <Glyph aria-hidden="true" size={22} weight="light" color="var(--color-accent)" style={{ flex: "none" }} />
                {label}
              </li>
            ))}
          </ul>
          <p style={body}>
            the only things left to you are <strong>your flight</strong> and a few small extras like souvenirs and tips.
          </p>
        </FadeIn>
      </div>
      <style>{`@media(max-width:860px){.incl-split{grid-template-columns:minmax(0,1fr)!important}}@media(max-width:400px){.incl-grid{grid-template-columns:minmax(0,1fr)!important}}`}</style>
    </section>
  );
}
