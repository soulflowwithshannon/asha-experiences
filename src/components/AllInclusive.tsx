"use client";

import { Bed, ForkKnife, Van, Compass, Sparkle, UsersThree } from "@phosphor-icons/react";
import FadeIn from "@/components/FadeIn";

/**
 * "you book the flight. we handle the rest." The all-inclusive promise in one
 * band. Every item here is on the included list of every retreat page; flights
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

export default function AllInclusive({
  background = "var(--color-bg-page)",
}: {
  background?: string;
}) {
  return (
    <section style={{ background, borderTop: "0.5px solid var(--color-border)", padding: "80px 32px 32px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <p className="eyebrow-accent" style={{ marginBottom: 16 }}>all-inclusive</p>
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
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 16,
              lineHeight: 1.55,
              color: "var(--color-text-body)",
              maxWidth: 640,
              margin: "0 auto 28px",
            }}
          >
            from the moment we meet you at the airport to the last goodbye, it&apos;s already taken care of:
            where you sleep, every meal, getting from place to place, and every activity on the itinerary.
            no splitting checks, no booking excursions, no figuring out the next ride. the only things left
            to you are <strong>your flight</strong> and a few small extras like souvenirs and tips.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <ul
            className="incl-grid"
            style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20 }}
          >
            {items.map(({ icon: Glyph, label }) => (
              <li key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    border: "1px solid var(--color-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Glyph aria-hidden="true" size={24} weight="light" color="var(--color-accent)" />
                </span>
                <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.4, color: "var(--color-text-body)" }}>
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
      <style>{`@media(max-width:860px){.incl-grid{grid-template-columns:repeat(3,1fr)!important;row-gap:32px!important}}@media(max-width:480px){.incl-grid{grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </section>
  );
}
