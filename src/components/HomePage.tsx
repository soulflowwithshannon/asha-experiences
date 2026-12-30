"use client";

// The home page (/). Rendered by src/app/page.tsx, which holds the metadata.
// Order (Dec 2026): hero → proof strip → retreat cards → you book the
// flight (map) → in their words → from our retreats (clips + photos) →
// pillars → the two of us → what's next → questions → closing.
import Link from "next/link";
import Image from "next/image";
import AllInclusive from "@/components/AllInclusive";
import TripCard from "@/components/TripCard";
import { useSyncExternalStore } from "react";
import FadeIn, { SafeReveal } from "@/components/FadeIn";
import RetreatMoments from "@/components/RetreatMoments";
import HomeQuestions from "@/components/HomeQuestions";
import { CALENDAR_URL } from "@/components/MeetUs";
import InTheirWords from "@/components/InTheirWords";
import { SOLD_NOTE, PAYMENT_PLAN_CLOSES } from "@/lib/kenya";

const primaryBtn: React.CSSProperties = {
  display: "inline-block",
  padding: "12px 32px",
  background: "#C39E88",
  border: "1px solid #C39E88",
  color: "#2D2521",
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: "0.04em",
  textDecoration: "none",
  textAlign: "center",
  transition: "background 0.3s ease",
};

const secondaryBtn: React.CSSProperties = {
  display: "inline-block",
  padding: "12px 32px",
  background: "rgba(45,37,33,0.3)",
  border: "1px solid #E8D5BC",
  color: "#F1F0E5",
  fontFamily: "var(--font-dm-sans)",
  fontSize: 13,
  fontWeight: 500,
  letterSpacing: "0.04em",
  textDecoration: "none",
  textAlign: "center",
  transition: "background 0.3s ease",
};

// The Kenya plan reminder shows until the end of Dec 31, 2026 in New York,
// then hides itself. The static HTML always includes it; the browser checks the real date.
function usePlanOpen() {
  return useSyncExternalStore(
    () => () => {},
    () => Date.now() < PAYMENT_PLAN_CLOSES.getTime(),
    () => true,
  );
}

function Hero() {
  const planOpen = usePlanOpen();
  return (
    <section
      className="section-dark hero-section"
      style={{
        position: "relative",
        /* The hero video is 16:9; matching its ratio shows the whole frame.
           Phones are too narrow for that, so they get a tall box instead. */
        aspectRatio: "16 / 9",
        /* explicit width: otherwise the min-height plus the 16:9 ratio makes
           the browser widen the hero past the screen on ~770–925px windows */
        width: "100%",
        minHeight: 520,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <style>{`
        .hero-plan { display: inline-block; padding: 12px 8px; font-family: var(--font-dm-sans); font-size: 15px; line-height: 1.5; color: #F1F0E5; text-decoration: underline; text-decoration-thickness: 0.5px; text-underline-offset: 4px; text-shadow: 0 1px 14px rgba(45,37,33,0.55); }
        .hero-plan:hover { text-decoration-thickness: 1.5px; }
        @media (max-width: 768px) {
          .hero-section { aspect-ratio: auto !important; min-height: 82vh !important; }
        }
        @media (max-width: 560px) {
          .hero-plan { max-width: 260px; }
          .home-hero-btns { flex-direction: column !important; align-items: stretch !important; max-width: 300px; margin-left: auto; margin-right: auto; }
        }
      `}</style>

      <div style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "linear-gradient(to bottom, rgba(60,40,25,0.45), rgba(50,30,15,0.75))",
            position: "absolute",
            inset: 0,
            zIndex: 1,
          }}
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-video-poster.jpg"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", position: "absolute", inset: 0 }}
        >
          {/* Phones get a 720p, ~3 MB cut */}
          <source src="/videos/ASHA hero video mobile.mp4" type="video/mp4" media="(max-width: 768px)" />
          <source src="/videos/ASHA hero video.mp4" type="video/mp4" />
        </video>
      </div>

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "96px 24px 48px" }}>
        <h1
          className="hero-rise"
          style={{
            animationDuration: "1s",
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontSize: "clamp(34px,6vw,64px)",
            color: "#F1F0E5",
            fontWeight: 400,
            width: "90%",
            maxWidth: 1100,
            whiteSpace: "normal",
            wordWrap: "break-word",
            margin: "0 auto 20px",
            lineHeight: 1.1,
          }}
        >
          {/* two lines, and neither phrase ever breaks in the middle */}
          <span style={{ whiteSpace: "nowrap" }}>far from home.</span><br />
          <span style={{ whiteSpace: "nowrap" }}>closer to yourself.</span>
        </h1>
        <p
          className="hero-rise"
          style={{
            animationDuration: "1s",
            animationDelay: "0.15s",
            fontFamily: "var(--font-dm-sans)",
            fontSize: "clamp(15px,1.6vw,18px)",
            lineHeight: 1.6,
            color: "#E8D5BC",
            maxWidth: 520,
            margin: "0 auto 36px",
            textWrap: "balance",
          }}
        >
          small-group, all-inclusive retreats for women around the world, hosted start to finish by Ashley and Shannon.
        </p>

        <div className="hero-rise home-hero-btns" style={{ animationDuration: "1s", animationDelay: "0.3s", display: "flex", gap: 14, justifyContent: "center", alignItems: "center" }}>
          <Link
            href="/retreats/kenya"
            style={primaryBtn}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#b08d78")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#C39E88")}
          >
            see the Kenya retreat
          </Link>
          <Link
            href="/retreats"
            style={secondaryBtn}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(45,37,33,0.55)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(45,37,33,0.3)")}
          >
            all retreats
          </Link>
        </div>
        {planOpen && (
          <p className="hero-rise" style={{ animationDuration: "1s", animationDelay: "0.4s", marginTop: 14 }}>
            <Link href="/retreats/kenya#rooms" className="hero-plan">
              Kenya&apos;s 10-month payment plan <span style={{ whiteSpace: "nowrap" }}>closes december 31</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

function ProofStrip() {
  const items = [
    { emoji: "👭", text: "ten women, no more" },
    { emoji: "🫶", text: "both of us on the ground all week" },
    { emoji: "✈️", text: "all-inclusive, minus your flight" },
    { emoji: "🧳", text: "most women come solo" },
  ];
  return (
    <section style={{ background: "var(--color-bg-page)", borderBottom: "0.5px solid var(--color-border)", padding: "18px 24px" }}>
      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.04em", color: "var(--color-text-body)", textAlign: "center", lineHeight: 1.8, maxWidth: 900, margin: "0 auto" }}>
        {/* real spaces around each dot, so a phone can wrap between items */}
        {items.map((item, i) => (
          <span key={item.text}>
            {i > 0 && <>{" "}<span aria-hidden="true" className="proof-dot" style={{ color: "var(--color-accent)", margin: "0 6px" }}>·</span>{" "}</>}
            <span className="proof-item" style={{ whiteSpace: "nowrap" }}>
              <span aria-hidden="true" style={{ marginRight: 6 }}>{item.emoji}</span>
              {item.text}
            </span>
          </span>
        ))}
      </p>
      {/* phones: one item per line, no dots left dangling at line ends */}
      <style>{`@media(max-width:600px){.proof-dot{display:none}.proof-item{display:block}}`}</style>
    </section>
  );
}

function NowBooking() {
  const planOpen = usePlanOpen();

  const trips = [
    {
      href: "/retreats/spain",
      title: "Casa Amor",
      where: "Vejer de la Frontera, Spain",
      dates: "June 15 – 20, 2027",
      photos: [
        { src: "/images/spain-sea-floats-group.jpg", alt: "a group of friends floating on colourful rings in calm sea water", pos: "center 72%" },
        { src: "/images/spain-candlelit-picnic-flower-crowns.jpg", alt: "women in flower crowns around a candlelit picnic at dusk", pos: "center 60%" },
        { src: "/images/spain-beach-picnic-friends.jpg", alt: "a group of women picnicking on white sand by turquoise water", pos: "center 85%" },
        { src: "/images/spain-flamenco-dancer.jpg", alt: "a flamenco dancer mid-turn in a gold dress" },
      ],
      hook: "five nights in a summer house near the white town of Vejer, with candlelit garden dinners, beach picnics and flamenco.",
      price: "from $2,000 · all-inclusive",
      small: "a $500 deposit holds your spot",
      cta: "see Casa Amor",
    },
    {
      href: "/retreats/kenya",
      title: "Into the Wild",
      where: "Ol Pejeta Conservancy, Kenya",
      dates: "Nov 28 – Dec 4, 2027",
      photos: [
        { src: "/images/lion 2.jpeg", alt: "a safari jeep with guests watching a lion resting by a waterhole" },
        { src: "/images/kenya-safari-jeep.JPG", alt: "a woman in a sun hat leaning out of a safari jeep at sunrise" },
        { src: "/images/kenya-yoga-zebras.JPG", alt: "women resting on yoga mats on the plains with zebras grazing behind them" },
        { src: "/images/kenya-dinner.JPG", alt: "a candlelit dinner table on the safari plains", pos: "center 60%" },
      ],
      hook: "sunrise game drives, circles under open sky, and a week on 90,000 acres at the foot of Mount Kenya.",
      price: `$6,900 · all-inclusive${SOLD_NOTE ? ` · ${SOLD_NOTE}` : ""}`,
      small: planOpen ? "10-month payment plan closes december 31" : "a $1,000 deposit holds your spot",
      cta: "see the Kenya retreat",
    },
  ];

  return (
    <section style={{ background: "var(--color-bg-surface)", padding: "52px 32px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <FadeIn>
          <p className="eyebrow-accent" style={{ marginBottom: 24, textAlign: "center", fontSize: 16, letterSpacing: "0.12em", fontWeight: 600 }}>NOW BOOKING — 2027</p>
        </FadeIn>
        <div className="now-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 32 }}>
          {trips.map((t, i) => (
            <FadeIn key={t.href} delay={i * 0.1}>
              <TripCard trip={t} offset={i * 2000} />
            </FadeIn>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.now-grid{grid-template-columns:minmax(0,1fr)!important;gap:24px!important}.now-copy{padding:28px 24px 32px!important}}`}</style>
    </section>
  );
}

const pillars = [
  { num: "01", name: "land-based ceremony", caption: "rituals rooted in the place, led by local wisdom keepers.", img: "/images/ceremony.jpeg", alt: "smoke rising from a carved clay bowl held in one hand" },
  { num: "02", name: "movement & somatic practice", caption: "yoga, dance, sound healing. no experience needed.", img: "/images/somatic practices.jpg", alt: "women sitting on yoga mats in a sunlit wooden studio with a lake view" },
  { num: "03", name: "nourishing cuisine", caption: "local, seasonal meals at long shared tables.", img: "/images/cuisine.jpeg", alt: "a wooden table set with flatbread, olives and small shared dishes" },
  { num: "04", name: "integration & circle work", caption: "women's circles, journaling, and a group that stays in touch after you're home.", img: "/images/circle.jpeg", alt: "a circle of women's hands stacked together" },
];

function Pillars() {
  return (
    <section style={{ background: "var(--color-bg-surface)", padding: "80px 32px 72px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 4vw, 40px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 10 }}>
            the pillars of ASHA
          </h2>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 17, color: "var(--color-text-body)", marginBottom: 36 }}>what every retreat holds.</p>
        </FadeIn>

        <ol className="pillars-grid" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "36px clamp(14px, 2.4vw, 28px)" }}>
          {pillars.map((pillar, i) => (
            <li key={pillar.num}>
              <FadeIn delay={i * 0.08}>
                <div style={{ position: "relative", aspectRatio: "3/4", background: "var(--color-bg-card)", overflow: "hidden" }}>
                  <Image src={pillar.img} alt={pillar.alt} fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="(max-width: 860px) 50vw, 290px" />
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(18px, 1.7vw, 22px)", fontWeight: 400, color: "var(--color-text-headline)", lineHeight: 1.2, margin: "14px 0 8px" }}>
                  <span style={{ display: "block", fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 18, color: "var(--color-accent)", marginBottom: 2 }}>{pillar.num}</span>
                  {pillar.name}
                </h3>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.55 }}>{pillar.caption}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
      <style>{`@media(max-width:860px){.pillars-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}`}</style>
    </section>
  );
}

// photos are the ones the About page uses
const hosts = [
  {
    name: "Ashley",
    photo: "/images/3.png",
    bio: "reiki healer, sound bath DJ and life coach. she came to this work after a hard chapter that left her disconnected from herself. reiki was where she started finding her way back, and she's been holding that space for women since.",
  },
  {
    name: "Shannon",
    photo: "/images/4.png",
    bio: "somatic guide and circle facilitator with a background in psychology. a few years ago she hit a low point and finally asked for help. now she brings both the science and the body work to every circle.",
  },
];

function TwoOfUs() {
  return (
    <section style={{ background: "var(--color-bg-page)", padding: "32px 32px 56px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        {/* divider from the all-inclusive band: the same ✦ ornament as the Kenya page */}
        <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 14, maxWidth: 360, margin: "0 auto 36px" }}>
          <div style={{ flex: 1, height: "0.5px", background: "var(--color-accent)", opacity: 0.45 }} />
          <span style={{ color: "var(--color-accent)", fontSize: 14, lineHeight: 1 }}>✦</span>
          <div style={{ flex: 1, height: "0.5px", background: "var(--color-accent)", opacity: 0.45 }} />
        </div>
        <FadeIn>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 48 }}>
            the two of us
          </h2>
        </FadeIn>
        <div className="hosts-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          {hosts.map((h, i) => (
            <FadeIn key={h.name} delay={i * 0.1}>
              <div>
                <div style={{ position: "relative", aspectRatio: "4/5", background: "var(--color-bg-page)", marginBottom: 24 }}>
                  <Image src={h.photo} alt={h.name} fill style={{ objectFit: "contain", objectPosition: "center" }} sizes="(max-width: 760px) 100vw, 520px" />
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px,4vw,44px)", lineHeight: 1, color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 16 }}>
                  {h.name}
                </h3>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.5, color: "var(--color-text-body)", maxWidth: 460 }}>
                  {h.bio}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <div style={{ textAlign: "center", marginTop: 56 }}>
            <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(20px,2.6vw,26px)", color: "var(--color-text-headline)", lineHeight: 1.35, maxWidth: 620, margin: "0 auto 20px", textWrap: "balance" }}>
              two friends, two hard chapters, and the retreat we wish we&apos;d found back then.
            </p>
            <Link href="/about" style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, fontWeight: 600, color: "var(--color-accent)", textDecoration: "none" }}>
              read our story →
            </Link>
          </div>
        </FadeIn>
      </div>
      <style>{`@media(max-width:760px){.hosts-grid{grid-template-columns:1fr!important;gap:56px!important;max-width:460px;margin:0 auto}}`}</style>
    </section>
  );
}

// photos match the cards on /retreats
const nextUp = [
  { href: "/retreats/spain", label: "Spain, June 2027", title: "Casa Amor", cta: "see the retreat", img: "/images/spain-sea-floats-group.jpg", alt: "a group of friends floating on colourful rings in calm sea water", position: "center 72%" },
  { href: "/retreats/kenya", label: "Kenya, November 2027", title: "Into the Wild", cta: "see the retreat", img: "/images/lion 2.jpeg", alt: "a safari jeep with guests watching a lion resting by a waterhole", position: "center 50%" },
  { href: "/retreats/custom", title: "your own retreat", line: "for your friends, your team or your community.", cta: "design yours", img: "/images/group arm raise.jpg", alt: "a circle of women holding hands and raising their arms together under the trees", position: "center 40%" },
];

function WhatsNext() {
  const card: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 18,
    height: "100%",
    boxSizing: "border-box",
    padding: 14,
    border: "0.5px solid var(--color-bg-card)",
    borderRadius: 4,
    background: "var(--color-bg-page)",
    textDecoration: "none",
  };
  const thumb: React.CSSProperties = { position: "relative", width: 92, height: 92, flexShrink: 0, borderRadius: 4, overflow: "hidden", background: "var(--color-bg-card)" };
  const label: React.CSSProperties = { fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 6 };
  const title: React.CSSProperties = { fontFamily: "var(--font-heading)", fontSize: 22, color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 6, lineHeight: 1.15 };
  const line: React.CSSProperties = { fontFamily: "var(--font-dm-sans)", fontSize: 13.5, lineHeight: 1.5, color: "var(--color-text-body)", marginBottom: 8 };
  const cta: React.CSSProperties = { fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 600, color: "var(--color-accent)" };
  return (
    <section style={{ background: "var(--color-bg-surface)", padding: "56px 24px 64px" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <FadeIn>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-text-body)", textAlign: "center", marginBottom: 24 }}>what&apos;s next</p>
        </FadeIn>
        <div className="next-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {nextUp.map((r, i) => (
            <FadeIn key={r.href} delay={i * 0.08}>
              <Link href={r.href} style={card} className="next-card">
                <span style={thumb}>
                  <Image src={r.img} alt={r.alt} fill sizes="92px" style={{ objectFit: "cover", objectPosition: r.position ?? "center" }} />
                </span>
                <span style={{ display: "block", minWidth: 0 }}>
                  {r.label && <p style={label}>{r.label}</p>}
                  <p style={title}>{r.title}</p>
                  {r.line && <p style={line}>{r.line}</p>}
                  <span style={cta}>{r.cta} →</span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
      <style>{`.next-card{transition:border-color .3s ease}.next-card:hover{border-color:var(--color-accent)!important}@media(max-width:760px){.next-grid{grid-template-columns:1fr!important;max-width:460px;margin:0 auto}}`}</style>
    </section>
  );
}

function Closing() {
  const btn: React.CSSProperties = { display: "inline-block", padding: "12px 32px", border: "1px solid #C39E88", background: "rgba(195,158,136,0.25)", color: "#F1F0E5", fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 500, letterSpacing: "0.04em", textDecoration: "none", transition: "background 0.3s ease" };
  return (
    <section style={{ position: "relative", padding: "180px 32px", background: "#2D2521", textAlign: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <Image src="/images/ReturnToLove girls group 2.jpg" alt="Return to Love girls group" fill style={{ objectFit: "cover", objectPosition: "center 38%" }} sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(45,37,33,0.45)" }} />
      </div>
      <div style={{ position: "relative", zIndex: 1 }}>
        <FadeIn>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "#F1F0E5", fontWeight: 700, marginBottom: 40, textWrap: "balance" }}>
            your next chapter starts here
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" style={primaryBtn} onMouseEnter={(e) => (e.currentTarget.style.background = "#b08d78")} onMouseLeave={(e) => (e.currentTarget.style.background = "#C39E88")}>
              book a call with us
            </a>
            <Link href="/retreats" style={btn} onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(195,158,136,0.45)")} onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(195,158,136,0.25)")}>
              see all retreats
            </Link>
          </div>
          <a href="https://instagram.com/asha_experiences" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 16, padding: "12px 8px", fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "#F1F0E5", textDecoration: "none" }}>
            follow along @asha_experiences →
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <SafeReveal>
      <main>
        {/* 1 — hero */}
        <Hero />
        {/* 2 — proof strip */}
        <ProofStrip />
        {/* 3 — Kenya */}
        <NowBooking />
        {/* all-inclusive: you book the flight, we handle the rest */}
        <AllInclusive />
        {/* 4 — in their words (same band as /retreats/kenya) */}
        <InTheirWords heading="in their words" eyebrow="" compact clips={["rebecca", "christina", "kimberley"]} />
        {/* from our retreats: both clips + four photos in one section */}
        <RetreatMoments />
        {/* 5 — what every retreat holds */}
        <Pillars />
        {/* 6 — the two of us */}
        <TwoOfUs />
        {/* 8 — what's next */}
        <WhatsNext />
        {/* questions she has before picking a retreat */}
        <HomeQuestions />
        {/* 9 — closing */}
        <Closing />
      </main>
    </SafeReveal>
  );
}
