"use client";

// One-woman testimonial clips: a row of vertical videos, each a still frame
// until tapped. Tapping plays it with sound and pauses whichever was playing.
// Home shows all three under the mashup (via InTheirWords); Kenya and Spain
// show all three too (rebecca, kimberley, christina), before their rooms.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

// Videos live in Cloudflare R2 (see AGENTS.md). In dev they're read from
// public/videos so new clips can be previewed before they are uploaded.
const R2_BASE = "https://pub-2741403aca194491b445876d4a738ef8.r2.dev/videos/";
const VIDEO_BASE = process.env.NODE_ENV === "development" ? "/videos/" : R2_BASE;

export const testimonialClips = [
  {
    id: "rebecca",
    name: "rebecca",
    retreat: "mexico 2026",
    file: "Rebecca Mexico.mp4",
    poster: "/images/testimonial-poster-rebecca.jpg",
    quote: "I'm very introverted, but in this environment I was completely able to open up.",
  },
  {
    id: "christina",
    name: "christina",
    retreat: "morocco 2026",
    file: "Christina Morocco.mp4",
    poster: "/images/testimonial-poster-christina.jpg",
    quote: "A true sisterhood, which I've never experienced before.",
  },
  {
    id: "kimberley",
    name: "kimberley",
    retreat: "mexico 2026",
    file: "Kimberley Mexico.mp4",
    poster: "/images/testimonial-poster-kimberley.jpg",
    quote: "It was a time to check in with myself.",
  },
] as const;

export type TestimonialClipId = (typeof testimonialClips)[number]["id"];
type ClipData = (typeof testimonialClips)[number];

const tones = {
  // on the dark InTheirWords band
  dark: { quote: "#E8D5BC", name: "#C5AA9B", radius: 8 },
  // on cream (Spain)
  light: { quote: "var(--color-text-headline)", name: "var(--color-accent)", radius: 18 },
} as const;

function ClipTile({
  clip,
  active,
  onActivate,
  onDeactivate,
  tone,
  nameColor,
}: {
  clip: ClipData;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  tone: keyof typeof tones;
  nameColor?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const t = tones[tone];

  // another clip started: stop this one and put the still frame back
  useEffect(() => {
    const v = ref.current;
    if (!v || active) return;
    v.pause();
    if (v.readyState > 0) v.currentTime = 0;
  }, [active]);

  // sound has to start inside the tap itself (iOS refuses it later)
  const play = () => {
    const v = ref.current;
    if (v) {
      v.muted = false;
      v.play().catch(() => {});
    }
    onActivate();
  };

  return (
    <figure className="tclip" style={{ margin: 0 }}>
      <div style={{ position: "relative", aspectRatio: "9 / 16", borderRadius: t.radius, overflow: "hidden", background: "#3A302A" }}>
        {/* preload="none": nothing downloads until she taps */}
        <video
          ref={ref}
          src={VIDEO_BASE + encodeURIComponent(clip.file)}
          playsInline
          preload="none"
          controls={active}
          onEnded={onDeactivate}
          aria-label={`${clip.name}, ${clip.retreat}`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {!active && (
          <button
            type="button"
            onClick={play}
            aria-label={`play ${clip.name}'s story with sound`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none", padding: 0, background: "none", cursor: "pointer" }}
          >
            <Image src={clip.poster} alt="" fill loading="lazy" sizes="(max-width: 640px) 70vw, 280px" style={{ objectFit: "cover" }} />
            <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 22, background: "linear-gradient(to top, rgba(45,37,33,0.55), rgba(45,37,33,0) 45%)" }}>
              <span style={{ padding: "8px 16px", borderRadius: 999, background: "rgba(255,252,245,0.92)", color: "#2D2521", fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 600, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
                ▶ hear her story
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption style={{ marginTop: 16, textAlign: "center" }}>
        <blockquote style={{ margin: 0, fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 19, lineHeight: 1.35, color: t.quote, textWrap: "balance" }}>
          &ldquo;{clip.quote}&rdquo;
        </blockquote>
        <p style={{ marginTop: 10, fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: nameColor ?? t.name }}>
          {clip.name} · {clip.retreat}
        </p>
      </figcaption>
    </figure>
  );
}

export default function TestimonialClips({
  ids = testimonialClips.map((c) => c.id),
  tone = "dark",
  nameColor,
  style,
}: {
  /** which clips, in order; defaults to all three */
  ids?: TestimonialClipId[];
  tone?: keyof typeof tones;
  /** override the name/retreat line colour (Spain uses its pink) */
  nameColor?: string;
  style?: React.CSSProperties;
}) {
  const [playing, setPlaying] = useState<string | null>(null);
  const clips = ids.map((id) => testimonialClips.find((c) => c.id === id)!);

  return (
    <FadeIn>
      <div className="tclips" data-count={clips.length} style={style}>
        {clips.map((clip) => (
          <ClipTile
            key={clip.id}
            clip={clip}
            tone={tone}
            nameColor={nameColor}
            active={playing === clip.id}
            onActivate={() => setPlaying(clip.id)}
            onDeactivate={() => setPlaying((p) => (p === clip.id ? null : p))}
          />
        ))}
      </div>
      <style>{`
        .tclips { display: grid; gap: 28px; margin: 0 auto; }
        .tclips[data-count="3"] { grid-template-columns: repeat(3, 1fr); max-width: 860px; }
        .tclips[data-count="2"] { grid-template-columns: repeat(2, 1fr); max-width: 580px; }
        /* phones: one swipeable row, the next clip peeking in from the right */
        @media (max-width: 640px) {
          .tclips[data-count] {
            display: flex; gap: 16px; max-width: none;
            overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
            margin: 0 -32px; padding: 0 32px 4px; scroll-padding: 0 32px;
          }
          .tclips::-webkit-scrollbar { display: none; }
          .tclip { flex: 0 0 68vw; scroll-snap-align: start; }
        }
      `}</style>
    </FadeIn>
  );
}
