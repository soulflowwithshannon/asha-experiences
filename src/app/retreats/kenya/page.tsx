"use client";
import ListIcon from "@/components/ListIcon";
import TravelDays from "@/components/TravelDays";
import { Shower, Drop, Sparkle, Jar, PlugCharging, WifiMedium, Binoculars } from "@phosphor-icons/react";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, ReactNode } from "react";
import { SOLD_NOTE } from "@/lib/kenya";
import { useKenyaPlan, type KenyaPlan } from "@/lib/useKenyaPlan";
import FadeIn from "@/components/FadeIn";
import CallHerHome from "@/components/CallHerHome";
import { ClipPlayer } from "@/components/VideoPair";
import { CALENDAR_URL } from "@/components/MeetUs";
import FaqJsonLd from "@/components/FaqJsonLd";
import GuestQuote from "@/components/GuestQuote";
import InTheirWords from "@/components/InTheirWords";
import { SplitHeadline, StaggerBlock, StaggerChild } from "@/components/AnimatedText";

/** Rows of the "or pay monthly" table for each payment plan (see src/lib/useKenyaPlan.ts). */
const planRows = {
  ten: [
    ["dec 2026", "$1,000 deposit"],
    ["jan – oct 2027", "10 payments of $590"],
  ],
  nine: [
    ["jan 2027", "$1,000 deposit"],
    ["feb – oct 2027", "9 payments of $656"],
  ],
};

/** Shows its children only while one of the named plans is on offer. */
function WhilePlan({ is, children }: { is: KenyaPlan[]; children: ReactNode }) {
  return <>{is.includes(useKenyaPlan()) ? children : null}</>;
}

function PlanNote() {
  const plan = useKenyaPlan();
  if (plan === "none") return null;
  return (
    <p className="hero-rise" style={{ animationDuration: "1s", animationDelay: "0.28s", fontFamily: "var(--font-dm-sans)", fontSize: 13, fontStyle: "italic", color: "#E8D5BC", marginTop: 8 }}>
      {plan === "ten" ? "10-month payment plan closes december 31" : "9-month payment plan closes january 31"}
    </p>
  );
}

function PlanTable() {
  const plan = useKenyaPlan();
  if (plan === "none") {
    return <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)", marginTop: -12, marginBottom: 8 }}>or a $1,000 deposit, with the rest split evenly over the months that are left</p>;
  }
  return (
    <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, lineHeight: 1.5, color: "var(--color-text-body)", marginTop: -8, marginBottom: 12 }}>
      <p style={{ fontWeight: 600, color: "var(--color-text-headline)", marginBottom: 4 }}>or pay monthly</p>
      {planRows[plan].map(([when, what]) => (
        <div key={when} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "7px 0", borderTop: "0.5px solid var(--color-border)" }}>
          <span>{when}</span>
          <span style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{what}</span>
        </div>
      ))}
      <p style={{ fontSize: 13, fontWeight: 600, color: "color-mix(in srgb, var(--color-accent) 70%, #2D2521)", paddingTop: 7, borderTop: "0.5px solid var(--color-border)" }}>
        {plan === "ten" ? "book by december 31 to get the 10-month plan" : "book by january 31 to get the 9-month plan"}
      </p>
    </div>
  );
}


// one hairline style for both week sections: the clay accent at low opacity
const HAIRLINE = "0.5px solid color-mix(in srgb, var(--color-accent) 35%, transparent)";

// one line per day, taken from the confirmed itinerary
const weekDays = [
  { day: "01", title: "arrive & exhale", line: "private transport in from Nairobi on Nov 28, a welcome dinner and our first circle" },
  { day: "02", title: "roots", line: "yoga and journaling over the plains, a grounding workshop, a sunset drive" },
  { day: "03", title: "open plains", line: "a full day in Ol Pejeta, including the Northern White Rhino Sanctuary" },
  { day: "04", title: "into the wild", line: "the deep end: a ceremony, a women's circle, and the fire" },
  { day: "05", title: "still water", line: "a slower morning and a visit to Spinners and Weavers. rest, on purpose" },
  { day: "06", title: "the fire", line: "a picnic in the wild, a Kenyan cooking class, the closing ceremony" },
  { day: "07", title: "carry it home", line: "a sunrise farewell, then private transport back to NBO airport on Dec 4" },
];

/** Seven sand cards in a row on desktop, stacked on narrower screens.
    Day 04, the day the retreat is named for, sits on the dark band colour. */
function WeekList() {
  return (
    <>
      <ol className="week-list" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 10 }}>
        {weekDays.map((d) => {
          const deep = d.day === "04";
          return (
            <li key={d.day} className="week-day" style={{ background: deep ? "#2D2521" : "var(--color-bg-surface)", borderRadius: 8, padding: "20px 16px 22px" }}>
              <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.1em", color: deep ? "#C5AA9B" : "var(--color-accent)", textTransform: "uppercase", marginBottom: 8 }}>DAY {d.day}</p>
              <p style={{ fontFamily: "var(--font-cormorant)", fontSize: 21, lineHeight: 1.2, color: deep ? "#F1F0E5" : "var(--color-text-headline)", marginBottom: 10 }}>{d.title}</p>
              <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, lineHeight: 1.55, color: deep ? "#E8D5BC" : "var(--color-text-body)" }}>{d.line}</p>
            </li>
          );
        })}
      </ol>
      <style>{`
        @media (max-width: 1000px) {
          .week-list { grid-template-columns: 1fr !important; max-width: 480px; margin: 0 auto !important; gap: 8px !important; }
          .week-day { padding: 16px 20px 18px !important; }
        }
      `}</style>
    </>
  );
}

/** the ✦ ornament the page already uses between sections */
function Ornament({ margin = "64px auto" }: { margin?: string }) {
  return (
    <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 520, margin }}>
      <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
      <span style={{ color: "#A67C52", fontSize: 14 }}>✦</span>
      <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
    </div>
  );
}

// activities come from the itinerary and included list; times are loose on
// purpose until the real schedule is confirmed
const typicalDay = [
  { time: "sunrise", what: "game drive with your guides" },
  { time: "after the drive", what: "breakfast" },
  { time: "mid-morning", what: "yoga, meditation and journaling overlooking the plains" },
  { time: "late morning", what: "a workshop, ceremony or women's circle" },
  { time: "midday", what: "lunch" },
  { time: "late afternoon", what: "sunset game drive" },
  { time: "evening", what: "a long dinner, and the fireside" },
];

function TypicalDay() {
  return (
    <section style={{ background: "var(--color-bg-page)", padding: "0 32px 88px" }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <Ornament margin="0 auto 64px" />
        <FadeIn>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px,3.4vw,32px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 32 }}>
            a typical day
          </h3>
        </FadeIn>
        <FadeIn delay={0.1}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {typicalDay.map((row) => (
              <li key={row.time} className="typical-row" style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 16, alignItems: "baseline", padding: "14px 0", fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.6, color: "var(--color-text-body)" }}>
                <span style={{ color: "var(--color-accent)", fontWeight: 600 }}>{row.time}</span>
                <span>{row.what}</span>
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 20, color: "var(--color-text-headline)", textAlign: "center", marginTop: 28 }}>
            afternoons are mostly yours.
          </p>
        </FadeIn>
      </div>
      <style>{`.typical-row + .typical-row{border-top:${HAIRLINE}}@media(max-width:520px){.typical-row{grid-template-columns:104px 1fr!important;gap:12px!important;font-size:14px!important}}`}</style>
    </section>
  );
}

function KenyaHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: "-20%", y }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(45,37,33,0.7), rgba(45,37,33,0.65))", zIndex: 1 }} />
        <Image
          src="/images/Into the Wild Hero.jpg"
          alt="Into the Wild — Ol Pejeta Conservancy, Kenya"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
      </motion.div>

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px" }}>
        <h1
          className="hero-rise"
          style={{ animationDuration: "1s", animationDelay: "0.1s", fontFamily: "var(--font-heading)", fontSize: "clamp(52px,8vw,80px)", color: "#F1F0E5", fontWeight: 700, marginBottom: 16 }}
        >
          Into the Wild
        </h1>
        <p
          className="hero-rise-sm"
          style={{ animationDuration: "0.8s", animationDelay: "0.15s", fontFamily: "var(--font-cormorant)", fontSize: "clamp(22px,3vw,34px)", color: "#E8D5BC", fontWeight: 700, fontStyle: "italic", marginBottom: 28, marginTop: -6 }}
        >
          Ol Pejeta Conservancy, Kenya · <span style={{ whiteSpace: "nowrap" }}>Nov 28 – Dec 4, 2027</span>
        </p>
        <p
          className="hero-rise"
          style={{ animationDuration: "1s", animationDelay: "0.2s", fontFamily: "var(--font-dm-sans)", fontSize: "clamp(15px,1.5vw,18px)", color: "#F1F0E5", maxWidth: 760, margin: "48px auto 0", lineHeight: 1.6, fontWeight: 700, textAlign: "center", textWrap: "balance" }}
        >
          seven days on the savannah, the place on your bucket list you&apos;ll never forget.
        </p>
        <p
          className="hero-rise"
          style={{ animationDuration: "1s", animationDelay: "0.25s", fontFamily: "var(--font-dm-sans)", fontSize: 14, letterSpacing: "0.04em", color: "#E8D5BC", marginTop: 28 }}
        >
          $6,900 · all-inclusive{SOLD_NOTE && ` · ${SOLD_NOTE}`}
        </p>
        <PlanNote />
        <div className="hero-rise kenya-hero-btns" style={{ animationDuration: "1s", animationDelay: "0.3s", marginTop: 40, display: "flex", gap: 14, justifyContent: "center", alignItems: "center" }}>
          {/* STRIPE LINK: cottage - $1,000 deposit (same link as the rooms section) */}
          <a
            href="https://buy.stripe.com/aFa7sMdUc9RP2qK3iS0sU03"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", padding: "14px 36px", background: "rgba(195,158,136,0.85)", border: "1px solid #C39E88", color: "#2D2521", fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.04em", textDecoration: "none", fontWeight: 500, transition: "background 0.3s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#C39E88")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(195,158,136,0.85)")}
          >
            hold my spot — $1,000
          </a>
          <a
            href="#week"
            style={{ display: "inline-block", padding: "14px 36px", background: "rgba(45,37,33,0.35)", border: "1px solid #E8D5BC", color: "#F1F0E5", fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.04em", textDecoration: "none", fontWeight: 500, transition: "background 0.3s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(45,37,33,0.6)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(45,37,33,0.35)")}
          >
            see the week ↓
          </a>
        </div>
        <style>{`@media(max-width:560px){.kenya-hero-btns{flex-direction:column!important;align-items:stretch!important;max-width:300px;margin-left:auto;margin-right:auto}.kenya-hero-btns a{text-align:center}}`}</style>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "0.5px solid var(--color-border)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-headline)", fontWeight: 500 }}>
          {question}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          style={{ color: "var(--color-accent)", flexShrink: 0, marginLeft: 24, fontFamily: "var(--font-cormorant)", fontSize: 20, lineHeight: 1, display: "inline-block" }}
        >
          ↓
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ overflow: "hidden" }}
      >
        <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, paddingBottom: 24 }}>
          {answer}
        </div>
      </motion.div>
    </div>
  );
}

function ParallaxImage({ src, alt, height, objectPosition = "center", sizes = "100vw" }: { src: string; alt: string; height: string | number; objectPosition?: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <div ref={ref} style={{ position: "relative", height, overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: "-15%", y }}>
        <Image src={src} alt={alt} fill style={{ objectFit: "cover", objectPosition }} sizes={sizes} />
      </motion.div>
    </div>
  );
}

// Six questions, in this order (Nov 2026). Group fit, rooms, fitness, cost and
// the after-care now live in the page sections themselves.
// shared styles for the FAQ answers: short lists instead of long paragraphs
const faqList: React.CSSProperties = { listStyle: "disc", paddingLeft: 20, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 6 };
const faqLead: React.CSSProperties = { marginBottom: 8 };
const faqPara: React.CSSProperties = { marginBottom: 14 };

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "is it safe for a woman traveling on her own?",
    answer: (
      <div>
        <p style={faqLead}><strong>Nairobi</strong> is a big city, so treat it like one:</p>
        <ul style={faqList}>
          <li>stay at the hotel we recommend</li>
          <li>use cars the hotel arranges</li>
          <li>keep valuables out of sight</li>
        </ul>
        <p style={faqPara}><strong>Ol Pejeta</strong> is a different world: 90,000 acres of conservancy, and whenever you&apos;re out on the land you&apos;re with expert guides. <em>from the moment group transport leaves Nairobi, you&apos;re with us and the conservancy&apos;s guides the whole week.</em></p>
        <p style={faqLead}><strong>if anything goes wrong:</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>Ol Pejeta runs its own security and emergency response teams around the clock</li>
          <li>Nanyuki, the nearest town, has private hospital care within an hour of Ol Pejeta Safari Cottages</li>
          <li>we recommend travel insurance that includes <strong>medical evacuation</strong></li>
        </ul>
        <GuestQuote text="I felt nervous arriving to a new country but quickly was comforted by the intimate and beautiful environment… alongside the most amazing retreat leaders." name="Nicole" />
      </div>
    ),
  },
  {
    question: "how do I get there, and what if my flight is late?",
    answer: (
      <div>
        <TravelDays
          compact
          note={null}
          rows={[
            { kind: "arrive", label: "arrive", when: "Sun, Nov 28 · morning", detail: <>fly into <strong>Jomo Kenyatta International Airport (NBO)</strong>, Nairobi. group transport to Ol Pejeta picks you up at the airport, or at our Nairobi hotel if you come in the night before.</> },
            { kind: "leave", label: "leave", when: "Sat, Dec 4", detail: <>group transport back to <strong>NBO airport</strong> for your flight home.</> },
          ]}
        />
        <p style={faqPara}><strong>coming in the night before is optional.</strong> if you&apos;d like a slower start, we&apos;ll recommend a hotel in Nairobi where we stay together.</p>
        <p style={faqPara}><strong>group transfers run on Sunday, November 28 and Saturday, December 4</strong>, from NBO airport or our Nairobi hotel. coming early or staying on? those days are your own adventure, and we&apos;re happy to help you plan them.</p>
        <p style={faqPara}><strong>flight late?</strong> if you miss the morning departure, another safe, secure shuttle will bring you to Ol Pejeta, <strong>at no extra cost</strong>.</p>
      </div>
    ),
  },
  {
    question: "what do I need before I travel?",
    answer: (
      <div>
        <ul style={faqList}>
          <li><strong>passport</strong>: valid for at least 6 months beyond your travel dates.</li>
          <li><strong>Kenyan evisa</strong>: applied for online (around $50). we&apos;ll walk you through it.</li>
          <li><strong>yellow fever card</strong>: only if you&apos;ve recently been through certain countries, even on a layover. check with your doctor or airline.</li>
          <li><strong>travel insurance</strong>: not required, but we strongly recommend it (World Nomads or SafetyWing, typically $50–100).</li>
        </ul>
        <p style={faqPara}>the retreat is at high elevation with cool, dry air, so <strong>mosquitoes aren&apos;t a concern and malaria isn&apos;t a risk there.</strong></p>
        <p><em>you&apos;ll get a full pre-travel guide once you&apos;re booked.</em></p>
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
          <li>hold your spot with a <strong>$1,000 deposit</strong>, then pay the rest monthly</li>
        </ul>
        <p style={faqLead}><strong>your monthly payments depend on when you book:</strong></p>
        <ul style={faqList}>
          <WhilePlan is={["ten"]}><li><strong>by December 31, 2026:</strong>{" "}10 payments of $590, January to October 2027</li></WhilePlan>
          <WhilePlan is={["ten", "nine"]}><li><strong>in January 2027:</strong>{" "}9 payments of $656, February to October 2027</li></WhilePlan>
          <li><strong>in February 2027 or later:</strong>{" "}we&apos;ll split it evenly over the months that are left</li>
        </ul>
        <p style={faqPara}>the balance is due <strong>30 days before the retreat (October 29, 2027)</strong>.</p>
        <p style={faqPara}><strong>all payments are non-refundable</strong>, including the deposit.</p>
        <p style={faqLead}><strong>if your plans change</strong>, you can transfer your spot:</p>
        <ul style={faqList}>
          <li>to another woman, or</li>
          <li>to a future ASHA retreat within 12 months</li>
        </ul>
        <p style={faqPara}>up to <strong>4 months before the retreat starts</strong>. just email us.</p>
        <p><em>we strongly recommend travel insurance to protect your trip.</em></p>
      </div>
    ),
  },
  {
    question: "is it really all-inclusive?",
    answer: (
      <div>
        <p style={faqPara}><strong>yes. once we leave Nairobi together on November 28, you won&apos;t open your wallet.</strong> your cottage, all your meals and beverages, transport to and from Nairobi, daily safari drives, conservancy fees, the rhino sanctuary, Spinners and Weavers, the cooking class, and every workshop, ceremony and circle are covered.</p>
        <p style={faqLead}><strong>not included:</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>your flight to and from Nairobi</li>
          <li>a hotel night in Nairobi, if you choose to come in early <em>(we&apos;ll recommend one)</em></li>
          <li>your Kenya visa <em>(around $50 USD)</em> and travel insurance</li>
          <li>tips for the local team, and souvenirs</li>
        </ul>
      </div>
    ),
  },
  {
    question: "I'm in the middle of something hard right now. is this the right time?",
    answer: (
      <div>
        <p style={faqPara}><strong>usually, yes.</strong> most women don&apos;t come to us after they&apos;ve healed. they come while they&apos;re still in it.</p>
        <p><em>you don&apos;t need to arrive with anything figured out.</em></p>
      </div>
    ),
  },
  {
    question: "I've never done a retreat, and opening up is new to me. will I fit in?",
    answer: (
      <div>
        <p style={faqPara}>most women who come haven&apos;t done one either. <strong>nothing here is mandatory:</strong> some women go deep on day one, others watch for a day or two first, <em>and both are welcome.</em></p>
        <p style={faqLead}><strong>you don&apos;t need to be especially fit, either.</strong></p>
        <ul style={{ ...faqList, marginBottom: 0 }}>
          <li>most of the week happens in safari vehicles, on the verandah and in circle</li>
          <li>the movement is yoga and gentle practice</li>
          <li>Ol Pejeta is at high elevation, so go easy on the first day</li>
        </ul>
        <GuestQuote text="Each woman was able to dial up or dial down her healing experience depending on what she needed." name="Nicole" />
      </div>
    ),
  },
];

/* ---------- back half, consolidated (Nov 2026) ----------
   proof → the cottage (+ booking steps) → meet us (+ videos + call)
   → questions → closing, plus a sticky booking bar on phones. */


const bookingSteps = [
  { title: "reserve your spot", body: "pay in full, or hold your spot with a $1,000 deposit." },
  { title: "you hear from us", body: "Ashley and Shannon reach out personally, ask about dietary needs, send your pre-travel guide, and invite you to the zoom where you'll meet the group." },
  { title: "we meet you in Nairobi", body: "on the morning of Nov 28, group transport to Ol Pejeta picks you up at NBO airport or our Nairobi hotel. everything after that is included, and we're with you all week." },
  { title: "after you're home", body: "your retreat gets its own group chat, and we hold a follow-up zoom once everyone's back." },
];

function BookingSteps() {
  return (
    <ol className="kenya-steps" style={{ listStyle: "none", padding: 0, margin: "48px auto 0", maxWidth: 1100, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
      {bookingSteps.map((st, i) => (
        <li key={st.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: "50%", border: "1px solid var(--color-accent)", color: "var(--color-accent)", fontFamily: "var(--font-cormorant)", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
          <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13.5, lineHeight: 1.6, color: "var(--color-text-body)" }}>
            <strong style={{ display: "block", color: "var(--color-text-headline)", fontSize: 14.5, fontWeight: 600 }}>{st.title}</strong>
            {st.body}
          </span>
        </li>
      ))}
      <style>{`@media(max-width:980px){.kenya-steps{grid-template-columns:1fr 1fr!important;max-width:640px!important}}@media(max-width:760px){.kenya-steps{grid-template-columns:1fr!important;max-width:440px!important}}`}</style>
    </ol>
  );
}

const guideIntros = [
  { name: "Ashley", photo: "/images/Ashley (new).JPG", role: "sound healer & reiki practitioner", line: "she helps your body do what it's been holding off on: exhale.", clip: "Ashley women on the fence.MOV" },
  { name: "Shannon", photo: "/images/Shannon (new).JPG", role: "somatic guide & circle facilitator", line: "she holds space for women to come back to themselves, with softness, strength and soul.", clip: "Shannon to the women.MOV" },
];

/* still deciding: same shape as the Casa Amor card, in Kenya's colours */
function KenyaStillDeciding() {
  const link: React.CSSProperties = { color: "var(--color-accent)", fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" };
  const row: React.CSSProperties = { fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, padding: "12px 0", borderTop: "1px dashed var(--color-border)" };
  return (
    <FadeIn>
      <div style={{ maxWidth: 520, margin: "64px auto 0", textAlign: "center", background: "var(--color-bg-page)", borderRadius: 24, padding: "28px 28px 20px", boxShadow: "0 0 0 1px var(--color-border), 0 14px 34px rgba(74,63,53,0.08)" }}>
        <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 500, fontSize: "clamp(30px,4vw,38px)", color: "var(--color-text-headline)", lineHeight: 1.1, marginBottom: 8 }}>still deciding?</p>
        <p style={{ ...row, marginTop: 10 }}><strong>look back</strong> through <a href="#week" style={link}>the week</a> and <a href="#stories" style={link}>what the women said</a></p>
        <p style={row}><strong>book a call, ask us anything, or hear it from someone who&apos;s been</strong><br /><a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" style={link}>book a call →</a> <span aria-hidden="true">·</span> <Link href="/contact?retreat=Kenya#send" style={link}>email us →</Link></p>
      </div>
    </FadeIn>
  );
}

function MeetSection() {
  return (
    <section id="meet" style={{ background: "var(--color-bg-surface)", padding: "88px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <p className="eyebrow-accent" style={{ marginBottom: 14 }}>who&apos;s holding the space</p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 40 }}>
            meet Shannon &amp; Ashley
          </h2>
        </FadeIn>
        <div className="kenya-guides" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {guideIntros.map((g, i) => (
            <FadeIn key={g.name} delay={i * 0.1}>
              <div style={{ display: "flex", alignItems: "center", gap: 22, textAlign: "left" }}>
                <div className="kenya-guide-video" style={{ width: 190, flexShrink: 0, borderRadius: 14, boxShadow: "0 0 0 4px #fff, 0 0 0 5px var(--color-accent)" }}>
                  <ClipPlayer clip={{ file: g.clip }} isVertical labelTone="dark" />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-heading)", fontSize: 24, color: "var(--color-text-headline)", fontWeight: 700 }}>{g.name}</p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 8, lineHeight: 1.5 }}>{g.role}</p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.6, color: "var(--color-text-body)", marginBottom: 14 }}>{g.line}</p>
                  <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 600, fontSize: 18, lineHeight: 1.3, color: "var(--color-accent)" }}>press play: her note to the woman on the fence</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <KenyaStillDeciding />
      <style>{`@media(max-width:860px){.kenya-guides{grid-template-columns:1fr!important;gap:36px!important;max-width:480px;margin-left:auto;margin-right:auto}}@media(max-width:420px){.kenya-guide-video{width:140px!important}}`}</style>
    </section>
  );
}

/** Phones only: slides up once she scrolls past the hero. */
function StickyBookBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // hidden past the hero's first screen, and while the booking card's own buttons are on screen
    const onScroll = () => {
      const card = document.querySelector(".cottage-card")?.getBoundingClientRect();
      const cardInView = !!card && card.top < window.innerHeight && card.bottom > 0;
      setShow(window.scrollY > window.innerHeight * 0.8 && !cardInView);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pill: React.CSSProperties = { flex: 1, padding: "11px 10px", borderRadius: 999, fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 600, textAlign: "center", textDecoration: "none" };
  return (
    <div className="kenya-sticky" aria-hidden={!show} style={{ position: "fixed", left: 12, right: 84, bottom: 14, zIndex: 90, display: "none", gap: 8, padding: 6, borderRadius: 999, background: "rgba(45,37,33,0.94)", backdropFilter: "blur(8px)", boxShadow: "0 8px 24px rgba(0,0,0,0.25)", transform: show ? "translateY(0)" : "translateY(140%)", transition: "transform 0.35s ease" }}>
      <a href="#rooms" tabIndex={show ? 0 : -1} style={{ ...pill, background: "var(--color-accent)", color: "#FFFCF5" }}>reserve</a>
      <style>{`@media (max-width: 760px) { .kenya-sticky { display: flex !important; } }`}</style>
    </div>
  );
}

export default function KenyaPage() {
  return (
    <main>
      {/* SECTION 1 — HERO */}
      <KenyaHero />

      {/* SECTION 2 — INVITATION */}
      <section id="invitation" style={{ background: "var(--color-bg-page)", padding: "80px 32px" }}>
        <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center", fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", lineHeight: 1.7 }}>
          <StaggerBlock>
            <StaggerChild>
              <p style={{ marginBottom: 28 }}>
                <strong>you&apos;ve been the one holding it together for so long, you don&apos;t remember what it feels like to put it down.</strong>
              </p>
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 40 }}>
                so you plan. you prepare. you stay one step ahead.<br />
                <em>and it works.</em> <strong>until it doesn&apos;t.</strong><br />
                until you&apos;re <strong>exhausted by your own competence.</strong>
              </p>
            </StaggerChild>

            <StaggerChild>
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "0 0 40px" }}>
                <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
                <span style={{ color: "#A67C52", fontSize: 14 }}>✦</span>
                <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
              </div>
            </StaggerChild>

            <StaggerChild>
              <p style={{ marginBottom: 28 }}>
                <strong>kenya doesn&apos;t care about your plans.</strong>
                <br /><br />
                the lion moves when she wants to move.<br />
                the sun sets and still rises.
              </p>
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 28 }}>
                no inbox. no algorithm.<br />
                just <strong>90,000 acres of open savannah</strong> and you, standing in the middle of it.
                <br /><br />
                <em>the need to manage loosens, maybe for the first time in years.</em>
              </p>
            </StaggerChild>
            <StaggerChild>
              <p style={{ marginBottom: 0 }}>
                <strong>present. free. awake.</strong><br />
                and once you feel it, <em>you can&apos;t unfeel it.</em>
              </p>
            </StaggerChild>
          </StaggerBlock>
        </div>
      </section>

      {/* SECTION 2b — HOW WE CALL HER HOME */}
      <CallHerHome
        intro={
          <>
            movement, open sky, ceremony, and the kind of land that puts everything back in
            proportion.
          </>
        }
        steps={[
          {
            img: "/images/5.png",
            title: "step into your body, fully",
            body: (
              <>
                through yoga, somatic practice, and movement that wakes up what went quiet. your
                body knows how to feel alive — it just needs permission and space.
              </>
            ),
            practices: "yoga with the plains in view · somatic practice · daily movement",
          },
          {
            img: "/images/Tanzania.jpeg",
            title: "let the land be your mirror",
            body: (
              <>
                sunrise safari drives through open plains. golden hour with lion trackers
                who&apos;ve walked this land their whole lives. <em>wildlife that doesn&apos;t
                perform or pretend — it just exists, fully, without apology.</em> something about
                watching that makes you want to do the same.
              </>
            ),
            practices: "sunrise game drives · lion trackers · golden hour · open plains",
          },
          {
            img: "/images/Becoming Her candles.JPG",
            title: "go underneath the surface",
            body: (
              <>
                sound healing and reiki. women&apos;s circles held under open sky. ceremony that
                reaches the layer the everyday world never touches — making space for the part of
                you that&apos;s been waiting to be seen and heard.
              </>
            ),
            practices: "sound healing · reiki · circles under open sky · ceremony",
          },
          {
            img: "/images/group hug.jpg",
            title: "let yourself be found by each other",
            body: (
              <>
                you will arrive not knowing anyone. by day three, these women will know things
                about you that your oldest friends don&apos;t. <em>that&apos;s not an accident.</em>{" "}
                that&apos;s what happens when you take the performance away and{" "}
                <strong>just let yourself be seen.</strong>
              </>
            ),
            practices: "shared tents · long dinners · fireside · ten women, no more",
          },
        ]}
      />

      {/* SECTION 3b — WILDLIFE MOSAIC */}
      <section style={{ background: "#1E1612", padding: "64px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(20px,2.5vw,28px)", color: "#BAAB92", textAlign: "center", fontStyle: "italic", marginBottom: 40 }}>
              a glimpse of what&apos;s waiting
            </p>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gridTemplateRows: "280px 280px", gap: 8 }} className="mosaic-grid">
            {/* Top left */}
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 4 }}>
              <Image src="/images/Luxury safari vehicles built for comfort_.jpeg" alt="Safari vehicle on the plains" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="30vw" />
            </div>
            {/* Large middle — spans 2 rows */}
            <div style={{ position: "relative", gridRow: "span 2", overflow: "hidden", borderRadius: 4 }}>
              <Image src="/images/elephant 3.jpeg" alt="Elephant" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="40vw" />
            </div>
            {/* Top right */}
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 4 }}>
              <Image src="/images/leopard 3.png" alt="Leopard" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="30vw" />
            </div>
            {/* Bottom left */}
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 4 }}>
              <Image src="/images/lion 1.jpeg" alt="Lion" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="30vw" />
            </div>
            {/* Bottom right */}
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 4 }}>
              <Image src="/images/rhino.png" alt="Rhino" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="30vw" />
            </div>
          </div>
          <style>{`@media(max-width:768px){.mosaic-grid{grid-template-columns:1fr 1fr!important;grid-template-rows:200px 200px 200px!important}.mosaic-grid>div:first-child{grid-row:span 1!important}}`}</style>
        </div>
      </section>


      {/* SECTION 3 — WHERE WE'RE STAYING */}
      <section style={{ background: "var(--color-bg-surface)", padding: "80px 48px" }} className="stay-section">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "stretch", maxWidth: 1180, margin: "0 auto" }} className="stay-grid">
          {/* Desktop: the video matches the height of the text beside it (no photo
              under the text any more). Phone: back to a 4/5 box above the text. */}
          <div className="stay-video" style={{ position: "relative", borderRadius: 8, overflow: "hidden", minHeight: 420 }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% center", display: "block", position: "absolute", inset: 0 }}
            >
              {/* Phones get a 720p, ~1.4 MB cut */}
              <source src="/videos/Ol Pejeta Sizzle Reel mobile.mp4" type="video/mp4" media="(max-width: 768px)" />
              <source src="/videos/Ol Pejeta Sizzle Reel.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="stay-copy" style={{ maxWidth: 512, display: "flex", flexDirection: "column", justifyContent: "center", gap: 32 }}>
            <div>
              <FadeIn><p className="eyebrow-accent" style={{ marginBottom: 16, fontWeight: 700 }}>OL PEJETA CONSERVANCY</p></FadeIn>
              <FadeIn delay={0.1}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 24 }}>
                  wild outside. held inside.
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, display: "flex", flexDirection: "column", gap: 20 }}>
                  <p>
                    picture <strong>90,000 acres</strong> at the base of <strong>Mount Kenya</strong>. open plains, acacia woodlands, <em>the big 5 roaming outside your door</em>, and night skies that make the rest of the world feel very far away.
                  </p>
                  <p>
                    <strong>Ol Pejeta</strong> is one of the most extraordinary places on earth — <em>the largest black rhino sanctuary in East Africa</em>, with an active program bringing the white rhino population back. food sourced locally, staff genuinely cared for, animals looked after the way they should be.
                  </p>
                  <p>
                    <strong>your money goes somewhere that matters here.</strong> <em>this is conservation done right.</em>
                  </p>
                  <p>
                    inside the conservancy, <strong>Ol Pejeta Safari Cottages</strong> has been recognized as one of the{" "}
                    <span style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>top 10% of hotels in the world</span>{" "}
                    by TripAdvisor — and you&apos;ll understand why the moment you arrive.
                  </p>
                </div>
              </FadeIn>
            </div>
            <style>{`@media(max-width:768px){.stay-section{padding:60px 16px!important}.stay-copy{width:100%!important;max-width:100%!important}}`}</style>
          </div>
        </div>
        <style>{`@media(max-width:768px){.stay-grid{grid-template-columns:1fr!important}.stay-video{margin:0 auto;width:100%;aspect-ratio:4/5;min-height:0!important}.stay-copy{margin:0 auto;width:100%;padding:24px 0;text-align:center}.stay-copy p,.stay-copy h2,.stay-copy div,.stay-copy span{text-align:center}.stay-copy h2{font-size:26px!important;white-space:nowrap}}`}</style>
      </section>

      {/* SECTION 4 — ARC OF THE WEEK (hero "see the week" scrolls here) */}
      <section id="week" style={{ background: "var(--color-bg-page)", padding: "80px 32px 64px", scrollMarginTop: 72 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 12 }}>
              the arc of the week
            </h2>
          </FadeIn>
          <div style={{ height: 36 }} />
          <FadeIn>
            <WeekList />
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, fontStyle: "italic", color: "var(--color-text-body)", textAlign: "center", marginTop: 28 }}>
              the shape of the week, from landing softly to the closing fire. the exact flow is built around the group.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 4a — A TYPICAL DAY */}
      <TypicalDay />

      {/* SECTION 4b — PHOTO GALLERY STRIP */}
      {/* phones: a swipeable row, one photo at a time, instead of three thin slices */}
      <div className="kenya-strip" aria-label="photos from the retreat" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", height: 440 }}>
        {[
          { src: "/images/lion 2.jpeg", alt: "Lion", pos: "center" },
          { src: "/images/Untitled design.png", alt: "Into the Wild", pos: "center" },
          { src: "/images/IMG_3437.JPG", alt: "Group on safari jeep", pos: "50% 40%" },
        ].map((img) => (
          <motion.div
            key={img.src}
            className="kenya-strip-photo"
            style={{ position: "relative", overflow: "hidden" }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover", objectPosition: img.pos, transition: "transform 0.6s ease" }} sizes="(max-width: 640px) 86vw, 33vw" />
          </motion.div>
        ))}
        <style>{`@media(max-width:640px){.kenya-strip{grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:86%;gap:6px;height:420px!important;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;padding:0 16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.kenya-strip::-webkit-scrollbar{display:none}.kenya-strip-photo{scroll-snap-align:start;border-radius:4px}}`}</style>
      </div>

      {/* SECTION 4c — THE POEM, its own pause after the photos */}
      <section style={{ background: "var(--color-bg-page)", padding: "88px 32px" }}>
        <FadeIn delay={0.15}>
          <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: 20 }}>
            <p>
              <strong>Into the Wild gives you back what the noise took.</strong>
            </p>
            <p>
              <em>the knowing.</em><br />
              <em>the presence.</em><br />
              <em>the feeling that life is supposed<br />to feel wild and free.</em>
            </p>
            <p>
              you take that home.<br />
              into the chaos, the routine,<br />
              the world that will be exactly<br />
              as you left it.
            </p>
            <p>
              <strong>except you won&apos;t be.</strong>
            </p>
          </div>
        </FadeIn>
        </section>

      {/* SECTION 5 — WHAT'S INCLUDED */}
      <section style={{ position: "relative", padding: "80px 32px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Image src="/images/elephant 1.jpeg" alt="An elephant on the savanna at Ol Pejeta Conservancy, Kenya" fill style={{ objectFit: "cover", objectPosition: "center 100%" }} sizes="100vw" />
          <div style={{ position: "absolute", inset: 0, background: "rgba(245,241,230,0.92)" }} />
        </div>
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SplitHeadline
            text="what's taken care of"
            as="h2"
            style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 16 }}
          />
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 16, color: "var(--color-text-body)", lineHeight: 1.7, textAlign: "center", maxWidth: 560, margin: "0 auto 56px" }}>
            this is an <strong>all-inclusive</strong>{" "}week. once we leave Nairobi together on Nov 28, there&apos;s nothing to book, pay for or plan.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }} className="included-grid">
            <FadeIn>
              <div>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-accent)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>included</p>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13.5, fontStyle: "italic", color: "var(--color-text-body)", lineHeight: 1.7, marginBottom: 20 }}>it&apos;s a safari as well as a retreat: game drives every day, conservancy fees that go back into Ol Pejeta&apos;s conservation work, and private transport from Nairobi are all covered.</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {([
                    <><strong>7 days / 6 nights</strong> at <strong>Ol Pejeta Safari Cottages</strong>, inside <em>Ol Pejeta Conservancy</em></>,
                    <>private ground transport <strong>from Nairobi on Nov 28</strong> and <strong>back to NBO airport on Dec 4</strong></>,
                    <>all <strong>fresh, locally sourced</strong> chef-prepared meals and beverages</>,
                    <><strong>daily sunrise and sunset safari drives</strong> with expert guides</>,
                    <>yoga, meditation, and journaling <em>overlooking the safari plains</em></>,
                    <><strong>workshops, ceremonies, and guided women&apos;s circles</strong></>,
                    <>visit to the <strong>Northern White Rhino Sanctuary</strong></>,
                    <>visit to <strong>Spinners and Weavers</strong></>,
                    <><strong>traditional Kenyan cooking class</strong> with our hosts</>,
                    <><em>unforgettable wildlife encounters</em> in their natural habitat</>,
                  ] as React.ReactNode[]).map((item, i) => (
                    <li key={i} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.7 , display: "flex", gap: 12}}><ListIcon kind="included" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 24, fontWeight: 700 }}>not included</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {([
                    <><strong>flights</strong> to/from Nairobi, Kenya</>,
                    <>a hotel night in Nairobi if you come in early, and your ride there from the airport <em>(optional. we&apos;ll recommend one where we stay together)</em></>,
                    <><strong>travel insurance</strong> <em>(recommended)</em></>,
                    <>souvenirs</>,
                    <><strong>Kenya visa</strong> <em>(around $50 USD)</em></>,
                    <><strong>gratuities</strong> for local staff + guides <em>(suggested $100–$200 total — goes a long way)</em></>,
                  ] as React.ReactNode[]).map((item, i) => (
                    <li key={i} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.7, opacity: 0.7 , display: "flex", gap: 12}}><ListIcon kind="excluded" /><span>{item}</span></li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
        <style>{`@media(max-width:640px){.included-grid{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* SECTION 6 — TESTIMONIALS (shared with the home page) */}
      <InTheirWords heading="women who came back different" compact oneLineOnPhones id="stories" clips={["rebecca", "kimberley", "christina"]} />

      {/* SECTION 9 — THE ROOMS */}
      {/* full-bleed opener: the cottage verandah at dawn */}
      <div id="rooms" style={{ position: "relative", height: "min(78vh, 680px)", minHeight: 420, overflow: "hidden", background: "#2D2521" }}>
        <ParallaxImage src="/images/ol_pejeta_safari_cottages_mbili_view.jpg" alt="two women in robes with morning coffee on the cottage verandah, looking out over the conservancy" height="100%" objectPosition="center 50%" sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(45,37,33,0.15) 30%, rgba(45,37,33,0.75))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, textAlign: "center", padding: "0 24px" }}>
          <FadeIn>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#E8D5BC", marginBottom: 14 }}>where you&apos;ll wake up</p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px,6vw,68px)", color: "#F1F0E5", fontWeight: 700, lineHeight: 1.05, textShadow: "0 2px 24px rgba(0,0,0,0.35)" }}>
              your home in the wild
            </h2>
          </FadeIn>
        </div>
      </div>

      <section style={{ background: "#FFFCF5", padding: "80px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* intro: copy beside the photo of the two of us at the tents */}
          <div className="rooms-intro" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center", maxWidth: 980, margin: "0 auto 72px" }}>
            <FadeIn>
              <div>
                <p style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(24px,3vw,32px)", lineHeight: 1.3, color: "var(--color-text-headline)", marginBottom: 20 }}>
                  canvas walls, a wraparound verandah, and the plains waking up outside your door.
                </p>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6, marginBottom: 14 }}>
                  <em>while solo occupancy is not available due to limited capacity, every cottage is beautifully designed and thoughtfully appointed.</em>
                </p>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.6 }}>
                  <strong>book with a friend</strong> or be paired with a like-minded woman in your group.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 8, overflow: "hidden", transform: "rotate(1.5deg)", boxShadow: "0 18px 40px rgba(74,63,53,0.18)", border: "8px solid #fff" }}>
                <Image src="/images/kenya-women-tent.JPG" alt="Shannon Tomascak and Ashley Scully at their safari tent" fill style={{ objectFit: "cover", objectPosition: "center" }} sizes="(max-width: 860px) 90vw, 420px" />
              </div>
            </FadeIn>
          </div>

          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            {/* The cottage — single option, laid out horizontally */}
            <FadeIn>
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(74,63,53,0.12)" }}
                transition={{ duration: 0.3 }}
                style={{
                  background: "var(--color-bg-card)",
                  border: "0.5px solid var(--color-border)",
                  borderRadius: 8,
                  padding: 40,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 40,
                  alignItems: "stretch",
                }}
                className="cottage-card"
              >
                {/* Left — images */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1.7fr 1fr", gap: 6, borderRadius: 6, overflow: "hidden", height: "100%", minHeight: 460 }}>
                  <div style={{ position: "relative", gridColumn: "1 / 3" }}>
                    <Image src="/images/two bedroom cottage lounge 2.jpg" alt="Cottage lounge" fill style={{ objectFit: "cover" }} sizes="500px" />
                  </div>
                  <div style={{ position: "relative" }}>
                    <Image src="/images/two bedroom cottage.jpg" alt="Cottage bedroom" fill style={{ objectFit: "cover" }} sizes="250px" />
                  </div>
                  <div style={{ position: "relative" }}>
                    <Image src="/images/two bedroom cottage lounge.jpg" alt="Cottage verandah" fill style={{ objectFit: "cover" }} sizes="250px" />
                  </div>
                </div>

                {/* Right — details */}
                <div style={{ display: "flex", flexDirection: "column", paddingTop: 12 }}>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 34, color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 10, lineHeight: 1.1 }}>the cottage</h3>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "color-mix(in srgb, var(--color-accent) 70%, #2D2521)", fontWeight: 600, marginBottom: 18 }}>
                    two bedrooms · two women per room · your own bed
                  </p>
                  {/* three short points instead of two paragraphs */}
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      <><strong>your room:</strong> shared with one other woman, <em>each of you in your own bed</em></>,
                      <><strong>your cottage:</strong> four women, with a living area, dining room and verandah along its full length</>,
                      <><strong>your roommate:</strong> come with a friend, or we&apos;ll pair you from your booking form. <em>we all meet on zoom before the retreat.</em></>,
                    ].map((line, i) => (
                      <li key={i} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "var(--color-text-body)", lineHeight: 1.6, display: "flex", gap: 10 }}>
                        <span aria-hidden="true" style={{ color: "var(--color-accent)", flexShrink: 0 }}>✦</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginBottom: 28 }}>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: "color-mix(in srgb, var(--color-accent) 70%, #2D2521)", letterSpacing: "0.07em", textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>all cottages include</p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                      {[
                        { text: "ensuite bathrooms with walk-in showers", icon: Shower },
                        { text: "hot and cold running water", icon: Drop },
                        { text: "bathroom utilities — shampoo, conditioner, and fabric detergent", icon: Sparkle },
                        { text: "drinking water and water bottles", icon: Jar },
                        { text: "solar powered electricity to charge your devices", icon: PlugCharging },
                        { text: "basic wifi", icon: WifiMedium },
                        { text: "access to viewing decks for private bush meals", icon: Binoculars },
                      ].map((item, i) => (
                        <li key={i} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)", lineHeight: 1.6, display: "flex", gap: 10 }}><ListIcon icon={item.icon} /><span>{item.text}</span></li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "0.5px solid var(--color-border)" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
                      <p style={{ fontFamily: "var(--font-cormorant)", fontSize: 40, color: "var(--color-accent)", fontWeight: 400 }}>$6,900</p>
                      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)" }}>per person · shared room · all-inclusive</p>
                    </div>
                    <PlanTable />
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12.5, fontStyle: "italic", color: "var(--color-text-body)", marginBottom: 20 }}>everything but your flight and a few small extras</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }} className="cottage-buttons">
                      {/* STRIPE LINK: cottage - pay in full */}
                      <a href="https://buy.stripe.com/3cIaEY03mfc9d5o4mW0sU02" target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "14px 20px", background: "var(--color-accent)", border: "1px solid var(--color-accent)", color: "#FFFCF5", fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.04em", textDecoration: "none", textAlign: "center", transition: "opacity 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")} onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}>
                        pay in full →
                      </a>
                      {/* STRIPE LINK: cottage - $1,000 deposit */}
                      <a href="https://buy.stripe.com/aFa7sMdUc9RP2qK3iS0sU03" target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", boxSizing: "border-box", padding: "14px 20px", border: "1px solid var(--color-accent)", color: "var(--color-accent)", fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: "0.04em", textDecoration: "none", textAlign: "center", transition: "background 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.background = "color-mix(in srgb, var(--color-accent) 10%, transparent)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                        reserve with $1,000 deposit →
                      </a>
                    </div>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, lineHeight: 1.5, color: "var(--color-text-body)", textAlign: "center", marginTop: 14, fontStyle: "italic" }}>all payments are non-refundable<br />balance due 30 days prior to the retreat</p>
                    <GuestQuote text="It felt scary yet right, so I just booked." name="Jacqueline" accent="color-mix(in srgb, var(--color-accent) 70%, #2D2521)" style={{ margin: "24px 0 0" }} />
                  </div>
                </div>
              </motion.div>
            </FadeIn>
            <BookingSteps />
          </div>
        </div>
        <style>{`@media(max-width:860px){.rooms-intro{grid-template-columns:1fr!important;gap:36px!important}}@media(max-width:860px){.cottage-card{grid-template-columns:1fr!important;gap:28px!important;padding:28px!important}} @media(max-width:640px){.mobile-break{display:block}}`}</style>
      </section>

      {/* MEET US + VIDEOS + STILL DECIDING */}
      <MeetSection />

      {/* SECTION 8 — FAQ */}
      <section style={{ background: "#F5F1E6", padding: "0 32px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* hairline divider: separates the meet-us call from the questions (same background) */}
          <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 520, margin: "0 auto 72px" }}>
            <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
            <span style={{ color: "#A67C52", fontSize: 14 }}>✦</span>
            <div style={{ flex: 1, height: "0.5px", background: "#D4C8AA" }} />
          </div>
          <FadeIn>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: "var(--color-accent)", letterSpacing: "0.12em", textTransform: "uppercase", textAlign: "center", marginBottom: 16 }}>everything you need to know</p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", textAlign: "center", fontWeight: 700, marginBottom: 56 }}>
              questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ borderTop: "0.5px solid var(--color-border)" }}>
              <FaqJsonLd faqs={faqs} />
              {faqs.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </FadeIn>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", textAlign: "center", marginTop: 36 }}>
            still wondering about something?{" "}
            <Link href="/contact?retreat=Kenya#send" style={{ color: "var(--color-accent)", fontWeight: 600, textDecoration: "none" }}>ask us here →</Link>
          </p>
        </div>
      </section>

      {/* SECTION 10 — CLOSING CTA */}
      <section style={{ position: "relative", padding: "140px 32px", background: "#2D2521", textAlign: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <ParallaxImage src="/images/kenya-dinner.JPG" alt="Candlelit dinner on the safari plains" height="100%" objectPosition="center" sizes="100vw" />
          <div style={{ position: "absolute", inset: 0, background: "rgba(30,22,18,0.65)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <FadeIn>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(20px,3vw,32px)", color: "#F1F0E5", fontWeight: 700, marginBottom: 40, whiteSpace: "nowrap" }}>
              something is calling you <em>here</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 17, color: "#BAAB92", maxWidth: 480, margin: "0 auto 40px" }}>
              ten women.<br />seven days.<br />one place that changes everything.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <a href="#rooms" style={{ display: "inline-block", padding: "12px 32px", background: "#C39E88", color: "#2D2521", fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textDecoration: "none", transition: "background 0.3s ease" }} onMouseEnter={(e) => (e.currentTarget.style.background = "#b08d78")} onMouseLeave={(e) => (e.currentTarget.style.background = "#C39E88")}>
                reserve my spot →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
      <StickyBookBar />
    </main>
  );
}
