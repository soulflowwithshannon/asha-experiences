"use client";

// /retreats testimonials: every past guest we show on the retreat pages, in
// one place. The three one-woman clips first, then the written quotes (the
// same ones the retreat pages use), then the group film from Guatemala.
import FadeIn from "@/components/FadeIn";
import Testimonials, { retreatQuotes } from "@/components/Testimonials";
import TestimonialClips from "@/components/TestimonialClips";
import { TestimonialVideo } from "@/components/InTheirWords";

export default function RetreatsTestimonials() {
  return (
    <section id="testimonials" style={{ padding: "72px 24px 80px", scrollMarginTop: 72 }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--color-accent)", textAlign: "center", marginBottom: 14 }}>
          testimonials
        </p>
        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(30px,4.5vw,44px)", color: "var(--color-text-headline)", fontWeight: 700, lineHeight: 1.1, textAlign: "center", marginBottom: 8 }}>
          women who came back different
        </h2>
      </FadeIn>

      <TestimonialClips ids={["rebecca", "kimberley", "christina"]} tone="light" style={{ marginTop: 40 }} />

      <div style={{ marginTop: 56 }}>
        <Testimonials items={retreatQuotes} margin="0 auto" />
      </div>

      <FadeIn>
        <div style={{ marginTop: 56 }}>
          <TestimonialVideo />
        </div>
      </FadeIn>
    </section>
  );
}
