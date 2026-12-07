"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import QuizWidget from "@/components/QuizWidget";

export default function FindYourRetreatPage() {
  return (
    <main style={{ background: "var(--color-bg-page)", paddingTop: 72 }}>
      {/* Masthead */}
      <section style={{ padding: "64px 24px 40px" }}>
        <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
          <FadeIn delay={0.05}>
            <p className="eyebrow-accent" style={{ marginBottom: 16, fontSize: 14, fontWeight: 600 }}>a two-minute check-in</p>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                /* one line at every width: sized to the 24px side paddings */
                fontSize: "min(44px, calc((100vw - 48px) / 13.9))",
                whiteSpace: "nowrap",
                lineHeight: 1.05,
                color: "var(--color-text-headline)",
                marginBottom: 0,
              }}
            >
              what do you need right now?
            </h1>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="quiz-strip" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 36 }}>
              {[
                { src: "/images/kenya-yoga-zebras.JPG", alt: "Yoga on the plains in Kenya", pos: "center" },
                { src: "/images/group arm raise.jpg", alt: "Women with hands raised on retreat", pos: "center 36%" },
                { src: "/images/Vejer de la Frontera.jpeg", alt: "The white town of Vejer de la Frontera in Spain", pos: "center" },
              ].map((shot) => (
                <div key={shot.src} style={{ position: "relative", aspectRatio: "1/1", borderRadius: 2, overflow: "hidden", background: "var(--color-bg-card)" }}>
                  <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 640px) 33vw, 200px" style={{ objectFit: "cover", objectPosition: shot.pos }} />
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Quiz */}
      <section style={{ padding: "0 24px 48px" }}>
        <QuizWidget />
      </section>
    </main>
  );
}
