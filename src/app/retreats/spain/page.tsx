"use client";
// Casa Amor, Spain, June 15–20, 2027. Live Dec 2026.
// Search this file for "TBD" to find every hold still to fill in.
// PhotoHold = image slot to replace with <Image>. TextHold = copy to write.

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState, ReactNode } from "react";
import FadeIn from "@/components/FadeIn";
import TravelDays from "@/components/TravelDays";
import { retreatQuotes } from "@/components/Testimonials";
import { ClipPlayer } from "@/components/VideoPair";
import TestimonialClips from "@/components/TestimonialClips";
import FaqJsonLd from "@/components/FaqJsonLd";
import GuestQuote from "@/components/GuestQuote";
import Link from "next/link";
import { CALENDAR_URL } from "@/components/MeetUs";
import { SplitHeadline, StaggerBlock, StaggerChild } from "@/components/AnimatedText";

/* ---------- draft placeholders ---------- */

function PhotoHold({ label, aspectRatio = "4/3", dark = false, style }: { label: string; aspectRatio?: string; dark?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio,
        borderRadius: 8,
        border: `1.5px dashed ${dark ? "rgba(241,240,229,0.45)" : "var(--color-accent)"}`,
        background: dark ? "rgba(255,255,255,0.04)" : "var(--color-bg-surface)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 16,
        ...style,
      }}
    >
      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? "#E8D5BC" : "var(--color-accent)", fontWeight: 700 }}>
        photo TBD<br />
        <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: 13 }}>{label}</span>
      </p>
    </div>
  );
}

function TextHold({ children = "text TBD", dark = false }: { children?: ReactNode; dark?: boolean }) {
  return (
    <span
      style={{
        background: dark ? "rgba(232,184,138,0.18)" : "#F3E3C8",
        outline: `1px dashed ${dark ? "#E8B88A" : "var(--color-accent)"}`,
        borderRadius: 3,
        padding: "0 6px",
        fontStyle: "italic",
      }}
    >
      [{children}]
    </span>
  );
}

/* ---------- hero ---------- */

/* Casa Amor palette: neon pink + mint on a warm night, blended with ASHA cream.
   Scoped to this page only; the site-wide tokens are untouched. */
const AMOR = {
  pink: "#FF4FAE",
  pinkSoft: "#FBD3E8",
  // deeper pink for buttons and small text, so they stay readable; the neon pink stays for glow, hearts and script headings
  pinkDeep: "#D11C7A",
  mint: "#BDEBDA",
  mintSoft: "#E6F6EF",
  mintDeep: "#2C7360",
  night: "#24172A",
};
const neonGlow = `0 0 4px #fff, 0 0 10px ${AMOR.pink}, 0 0 22px ${AMOR.pink}, 0 0 44px ${AMOR.pink}`;

function NeonHeart({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ filter: `drop-shadow(0 0 6px ${AMOR.pink}) drop-shadow(0 0 14px ${AMOR.pink})` }}>
      <path d="M32 54 C 12 40, 6 28, 10 19 C 14 10, 26 9, 32 19 C 38 9, 50 10, 54 19 C 58 28, 52 40, 32 54 Z" stroke="#FFE6F3" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function SpainHero() {
  return (
    <section style={{ position: "relative", minHeight: "82vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "112px 0 64px", background: AMOR.night }}>
      {/* Vejer de la Frontera, looking out over the countryside to the coast (ASHA's own photo). */}
      <Image src="/images/Vejer de la Frontera.jpeg" alt="the white town of Vejer de la Frontera looking out over green countryside to the sea" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 47%" }} />
      {/* night overlay so the neon title still glows over the bright white town */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 20% 25%, rgba(189,235,218,0.22), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(255,79,174,0.30), transparent 55%), linear-gradient(to bottom, rgba(36,23,42,0.55), rgba(36,23,42,0.48) 50%, rgba(36,23,42,0.6))` }} />

      {/* floating hearts */}
      {[
        { left: "12%", top: "30%", size: 28, delay: "0s" },
        { left: "84%", top: "22%", size: 36, delay: "1.2s" },
        { left: "76%", top: "70%", size: 22, delay: "2.1s" },
        { left: "18%", top: "74%", size: 30, delay: "0.6s" },
      ].map((h, i) => (
        <div key={i} className="amor-float" style={{ position: "absolute", left: h.left, top: h.top, opacity: 0.55, animationDelay: h.delay }}>
          <NeonHeart size={h.size} />
        </div>
      ))}

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px" }}>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.22em", textTransform: "uppercase", color: AMOR.mint, fontWeight: 500, marginBottom: 18 }}>
          June 15 – 20, 2027 · all-inclusive
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}><NeonHeart size={56} className="amor-flicker" /></div>
        <h1 className="amor-flicker" style={{ fontFamily: "var(--font-script)", fontSize: "clamp(72px,14vw,150px)", color: "#FFF4FA", fontWeight: 400, lineHeight: 1, margin: "0 0 8px", textShadow: neonGlow }}>
          Casa Amor
        </h1>
        <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(26px,3.6vw,38px)", color: "#F1F0E5", fontWeight: 600, fontStyle: "italic", marginBottom: 28 }}>
          Andalusia, Spain
        </p>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "clamp(15px,2vw,20px)", fontWeight: 500, color: "#F6E3EC", maxWidth: 640, margin: "40px auto 0", lineHeight: 1.7 }}>
          <span className="amor-tagline" style={{ display: "block", fontSize: "clamp(21px,2.8vw,28px)", fontWeight: 400, letterSpacing: "0.08em", color: "#FFF4FA", lineHeight: 1.3 }}>5 nights in Spain. <br className="amor-phone-br" />why not?</span>
        </p>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, letterSpacing: "0.04em", color: "#F6E3EC", marginTop: 24, fontWeight: 600, textShadow: "0 1px 10px rgba(36,23,42,0.7)" }}>
          from $2,000 · all-inclusive · only 10 spots
        </p>
        <div className="amor-hero-btns" style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", marginTop: 28 }}>
          {/* same deposit checkout as the room cards */}
          <a href={DEPOSIT_URL} target="_blank" rel="noopener noreferrer" className="amor-btn" style={{ display: "inline-block", marginTop: 0, padding: "14px 30px", borderRadius: 999, background: AMOR.pinkDeep, border: "1.5px solid #D11C7A", color: "#fff", fontFamily: "var(--font-dm-sans)", fontSize: 14, fontWeight: 700, letterSpacing: "0.04em", textDecoration: "none", boxShadow: `0 0 24px rgba(255,79,174,0.55)` }}>
            hold my spot — {DEPOSIT}
          </a>
          <a href="#rooms" className="amor-btn" style={{ display: "inline-block", marginTop: 0, padding: "14px 30px", borderRadius: 999, background: "rgba(36,23,42,0.35)", border: "1.5px solid #FFE6F3", color: "#fff", fontFamily: "var(--font-dm-sans)", fontSize: 14, fontWeight: 700, letterSpacing: "0.04em", textDecoration: "none" }}>
            choose your room →
          </a>
        </div>
        <style>{`@media (max-width: 560px) { .amor-hero-btns { flex-direction: column !important; align-items: stretch !important; max-width: 300px; margin-left: auto; margin-right: auto; } .amor-hero-btns a { text-align: center; } }`}</style>
      </div>
    </section>
  );
}

/* a drifting "summer camera roll" under the marquee: mood photos, kept small */
const rollPhotos: { src: string; alt: string }[] = [
  { src: "/images/spain-pool-floats-pink.jpg", alt: "women lounging on pink floats in a turquoise pool" },
  { src: "/images/spain-spritz-cheers.jpg", alt: "hands raising orange spritzes over a table of fruit" },
  { src: "/images/spain-tropical-fruit.jpg", alt: "halved papaya, dragon fruit and passion fruit" },
  { src: "/images/spain-beach-cartwheels.jpg", alt: "friends doing cartwheels on the sand at sunset" },
  { src: "/images/spain-sea-floats-sunset.jpg", alt: "women carrying bright floats into the sea at sunset" },
  { src: "/images/spain-cocktail-umbrellas.jpg", alt: "cocktails with paper umbrellas held up over a pool" },
  { src: "/images/spain-fruit-market.jpg", alt: "a market stall piled with dragon fruit, papaya and oranges" },
  { src: "/images/spain-swimming-in-waves.jpg", alt: "friends swimming out through the waves on a sunny day" },
  { src: "/images/spain-acai-bowls-cheers.jpg", alt: "friends in bikinis toasting with fruit bowls" },
  { src: "/images/spain-beach-bags-crochet.jpg", alt: "crochet beach bags, shells and sandals hanging by the door" },
  { src: "/images/spain-sea-floats-group.jpg", alt: "friends floating on colourful rings in calm water" },
  { src: "/images/spain-beach-picnic-friends.jpg", alt: "a group of women picnicking on white sand by turquoise water" },
];

function CameraRoll() {
  const strip = (dup: boolean) =>
    rollPhotos.map((p, i) => (
      <div key={(dup ? "b" : "a") + p.src} className="amor-roll-tile" style={{ flexShrink: 0, background: "#fff", padding: 6, borderRadius: 4, boxShadow: "0 6px 18px rgba(36,23,42,0.12)", transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>
        <div style={{ position: "relative", width: "var(--roll-size)", height: "var(--roll-size)", overflow: "hidden", borderRadius: 2 }}>
          <Image src={p.src} alt={dup ? "" : p.alt} fill sizes="200px" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ));
  return (
    <div className="amor-roll-wrap" style={{ background: "var(--color-bg-page)", overflow: "hidden", padding: "8px 0 48px" }}>
      <div className="amor-roll" style={{ display: "flex", gap: 20, width: "max-content" }}>
        {strip(false)}
        <div aria-hidden="true" style={{ display: "contents" }}>{strip(true)}</div>
      </div>
      <style>{`
        .amor-roll-wrap { --roll-size: 180px; }
        @keyframes amor-roll { from { transform: translateX(0); } to { transform: translateX(calc(-50% - 10px)); } }
        .amor-roll { animation: amor-roll 70s linear infinite; }
        .amor-roll-wrap:hover .amor-roll { animation-play-state: paused; }
        @media (max-width: 640px) { .amor-roll-wrap { --roll-size: 132px; } .amor-roll { gap: 14px !important; } }
        @media (prefers-reduced-motion: reduce) { .amor-roll { animation: none; } .amor-roll-wrap { overflow-x: auto; } }
      `}</style>
    </div>
  );
}

function Marquee() {
  const items = ["summer house life", "saltwater pool", "flamenco in Vejer", "candlelit garden dinners", "beach picnics", "sunset horseback rides", "sound baths", "women who feel like old friends"];
  const row = items.map((t) => (
    <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 22, paddingRight: 22 }}>
      <span>{t}</span><span style={{ color: AMOR.night }}>♥</span>
    </span>
  ));
  return (
    <div style={{ background: AMOR.pink, color: "#fff", overflow: "hidden", whiteSpace: "nowrap", padding: "14px 0", fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 600, fontSize: "clamp(18px,2.2vw,24px)" }} aria-label={items.join(", ")}>
      <div className="amor-marquee" style={{ display: "inline-flex" }} aria-hidden="true">
        {row}{row}
      </div>
    </div>
  );
}

function HeartDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "0 0 40px" }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${AMOR.pink})` }} />
      <span className="amor-pulse" style={{ color: AMOR.pink, fontSize: 18, textShadow: `0 0 10px ${AMOR.pink}` }}>♥</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${AMOR.pink})` }} />
    </div>
  );
}

/* ---------- a day at Casa Amor ----------
   Replaces the old "how do we support that" pillars. One composite day,
   morning to night; the background moves from mint morning to pink sunset
   to neon night as you scroll. Not every stop happens every day (flamenco,
   the horseback ride are one-offs), hence "a day (or five)". */

const dayStops: { when: string; title: string; body: ReactNode; why: string; photo: string; img?: string; imgPos?: string; light?: boolean }[] = [
  {
    when: "sunrise",
    title: "wake up slow",
    body: <>yoga and somatic work in the shala, then journaling by the saltwater pool while the house is still quiet.</>,
    why: "you come back into your body before the world asks anything of you.",
    photo: "a yoga mat and blocks laid out in a sunny room, incense and singing bowls on a wooden console",
    img: "/images/spain morning yoga.jpg",
    imgPos: "center 22%",
  },
  {
    when: "late morning",
    title: "nowhere to be",
    body: <>a long breakfast in the garden, a swim, a nap if you want one. nobody needs you for anything.</>,
    why: "rest stops being something you earn.",
    photo: "a group of women splashing and laughing in a turquoise pool under pink bougainvillea",
    img: "/images/spain pool party.jpeg",
  },
  {
    when: "afternoon",
    title: "beach days",
    body: <>picnics on the sand with blankets, baskets and <em>a playlist we build together</em>.</>,
    why: "you remember what it feels like to play.",
    photo: "two women on the sand with pink-and-white striped floats under big golden clouds",
    img: "/images/spain-pink-floats-clouds.jpg",
    imgPos: "center 55%",
  },
  {
    when: "golden hour",
    title: "feel it all",
    body: <>a sunset horseback ride along the beach. another night, a flamenco class and a live show in Vejer.</>,
    why: "joy and fire get to live in your body again.",
    photo: "a flamenco dancer mid-spin in a golden ruffled dress",
    img: "/images/spain-flamenco-dancer.jpg",
    imgPos: "center 74%",
  },
  {
    when: "evening",
    title: "the long table",
    body: <>dinner by candlelight in the garden, with women who already feel like old friends.</>,
    why: "you're met, without having to explain yourself.",
    photo: "a long dinner table glowing under string lights in a garden at dusk",
    img: "/images/spain-garden-long-table-dusk.jpg",
    imgPos: "center 60%",
    light: true,
  },
  {
    when: "night",
    title: "let it go",
    body: <>sound baths under the stars, to release what you came here to put down.</>,
    why: "you leave lighter than you arrived.",
    photo: "singing bowls, mats and blankets laid out on the sand at sunset",
    img: "/images/spain sound bath.jpeg",
    imgPos: "center 72%",
    light: true,
  },
];

function DayTimeline() {
  return (
    <section id="day" style={{ position: "relative", padding: "72px 24px 52px", background: `linear-gradient(to bottom, ${AMOR.mintSoft} 0%, #FFF8F2 20%, ${AMOR.pinkSoft} 42%, #F39BC9 58%, #7A3468 76%, ${AMOR.night} 92%)` }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,60px)", color: AMOR.pink, textAlign: "center", lineHeight: 1, marginBottom: 4 }}>a day (or five)</p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,42px)", color: "var(--color-text-headline)", textAlign: "center", marginBottom: 16 }}>
            at Casa Amor
          </h2>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", textAlign: "center", maxWidth: 520, margin: "0 auto 52px", lineHeight: 1.6 }}>
            out of office. into our summer era.
          </p>
        </FadeIn>

        <div className="amor-timeline" style={{ position: "relative" }}>
          {/* the glowing line */}
          <div className="amor-line" aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 2, transform: "translateX(-50%)", background: `linear-gradient(to bottom, ${AMOR.mint}, ${AMOR.pink} 50%, #FFD6EC)`, boxShadow: `0 0 12px ${AMOR.pink}` }} />

          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 64 }}>
            {dayStops.map((s, i) => {
              const textMain = s.light ? "#FFF4FA" : "var(--color-text-headline)";
              const textBody = s.light ? "#F6DDEA" : "var(--color-text-body)";
              const left = i % 2 === 0;
              return (
                <li key={s.when} className={`amor-stop ${left ? "amor-stop-left" : "amor-stop-right"}`} style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
                  {/* heart marker on the line */}
                  <div className="amor-marker" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 2 }}>
                    <span className="amor-pulse" style={{ color: s.light ? "#FFE6F3" : AMOR.pink, fontSize: 22, textShadow: `0 0 10px ${AMOR.pink}, 0 0 20px ${AMOR.pink}` }}>♥</span>
                  </div>

                  <FadeIn delay={0.05} className="amor-stop-text" style={{ order: left ? 0 : 1, textAlign: left ? "right" : "left" }}>
                    <div>
                      <p style={{ fontFamily: "var(--font-script)", fontSize: 34, color: s.light ? AMOR.mint : AMOR.pink, lineHeight: 1, marginBottom: 6, textShadow: s.light ? `0 0 12px ${AMOR.mint}` : "none" }}>{s.when}</p>
                      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px,3vw,32px)", color: textMain, marginBottom: 12 }}>{s.title}</h3>
                      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: textBody, lineHeight: 1.55, marginBottom: 12, textWrap: "balance" }}>{s.body}</p>
                      <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 600, fontSize: 19, color: s.light ? "#FFD6EC" : AMOR.mintDeep, lineHeight: 1.4, textWrap: "balance" }}>{s.why}</p>
                    </div>
                  </FadeIn>

                  <div style={{ order: left ? 1 : 0, transform: `rotate(${left ? 2 : -2}deg)` }} className="amor-stop-photo">
                    <div style={{ background: "#fff", padding: 10, paddingBottom: 34, borderRadius: 6, boxShadow: "0 10px 30px rgba(36,23,42,0.18)" }}>
                      {s.img ? (
                        <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: 2, overflow: "hidden" }}>
                          <Image src={s.img} alt={s.photo} fill sizes="(max-width: 760px) 90vw, 460px" style={{ objectFit: "cover", objectPosition: s.imgPos ?? "center" }} />
                        </div>
                      ) : (
                        <PhotoHold label={s.photo} aspectRatio="4/3" style={{ borderRadius: 2 }} />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* sisterhood close, on the night sky */}
        <FadeIn delay={0.1}>
          <div className="amor-sister" style={{ position: "relative", marginTop: 72, textAlign: "center", borderRadius: 24, overflow: "hidden", padding: "64px 24px 60px", boxShadow: `0 0 0 1px rgba(255,214,236,0.18), 0 0 40px rgba(255,79,174,0.25)` }}>
            <Image src="/images/spain-candlelit-picnic-flower-crowns.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 1000px" style={{ objectFit: "cover", objectPosition: "center 45%" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 35%, rgba(36,23,42,0.55), rgba(36,23,42,0.85) 75%)` }} />
            <div style={{ position: "relative" }}>
            <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(44px,7vw,72px)", color: "#FFF4FA", lineHeight: 1.1, textShadow: neonGlow, marginBottom: 32 }}>and through it all, sisterhood</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 auto", display: "inline-block", textAlign: "left", fontFamily: "var(--font-dm-sans)", fontSize: "clamp(14.5px,1.6vw,16px)", color: "#F6DDEA", lineHeight: 1.3 }}>
              {([["👯‍♀️", "women beside you."], ["🕯️", "truth in the room."], ["😂", "laughter that opens the body."], ["🫶", "the relief of not having to explain yourself."], ["💗", "the relief of being met."]] as const).map(([e, t], i) => (
                <li key={t} style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: i ? 8 : 0 }}>
                  <span aria-hidden="true" style={{ width: 22, flexShrink: 0, textAlign: "center" }}>{e}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </FadeIn>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .amor-line { left: 14px !important; }
          .amor-stop { grid-template-columns: 1fr !important; gap: 20px !important; padding-left: 44px; }
          .amor-marker { left: 14px !important; top: 18px !important; }
          .amor-stop-text { order: 0 !important; text-align: left !important; }
          .amor-stop-photo { order: 1 !important; transform: rotate(-1.5deg) !important; }
        }
      `}</style>
    </section>
  );
}

function AmorStyles() {
  return (
    <style>{`
      @keyframes amor-flicker {
        0%, 19%, 21%, 23%, 54%, 56%, 100% { opacity: 1; }
        20%, 22%, 55% { opacity: 0.45; }
      }
      .amor-flicker { animation: amor-flicker 6s infinite; }
      @keyframes amor-float {
        0%, 100% { transform: translateY(0) rotate(-6deg); }
        50% { transform: translateY(-16px) rotate(6deg); }
      }
      .amor-float { animation: amor-float 7s ease-in-out infinite; }
      @keyframes amor-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .amor-marquee { animation: amor-marquee 38s linear infinite; }
      .amor-phone-br { display: none; }
      @media (max-width: 560px) { .amor-phone-br { display: inline; } .amor-tagline { font-size: 26px !important; letter-spacing: 0.06em !important; } }
      @keyframes amor-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.25); } }
      .amor-pulse { display: inline-block; animation: amor-pulse 2.4s ease-in-out infinite; }
      .amor-btn { transition: transform 0.25s ease, box-shadow 0.25s ease; }
      .amor-btn:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 0 36px rgba(255,79,174,0.8) !important; }
      .amor-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
      .amor-card:hover { transform: rotate(0deg) translateY(-6px) !important; box-shadow: 0 12px 28px rgba(255,79,174,0.22); }
      @media (prefers-reduced-motion: reduce) {
        .amor-flicker, .amor-float, .amor-marquee, .amor-pulse { animation: none; }
      }
    `}</style>
  );
}

/* ---------- FAQ ---------- */

function FAQItem({ question, answer }: { question: string; answer: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "0.5px solid var(--color-border)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-headline)", fontWeight: 500 }}>{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          style={{ color: AMOR.pink, flexShrink: 0, marginLeft: 24, fontFamily: "var(--font-cormorant)", fontSize: 22, lineHeight: 1, display: "inline-block" }}
        >
          ↓
        </motion.span>
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} style={{ overflow: "hidden" }}>
        <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, paddingBottom: 24 }}>{answer}</div>
      </motion.div>
    </div>
  );
}

// Same shape as Kenya (Nov 2026): short lists and bold leads instead of long
// paragraphs. Order: emotional readiness → group fit → logistics → money.
// Left off on purpose (owner's call): visa, "can I come with someone",
// "I'm in the middle of something hard".
const faqList: React.CSSProperties = { listStyle: "disc", paddingLeft: 20, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 6 };
const faqLead: React.CSSProperties = { marginBottom: 8 };
const faqPara: React.CSSProperties = { marginBottom: 14 };
const pinkEm: React.CSSProperties = { color: AMOR.pinkDeep, fontStyle: "italic" };

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "I've never done a retreat, and opening up is new to me. will I fit in?",
    answer: (
      <div>
        <p style={faqPara}>most women who come haven&apos;t done one either. <strong>nothing here is mandatory:</strong> some women go deep on day one, others float in the pool and watch for a day or two first, <em style={pinkEm}>and both are welcome.</em></p>
        <p style={faqLead}><strong>you don&apos;t need to be especially fit, either.</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>most of the week happens by the pool, on the beach, in circle and around the long table</li>
          <li>the movement is gentle yoga and dancing, as much or as little as you like</li>
          <li>June in Andalusia is warm, so afternoons slow right down. siesta is part of the schedule.</li>
        </ul>
        <GuestQuote text="Each woman was able to dial up or dial down her healing experience depending on what she needed." name="Nicole" accent={AMOR.pinkDeep} />
      </div>
    ),
  },
  {
    question: "I never take time for myself. how do I even justify this?",
    answer: (
      <div>
        <p style={faqPara}><strong>we hear this from almost every woman who books.</strong> the ones who feel they can&apos;t take five days for themselves are usually the ones who need it most.</p>
        <p><em style={pinkEm}>this isn&apos;t selfish. it&apos;s what lets you keep showing up for everyone else without running on empty.</em></p>
      </div>
    ),
  },
  {
    question: "what's the vibe of the group?",
    answer: (
      <div>
        <p style={faqPara}>intimate and real. <strong>10 women or fewer</strong>, on purpose, so everyone is seen and nobody gets lost in the crowd.</p>
        <p style={faqLead}><strong>who you&apos;ll meet:</strong></p>
        <ul style={faqList}>
          <li>moms and working women, late 20s to 50s</li>
          <li>some in the middle of a big transition, some just tired of not feeling like themselves</li>
          <li>most come solo</li>
        </ul>
        <p style={faqLead}><strong>this week is a together week.</strong></p>
        <p style={faqPara}>some retreats give you a morning session and a dinner, and the rest is on you. Casa Amor isn&apos;t that. from airport pickup to the last goodbye, we&apos;re doing it as a group: the beach days, the village nights, the dinners, the dancing. it&apos;s all planned, and it&apos;s all included.</p>
        <p style={faqPara}><strong>you&apos;ll still get time to yourself.</strong> every afternoon there&apos;s a few hours of free time: nap, read, float in the pool, or call home.</p>
        <p style={faqPara}><em>what we ask: stay with the group for the week, and save the solo day trips for before or after.</em> the magic of this week only happens when all ten of us are in it.</p>
        <p><em style={pinkEm}>by day two, you&apos;d never guess you were strangers.</em></p>
      </div>
    ),
  },
  {
    question: "is it safe for a woman traveling on her own?",
    answer: (
      <div>
        <p style={faqPara}><strong>Spain is one of the easiest places in Europe to travel solo</strong>, and Vejer is a small, walkable white town where people still say hello in the street.</p>
        <p style={faqPara}><em style={pinkEm}>from the moment we pick you up at the airport, you&apos;re with us the whole week.</em> beach days, the horseback ride and nights out in town are all together.</p>
        <p style={faqLead}><strong>if anything goes wrong:</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>112 is the emergency number anywhere in Spain, and operators speak English</li>
          <li>we recommend travel insurance that covers medical care abroad</li>
        </ul>
        <GuestQuote text="I felt nervous arriving to a new country but quickly was comforted by the intimate and beautiful environment… alongside the most amazing retreat leaders." name="Nicole" accent={AMOR.pinkDeep} />
      </div>
    ),
  },
  {
    question: "which airport do I fly into?",
    answer: (
      <div>
        <p style={faqPara}>fly into <strong>Málaga Airport (AGP)</strong>. that&apos;s where we pick everyone up.</p>
        <ul style={faqList}>
          <li><strong>Tuesday, June 15:</strong>{" "}arrival day. we pick you up at Málaga Airport and drive to Casa Amor together</li>
          <li><strong>Sunday, June 20:</strong>{" "}group transfer back to Málaga Airport for your flight home</li>
          <li><strong>your Málaga airport transfers are included</strong></li>
        </ul>
        <p style={faqPara}>the airport&apos;s confirmed, so you&apos;re good to book your flight.</p>
        <p style={faqPara}><strong>found a better flight into Jerez or Seville?</strong> go for it. you&apos;d arrange your own ride to and from the house, and we&apos;ll put you in touch with anyone else landing there so you can share it.</p>
        <p style={{ marginBottom: 0 }}><strong>flight late on the 15th?</strong> don&apos;t stress. just tell us, and <em>your ride from Málaga is covered</em>, whatever time you land that day.</p>
      </div>
    ),
  },
  {
    question: "how do payments and cancellations work?",
    answer: (
      <div>
        <p style={faqLead}><strong>two ways to pay:</strong></p>
        <ul style={faqList}>
          <li>pay in full, or</li>
          <li>hold your spot with a <strong>$500 deposit</strong>, then pay the rest by the balance date</li>
        </ul>
        <p style={faqPara}>the balance is due <strong>30 days before the retreat (May 16, 2027)</strong>. rooms are <strong>$3,200</strong> for the main character suite, <strong>$2,700</strong> for the bestie suite and <strong>$2,000</strong> for the hideaway, per person.</p>
        <p style={faqPara}><strong>all payments are non-refundable</strong>, including the deposit.</p>
        <p style={faqLead}><strong>if your plans change</strong>, you can transfer your spot:</p>
        <ul style={faqList}>
          <li>to another woman, or</li>
          <li>to a future ASHA retreat within 12 months</li>
        </ul>
        <p style={faqPara}>up to <strong>4 months before the retreat starts</strong>. just email us.</p>
        <p><em style={pinkEm}>we strongly recommend travel insurance to protect your trip.</em></p>
      </div>
    ),
  },
  {
    question: "is it really all-inclusive?",
    answer: (
      <div>
        <p style={faqPara}><strong>yes. from airport pickup to the last goodbye, you won&apos;t need your wallet.</strong> the villa, all meals, all transport including airport transfers, the beach picnics, the flamenco class and show, the horseback ride, the pool club, and every yoga, somatic and sound session are covered.</p>
        <p style={faqLead}><strong>not included:</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>your flights to and from Spain</li>
          <li>personal spending and souvenirs</li>
          <li>travel insurance <em>(recommended but not required)</em></li>
        </ul>
      </div>
    ),
  },
];

/* ---------- still deciding (Casa Amor version of StillDeciding) ---------- */

function AmorStillDeciding() {
  const link: React.CSSProperties = { color: AMOR.pinkDeep, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" };
  const row: React.CSSProperties = { fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, padding: "12px 0", borderTop: `1px dashed ${AMOR.pinkSoft}` };
  return (
    <FadeIn>
      <div style={{ maxWidth: 520, margin: "32px auto 0", textAlign: "center", background: "#fff", borderRadius: 24, padding: "32px 28px 20px", boxShadow: `0 0 0 1.5px ${AMOR.pinkSoft}, 0 14px 34px rgba(255,79,174,0.12)` }}>
        <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(38px,5vw,50px)", color: AMOR.pink, lineHeight: 1, marginBottom: 8 }}>still deciding?</p>
        <p style={{ ...row, marginTop: 10 }}><strong>look back</strong> through <a href="#day" style={link}>a day (or five)</a> and <a href="#their-words" style={link}>what the women said</a></p>
        <p style={row}><strong>book a call, ask us anything, or hear it from someone who&apos;s been</strong><br /><a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" style={link}>book a call →</a> <span aria-hidden="true">·</span> <Link href="/contact?retreat=Casa%20Amor#send" style={link}>email us →</Link></p>
      </div>
    </FadeIn>
  );
}

/* ---------- this one's for you if… ---------- */

const forYou: ReactNode[] = [
  <>you&apos;ve been <strong>the strong one</strong> for way too long</>,
  <>you&apos;re healing from <strong>a heartbreak, a big change,</strong> or a year that asked too much</>,
  <>you love to travel but wish you had <strong>the girlfriends to go with</strong></>,
  <>you want the deep talks <em>and</em> the dance floor</>,
  <>you love <strong>a full house</strong>: borrowed sunscreen, a queue for the mirror, and 2am talks in the kitchen</>,
  <>or nothing&apos;s wrong at all. life&apos;s good, it just needs <strong>more adventure</strong>.</>,
];

function ForYouIf() {
  return (
    <section style={{ background: "var(--color-bg-page)", padding: "24px 24px 0" }}>
      <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,58px)", color: AMOR.pink, lineHeight: 1, marginBottom: 28 }}>this one&apos;s for you if…</p>
        </FadeIn>
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: 12, textAlign: "left" }}>
          {forYou.map((line, i) => (
            <li key={i} className="amor-card amor-foryou" style={{ display: "flex", gap: 14, alignItems: "center", background: i % 2 ? AMOR.pinkSoft : AMOR.mintSoft, borderRadius: 999, padding: "14px 24px", fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.5, color: "var(--color-text-body)" }}>
              <span aria-hidden="true" style={{ color: AMOR.pink, fontSize: 16, flexShrink: 0 }}>♥</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-headline)", lineHeight: 1.6 }}>
            <strong>just bring yourself.</strong> <em style={{ fontFamily: "var(--font-cormorant)", fontSize: 21 }}>we&apos;ll save you a spot by the pool.</em>
          </p>
        </FadeIn>
        <div style={{ maxWidth: 420, margin: "44px auto 0" }}><HeartDivider /></div>
      </div>
      <style>{`@media (max-width: 560px) { .amor-foryou { border-radius: 18px !important; } }`}</style>
    </section>
  );
}

/* ---------- page ---------- */

/* ---------- back half: consolidated ----------
   proof → price → meet us (+ call) → questions → closing CTA,
   plus a sticky booking bar on phones. */


function pillStyle(kind: "pink" | "outline" | "outlineLight"): React.CSSProperties {
  const base: React.CSSProperties = { display: "inline-block", padding: "13px 28px", borderRadius: 999, fontFamily: "var(--font-dm-sans)", fontSize: 14, fontWeight: 700, letterSpacing: "0.03em", textDecoration: "none", textAlign: "center" };
  if (kind === "pink") return { ...base, background: AMOR.pinkDeep, color: "#fff", boxShadow: "0 0 22px rgba(255,79,174,0.45)" };
  if (kind === "outlineLight") return { ...base, border: "1.5px solid #FFE6F3", color: "#FFF4FA" };
  return { ...base, border: `1.5px solid ${AMOR.pinkDeep}`, color: AMOR.pinkDeep, background: "#fff" };
}

function QuoteText({ text, emphasis }: { text: string; emphasis?: string }) {
  if (!emphasis || !text.includes(emphasis)) return <>{text}</>;
  const [a, b] = text.split(emphasis);
  return <>{a}<strong style={{ color: "var(--color-text-headline)" }}>{emphasis}</strong>{b}</>;
}

function ProofSection() {
  return (
    <section id="their-words" style={{ background: "var(--color-bg-page)", padding: "64px 0 56px" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,58px)", color: AMOR.pink, textAlign: "center", lineHeight: 1, marginBottom: 4 }}>in their words</p>
        <h2 className="amor-words-heading" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", marginBottom: 40, padding: "0 24px" }}>
          women who came back different
        </h2>
      </FadeIn>

      {/* faces first: three past guests, one at a time */}
      <div style={{ padding: "0 32px" }}>
        <TestimonialClips ids={["rebecca", "kimberley", "christina"]} tone="light" nameColor={AMOR.pinkDeep} />
      </div>

      {/* then their words, as a quieter row */}
      <div className="amor-quotes" style={{ display: "flex", justifyContent: retreatQuotes.length < 3 ? "center" : "flex-start", gap: 18, overflowX: "auto", scrollSnapType: "x mandatory", padding: "8px 24px 20px", maxWidth: 1100, margin: "48px auto 0", scrollbarWidth: "none" }}>
        {retreatQuotes.map((q, i) => (
          <figure key={q.name} style={{ flex: "0 0 min(320px, 82vw)", scrollSnapAlign: "center", margin: 0, background: i === 1 ? AMOR.pinkSoft : AMOR.mintSoft, borderRadius: 20, padding: "26px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <p aria-label="five stars" style={{ fontSize: 12, letterSpacing: "0.18em", color: "var(--color-accent)", lineHeight: 1, marginBottom: 14 }}><span aria-hidden="true">★★★★★</span></p>
              <blockquote style={{ margin: 0, fontFamily: "var(--font-dm-sans)", fontSize: 14.5, lineHeight: 1.6, color: "var(--color-text-body)" }}>
                &ldquo;<QuoteText text={q.text} emphasis={q.emphasis} />&rdquo;
              </blockquote>
            </div>
            <figcaption style={{ marginTop: 20 }}>
              <span style={{ display: "block", fontFamily: "var(--font-dm-sans)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: AMOR.pinkDeep, fontWeight: 700 }}>{q.name}</span>
              {q.retreat && <span style={{ display: "block", marginTop: 3, fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)" }}>{q.retreat}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* desktop: three cards fit, so centre them */}
      <style>{`@media (min-width: 1060px) { .amor-quotes { justify-content: center !important; } }`}</style>
      {/* phones: heading on one line (sized to the 24px side paddings), less air under it */}
      <style>{`@media (max-width: 640px) { .amor-words-heading { white-space: nowrap; font-size: min(28px, calc((100vw - 48px) / 15.4)) !important; margin-bottom: 20px !important; } }`}</style>

    </section>
  );
}

const steps = [
  { title: "reserve your spot", body: "pick your room, then pay in full or hold your spot with a $500 deposit." },
  { title: "you hear from us", body: "Ashley and Shannon reach out personally, ask about dietary needs and send your pre-travel guide." },
  { title: "we meet you there", body: "we pick you up at Málaga Airport on June 15 and take you back on June 20. everything in between is included, and we're with you all week." },
];

function BookingSteps() {
  return (
    <ol className="amor-steps" style={{ listStyle: "none", padding: 0, margin: "48px auto 0", maxWidth: 900, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {steps.map((st, i) => (
        <li key={st.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: "50%", background: AMOR.pinkDeep, color: "#fff", fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
          <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13.5, lineHeight: 1.6, color: "var(--color-text-body)" }}>
            <strong style={{ display: "block", color: "var(--color-text-headline)", fontSize: 14.5 }}>{st.title}</strong>
            {st.body}
          </span>
        </li>
      ))}
    </ol>
  );
}

const guides = [
  { name: "Ashley", photo: "/images/Ashley (new).JPG", role: "sound healer, reiki practitioner & dj", line: "she helps your body do what it's been holding off on: exhale.", clip: "Ashley women on the fence.MOV" },
  { name: "Shannon", photo: "/images/Shannon (new).JPG", role: "somatic guide & circle facilitator", line: "she holds space for women to come back to themselves, with softness, strength and soul.", clip: "Shannon to the women.MOV" },
];

function MeetSection() {
  return (
    <section id="meet" style={{ background: AMOR.mintSoft, padding: "64px 24px 52px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: AMOR.mintDeep, marginBottom: 10 }}>who&apos;s holding the space</p>
          <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,58px)", color: AMOR.pink, lineHeight: 1, marginBottom: 0 }}>hi, it&apos;s us</p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", lineHeight: 1.1, marginTop: -4, marginBottom: 40 }}>
            meet Shannon &amp; Ashley
          </h2>
        </FadeIn>

        <div className="amor-guides" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 44 }}>
          {guides.map((g, i) => (
            <FadeIn key={g.name} delay={i * 0.1}>
              <div style={{ display: "flex", alignItems: "center", gap: 22, textAlign: "left" }}>
                <div className="amor-guide-video" style={{ width: 190, flexShrink: 0, borderRadius: 14, boxShadow: `0 0 0 4px #fff, 0 0 0 6px ${AMOR.pink}` }}>
                  <ClipPlayer clip={{ file: g.clip }} isVertical labelTone="dark" />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-heading)", fontSize: 24, color: "var(--color-text-headline)" }}>{g.name}</p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: AMOR.mintDeep, fontWeight: 700, marginBottom: 8, lineHeight: 1.5 }}>{g.role}</p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.6, color: "var(--color-text-body)", marginBottom: 14 }}>{g.line}</p>
                  <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 600, fontSize: 18, lineHeight: 1.3, color: AMOR.pinkDeep }}>press play: her note to the woman on the fence</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <AmorStillDeciding />
      <style>{`@media (max-width: 860px) { .amor-guides { grid-template-columns: 1fr !important; gap: 36px !important; max-width: 480px; margin-left: auto; margin-right: auto; } } @media (max-width: 420px) { .amor-guide-video { width: 140px !important; } }`}</style>
    </section>
  );
}

function ClosingBand() {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "72px 24px", textAlign: "center", background: `radial-gradient(ellipse at 15% 20%, rgba(189,235,218,0.25), transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(255,79,174,0.3), transparent 55%), ${AMOR.night}` }}>
      <Image src="/images/spain-beach-dinner-umbrellas.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 60%" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 15% 20%, rgba(189,235,218,0.18), transparent 55%), radial-gradient(ellipse at 85% 85%, rgba(255,79,174,0.3), transparent 55%), rgba(36,23,42,0.8)` }} />
      <div style={{ position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><NeonHeart size={48} className="amor-flicker" /></div>
      <p className="amor-flicker amor-seat" style={{ fontFamily: "var(--font-script)", fontSize: "clamp(48px,8vw,88px)", color: "#FFF4FA", lineHeight: 1.05, textShadow: neonGlow, marginBottom: 16 }}>
        <span className="amor-seat-line">your seat at the table</span>{" "}<span className="amor-seat-line">is waiting</span>
      </p>
      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "#F6DDEA", marginBottom: 32 }}>
        <span className="amor-close-tag" style={{ display: "block", fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 22, lineHeight: 1.25, textWrap: "balance", color: "#FFF4FA", marginBottom: 10 }}>come for the sunshine. <br className="amor-phone-br" />stay for the sisterhood. <br className="amor-phone-br" />this summer, you&apos;re the one. <span aria-hidden="true" style={{ fontStyle: "normal" }}>🍒</span></span>
        June 15 – 20, 2027 · all-inclusive · only 10 spots
      </p>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        <a href="#rooms" className="amor-btn" style={pillStyle("pink")}>reserve your spot</a>
      </div>
      </div>
      {/* phones: the headline sits on two even lines, with more air around the tagline */}
      <style>{`@media(max-width:560px){.amor-seat{font-size:44px!important;line-height:1.15!important;margin-bottom:28px!important}.amor-seat-line{display:block;white-space:nowrap}.amor-close-tag{margin-bottom:20px!important}}`}</style>
    </section>
  );
}

/** Phones only: appears once she scrolls past the hero. */
function StickyBookBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // hidden on the hero, and while the room cards' own buttons are on screen
    const onScroll = () => {
      const grid = document.querySelector(".rooms-grid")?.getBoundingClientRect();
      const roomsInView = !!grid && grid.top < window.innerHeight && grid.bottom > 0;
      setShow(window.scrollY > window.innerHeight * 0.8 && !roomsInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="amor-sticky" aria-hidden={!show} style={{ position: "fixed", left: 12, right: 84, bottom: 14, zIndex: 90, display: "none", gap: 8, padding: 6, borderRadius: 999, background: "rgba(36,23,42,0.92)", backdropFilter: "blur(8px)", boxShadow: "0 8px 24px rgba(0,0,0,0.25)", transform: show ? "translateY(0)" : "translateY(140%)", transition: "transform 0.35s ease" }}>
      <a href="#rooms" tabIndex={show ? 0 : -1} style={{ ...pillStyle("pink"), flex: 1, padding: "11px 10px", fontSize: 13, boxShadow: "none" }}>reserve</a>
      <style>{`@media (max-width: 760px) { .amor-sticky { display: flex !important; } }`}</style>
    </div>
  );
}

// Two ways to book each room. Paste the Stripe checkout links in when they
// exist; until then the buttons render as dashed "link TBD" placeholders.
const DEPOSIT = "$500";
// one deposit checkout covers every room
const DEPOSIT_URL = "https://buy.stripe.com/eVqaEY4jC7JH6H0cTs0sU0o";
// Room facts from the venue's own site (Nov 2026): private doubles have a
// queen or king bed; twins have two singles; both share a bathroom. The cabin
// has bunk beds, its own shared bathroom and a terrace.
const roomHolds: { name: string; price: string; tagline: string; occupancy: string; img?: string; imgAlt?: string; bullets: ReactNode[]; payInFullUrl?: string; depositUrl?: string }[] = [
  {
    name: "the main character suite",
    price: "$3,200",
    tagline: "private room · queen or king bed",
    occupancy: "private room",
    img: "/images/spain private room.avif",
    imgAlt: "a private bedroom with a double bed, green throw and a wooden wardrobe",
    bullets: [
      <><strong>your room:</strong> all yours, <em>with space to spread out</em></>,
      <><strong>your bathroom:</strong> shared with just a couple of other women</>,
      <><strong>for you if:</strong> you sleep best alone, like your own rhythm, or want a little extra room to rest</>,
    ],
    payInFullUrl: "https://buy.stripe.com/7sY4gA03m4xv3uOcTs0sU0l", depositUrl: DEPOSIT_URL,
  },
  {
    name: "the bestie suite",
    price: "$2,700",
    tagline: "twin room · two women · your own bed",
    occupancy: "shared room",
    img: "/images/spain twin room.jpg",
    imgAlt: "a bright twin room with two single beds, taupe throws and sheer curtains",
    bullets: [
      <><strong>your room:</strong> two beds, made for two</>,
      <><strong>your roommate:</strong> bring your best friend, or come solo and <em>we&apos;ll pair you with another woman coming on her own</em></>,
      <><strong>your bathroom:</strong> shared with just a couple of other women</>,
      <><em>some of the best friendships from our retreats started in a room like this.</em></>,
    ],
    payInFullUrl: "https://buy.stripe.com/9B69AU03m4xv9Tc7z80sU0m", depositUrl: DEPOSIT_URL,
  },
  {
    name: "the hideaway",
    price: "$2,000",
    tagline: "wooden cabin · bunk beds · sleeps up to 3",
    occupancy: "bunk cabin",
    img: "/images/casa bunk beds.avif",
    imgAlt: "inside the wooden cabin: a sunlit wooden bunk bed, air-conditioning and a little sink",
    bullets: [
      <><strong>your room:</strong> our wooden cabin, <em>with its own little terrace</em></>,
      <><strong>your roommates:</strong> it sleeps up to three, but it&apos;s not always full</>,
      <><strong>your bathroom:</strong> the cabin has its own, <em>shared only with whoever&apos;s in the cabin</em></>,
      <><em>late-night talks and borrowed clothes included. same week as everyone else.</em></>,
    ],
    payInFullUrl: "https://buy.stripe.com/fZudRa17q6FD3uO3iS0sU0n", depositUrl: DEPOSIT_URL,
  },
];

function BookButton({ href, kind, children }: { href?: string; kind: "pink" | "outline"; children: ReactNode }) {
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="amor-btn" style={{ ...pillStyle(kind), display: "block", fontSize: 13.5 }}>{children}</a>;
  }
  // no checkout link yet
  return (
    <div style={{ ...pillStyle(kind), display: "block", fontSize: 13.5, boxShadow: "none", opacity: 0.75, cursor: "default", borderStyle: "dashed", ...(kind === "pink" ? { border: `1.5px dashed #fff` } : {}) }}>
      {children} <span style={{ fontWeight: 400, fontSize: 11 }}>(link TBD)</span>
    </div>
  );
}

export default function SpainPage() {
  return (
    <main>

      {/* HERO */}
      <SpainHero />
      <Marquee />
      <AmorStyles />

      {/* INVITATION */}
      <section id="invitation" style={{ background: "var(--color-bg-page)", padding: "60px 32px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", lineHeight: 1.7 }}>
          <StaggerBlock>
            <StaggerChild>
              <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,54px)", color: AMOR.pink, lineHeight: 1.1, marginBottom: 24 }}>welcome to Casa Amor, babe <span aria-hidden="true" style={{ fontFamily: "var(--font-dm-sans)", fontSize: "0.6em" }}>🍒</span></p>
              <p style={{ marginBottom: 12, lineHeight: 1.5 }}>you know that summer you&apos;ve been promising yourself? the one where you stop overthinking, say yes to what excites you and feel like the main character again?</p>
              <p style={{ marginBottom: 28, fontWeight: 700, color: "var(--color-text-headline)" }}>yeah. we&apos;re making that summer happen.</p>
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 28 }}>
                <span style={{ fontFamily: "var(--font-script)", fontSize: 34, color: AMOR.pink, lineHeight: 1 }}>Casa Amor</span> is a retreat for the woman<br />
                who&apos;s been holding it all together and forgot to make room for a little fun.
              </p>
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 40 }}>
                five nights in Andalusia, Spain,<br />
                between the countryside of Vejer de la Frontera<br />
                and the beaches of the Costa de la Luz.
              </p>
            </StaggerChild>
            <StaggerChild>
              <HeartDivider />
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 10 }}>a little main character summer. a little healed girl summer.</p>
              <p className="amor-plot" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 22, lineHeight: 1.5, color: "var(--color-text-headline)" }}>and the plot twist? the greatest love story of the summer might be the one with yourself.</p>
            </StaggerChild>
          </StaggerBlock>
          {/* desktop: the plot twist runs a little wider than the column so it stays on one line */}
          <style>{`@media (min-width: 820px) { .amor-plot { white-space: nowrap; margin-left: -60px; margin-right: -60px; } }`}</style>
        </div>
      </section>

      {/* A DAY AT CASA AMOR (replaces "how do we support that") */}
      <DayTimeline />

      {/* THE LOCATION */}
      <section style={{ background: "var(--color-bg-surface)", padding: "60px 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", maxWidth: 1280, margin: "0 auto" }} className="stay-grid">
          {/* Vejer de la Frontera: whitewashed lane under the brick arches, the white town beyond. */}
          <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 18, overflow: "hidden", boxShadow: "0 12px 32px rgba(36,23,42,0.15)" }}>
            <Image src="/images/vejer-arches.jpg" alt="a whitewashed lane in Vejer de la Frontera running under old brick arches, with the white town beyond" fill sizes="(max-width: 768px) 100vw, 640px" style={{ objectFit: "cover", objectPosition: "center 45%" }} />
          </div>
          <div style={{ maxWidth: 512 }}>
            <FadeIn><p className="eyebrow-accent" style={{ marginBottom: 16, fontWeight: 700 }}>your European summer is calling</p></FadeIn>
            <FadeIn delay={0.1}>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 24 }}>
                countryside mornings.<br />beach afternoons.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: 20 }}>
                <p><em>there&apos;s a reason we chose Spain.</em> slow mornings, whitewashed villages, and long lunches that turn into even longer conversations.</p>
                <p><strong>a private finca outside Vejer de la Frontera</strong>, on the edge of a natural park.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {([
                    <><strong>one house, shared like a summer share:</strong> a shared kitchen, living room and bathrooms, and someone always out by the pool</>,
                    <><strong>the beaches</strong> of the Costa de la Luz, a short drive away</>,
                    <><strong>a saltwater pool</strong>, an outdoor bar and lemon, fig and banana trees</>,
                    <><strong>a yoga shala</strong>, two minutes through the garden</>,
                    <><strong>cool bedrooms</strong> with air-conditioning or ceiling fans</>,
                  ] as ReactNode[]).map((li, i) => (
                    <li key={i} style={{ display: "flex", gap: 10, lineHeight: 1.55 }}><span aria-hidden="true" style={{ color: AMOR.pink }}>♥</span><span>{li}</span></li>
                  ))}
                </ul>
                <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 22, color: "var(--color-text-headline)", lineHeight: 1.4 }}>days by the pool, nights under the stars.</p>
              </div>
            </FadeIn>
          </div>
        </div>
        {/* THE HOUSE: shared living spaces, to show the summer-house energy */}
        <div style={{ maxWidth: 1280, margin: "56px auto 0" }}>
          <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(36px,5vw,50px)", color: AMOR.pink, textAlign: "center", lineHeight: 1, marginBottom: 28 }}>your summer house</p>
          <div className="amor-house" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[
              { src: "/images/spain living room.avif", alt: "the shared living room with a big grey sectional sofa and arched doorways", cap: "the living room", pos: "center 60%" },
              { src: "/images/spain lounge area 1.avif", alt: "an outdoor bar and lounge under a thatched palapa roof, string lights overhead", cap: "the pool bar", pos: "center" },
              { src: "/images/spain outdoor area.avif", alt: "a shaded stone terrace with a wooden table, cactus pots and the garden beyond", cap: "the terrace", pos: "center" },
              { src: "/images/spain pool night.jpg", alt: "the saltwater pool lit up at dusk, with the palapa bar and a fire pit glowing behind it", cap: "the pool", pos: "center 38%" },
            ].map((ph, i) => (
              <figure key={ph.src} className="amor-card" style={{ margin: 0, background: "#fff", padding: "10px 10px 12px", borderRadius: 6, boxShadow: "0 6px 20px rgba(36,23,42,0.10)", transform: `rotate(${[-1.5, 1, -1, 1.5][i]}deg)` }}>
                <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", borderRadius: 2 }}>
                  <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 768px) 50vw, 300px" style={{ objectFit: "cover", objectPosition: ph.pos }} />
                </div>
                <figcaption style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 600, fontSize: 18, color: "var(--color-text-headline)", textAlign: "center", marginTop: 8 }}>{ph.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.stay-grid{grid-template-columns:1fr!important}.amor-house{grid-template-columns:1fr 1fr!important;gap:14px!important}}`}</style>
      </section>

      {/* WHAT'S INCLUDED */}
      <section style={{ background: AMOR.mintSoft, padding: "64px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p style={{ fontFamily: "var(--font-script)", fontSize: "clamp(40px,6vw,60px)", color: AMOR.pink, textAlign: "center", lineHeight: 1, marginBottom: 4, textShadow: "0 0 18px rgba(255,79,174,0.35)" }}>a little taste</p>
          <SplitHeadline
            text="what's taken care of"
            as="h2"
            style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 14 }}
          />
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", lineHeight: 1.6, textAlign: "center", maxWidth: 900, margin: "0 auto 40px", textWrap: "balance" }}>
            this is an <strong>all-inclusive</strong>{" "}week. once we pick you up at the airport on June 15, there&apos;s nothing to book, pay for or plan.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 18 }}>
            {([
              <><strong>five nights in a private villa</strong> with a saltwater pool, garden and yoga shala</>,
              <><strong>all meals</strong>, served at a <em>long candlelit table in the garden</em></>,
              <><strong>beach picnics</strong> with blankets, baskets and <em>a playlist we build together</em></>,
              <>a <strong>flamenco class</strong> and <strong>live show</strong> in Vejer</>,
              <>a <strong>sunset horseback ride</strong> on the beach</>,
              <><strong>daily yoga, somatic work, journaling and sound baths</strong> with Shannon and Ashley</>,
              <><strong>the Casa Amor pool club</strong>: music, mocktails and lazy afternoons</>,
              <>a <strong>movie night</strong> under the stars. <em>snacks very much included.</em></>,
              <>a <strong>bikini-making workshop</strong>. <em>yes, really. it&apos;s as fun as it sounds.</em></>,
              <><strong>all transportation</strong> during the week, <em>including airport transfers</em></>,
              <>a <strong>welcome bag</strong> <em>and a few surprises along the way</em></>,
              <>a house full of women who&apos;ll feel like <em>old friends by day two</em></>,
            ] as ReactNode[]).map((item, i) => (
              <li key={i} className="amor-card" style={{ background: i % 3 === 1 ? AMOR.pinkSoft : "#FFFFFF", borderRadius: 18, padding: "22px 22px 20px", transform: `rotate(${[-1.5, 1, -0.5, 1.5, -1][i % 5]}deg)`, boxShadow: "0 4px 14px rgba(36,23,42,0.06)", fontFamily: "var(--font-dm-sans)", fontSize: 14.5, color: "var(--color-text-body)", lineHeight: 1.45 }}>
                <span style={{ display: "block", color: AMOR.pink, fontSize: 18, marginBottom: 8 }}>♥</span>
                {item}
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)", textAlign: "center", marginTop: 48, lineHeight: 1.6 }}>
            <strong style={{ color: AMOR.mintDeep, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12 }}>not included:</strong>{" "}
            your flights to and from Spain · personal spending and souvenirs · travel insurance <em>(recommended but not required)</em>
          </p>
          <TravelDays
            accent={AMOR.mintDeep}
            background="#FFFFFF"
            note={
              <>
                <span className="travel-note-lead">group transfers run on these days.</span>{" "}
                coming early or staying on? those days are your own adventure, and we&apos;re happy to help you plan them.
                <span style={{ display: "block", marginTop: 8, textWrap: "balance" }}>flying into a different airport? you&apos;d arrange your own ride, and we&apos;ll connect you with anyone landing there too.</span>
              </>
            }
            rows={[
              { kind: "arrive", label: "arrive", when: "Tue, June 15", detail: <>we pick everyone up at Málaga Airport (AGP) and drive to Casa Amor together.</> },
              { kind: "leave", label: "leave", when: "Sun, June 20", detail: <>group transfer back to Málaga Airport for your flight home.</> },
            ]}
          />
        </div>
      </section>

      {/* PROOF */}
      <ProofSection />

      {/* summer camera roll, between their words and "this one's for you if" */}
      <CameraRoll />

      {/* THIS ONE'S FOR YOU IF */}
      <ForYouIf />

      {/* ROOMS */}
      <section id="rooms" style={{ background: `linear-gradient(to bottom, var(--color-bg-page), ${AMOR.pinkSoft})`, padding: "8px 24px 60px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>
          <FadeIn>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,48px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 8 }}>
              choose your room
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", textAlign: "center", maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.6 }}>
              every room is part of the house. <strong>private means your own bedroom.</strong> bathrooms are shared across the house, <em>the private rooms included.</em>
            </p>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "stretch" }} className="rooms-grid">
            {roomHolds.map((room, i) => (
              <FadeIn key={room.name} delay={i * 0.15}>
                <div className="amor-card" style={{ background: "#fff", borderRadius: 22, padding: "28px 28px 18px", display: "flex", flexDirection: "column", height: "100%", boxShadow: "0 6px 24px rgba(36,23,42,0.08)" }}>
                  {room.img ? (
                    <div style={{ position: "relative", aspectRatio: "4/3", marginBottom: 24, borderRadius: 14, overflow: "hidden" }}>
                      <Image src={room.img} alt={room.imgAlt ?? room.name} fill sizes="(max-width: 960px) 480px, 360px" style={{ objectFit: "cover" }} />
                    </div>
                  ) : (
                    <PhotoHold label={room.name} aspectRatio="4/3" style={{ marginBottom: 24, borderRadius: 14 }} />
                  )}
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 28, color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 8, lineHeight: 1.1 }}>
                    {room.name}
                  </h3>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: AMOR.mintDeep, fontWeight: 700, marginBottom: 16 }}>
                    {room.tagline}
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {room.bullets.map((line, j) => (
                      <li key={j} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "var(--color-text-body)", lineHeight: 1.6, display: "flex", gap: 10 }}>
                        <span aria-hidden="true" style={{ color: AMOR.pink, flexShrink: 0 }}>♥</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "auto" }}>
                    <p style={{ fontFamily: "var(--font-heading)", fontSize: 34, color: AMOR.pinkDeep, marginBottom: 4 }}>{room.price}</p>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)", marginBottom: 8 }}>per person · {room.occupancy} · all-inclusive</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                      <BookButton href={room.payInFullUrl} kind="pink">pay in full</BookButton>
                      <BookButton href={room.depositUrl} kind="outline">reserve with a {DEPOSIT} deposit</BookButton>
                    </div>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: "var(--color-text-body)", textAlign: "center", marginTop: 10, lineHeight: 1.6, textWrap: "balance" }}>
                      deposit now, balance due 30 days before the retreat
                    </p>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: "var(--color-text-body)", textAlign: "center", marginTop: 14, marginBottom: 0, fontStyle: "italic" }}>all payments, including deposits, are non-refundable</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <GuestQuote text="It felt scary yet right, so I just booked." name="Jacqueline" accent={AMOR.pinkDeep} style={{ maxWidth: 420, margin: "40px auto 0" }} />
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "var(--color-text-body)", textAlign: "center", marginTop: 32, lineHeight: 1.6 }}>
            <strong style={{ color: AMOR.pinkDeep }}>only 10 spots.</strong> <em>every room includes all meals, activities and transport for the full week.</em>
          </p>
          <BookingSteps />
        </div>
        <style>{`@media(max-width:960px){.rooms-grid{grid-template-columns:1fr!important;max-width:480px;margin:0 auto}} @media(max-width:700px){.amor-steps{grid-template-columns:1fr!important;max-width:420px!important}}`}</style>
      </section>

      {/* MEET US + VIDEOS + CALL */}
      <MeetSection />

      {/* QUESTIONS */}
      <section style={{ background: AMOR.mintSoft, padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          {/* separates the meet-us block from the questions (same background) */}
          <div style={{ maxWidth: 520, margin: "0 auto 32px" }}><HeartDivider /></div>
          <FadeIn>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: AMOR.mintDeep, textAlign: "center", marginBottom: 10 }}>everything you need to know</p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", marginBottom: 40 }}>
              questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ background: "#fff", borderRadius: 24, padding: "4px 28px", boxShadow: "0 14px 34px rgba(62,143,120,0.10)" }}>
              <FaqJsonLd faqs={faqs} />
              {faqs.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </FadeIn>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", textAlign: "center", marginTop: 36 }}>
            still wondering about something?{" "}
            <Link href="/contact?retreat=Casa%20Amor#send" style={{ color: AMOR.pinkDeep, fontWeight: 700, textDecoration: "none" }}>ask us here →</Link>
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <ClosingBand />
      <StickyBookBar />
    </main>
  );
}
