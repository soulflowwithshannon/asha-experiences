"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface Trip {
  href: string;
  title: string;
  where: string;
  dates: string;
  photos: { src: string; alt: string; pos?: string }[];
  hook: string;
  price: string;
  small: string;
  cta: string;
}

const HOLD = 4500;

/**
 * Home page retreat card. The photos fade through on their own while the card
 * is on screen, the dots jump to one, and the whole card links to the retreat.
 * Auto-play has a pause button, stops once she picks a photo, and never starts
 * with reduced motion. `offset` staggers cards so they don't change together.
 */
export default function TripCard({ trip, offset = 0 }: { trip: Trip; offset?: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const count = trip.photos.length;
  const playing = onScreen && !paused;

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const next = () => setCurrent((c) => (c + 1) % count);
    let every = 0;
    const first = window.setTimeout(() => {
      next();
      every = window.setInterval(next, HOLD);
    }, HOLD - offset);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [playing, count, offset]);

  return (
    <article className="trip-card">
      <div ref={frame} className="trip-photos">
        {trip.photos.map((p, i) => (
          <div key={p.src} className="trip-photo" data-on={i === current} aria-hidden={i !== current}>
            <Image src={p.src} alt={p.alt} fill style={{ objectFit: "cover", objectPosition: p.pos ?? "center" }} sizes="(max-width: 768px) 100vw, 560px" />
          </div>
        ))}
        <div className="trip-controls">
          {trip.photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className="trip-dot"
              aria-label={`${trip.title}, photo ${i + 1} of ${count}`}
              aria-current={i === current}
              onClick={() => {
                setPaused(true);
                setCurrent(i);
              }}
            >
              <span />
            </button>
          ))}
          <button type="button" className="trip-pause" aria-label={paused ? `play ${trip.title} photos` : `pause ${trip.title} photos`} onClick={() => setPaused((v) => !v)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M2.5 1v10l8-5z" : "M2 1h3v10H2zM7 1h3v10H7z"} />
            </svg>
          </button>
        </div>
      </div>
      <div style={{ padding: "32px 32px 36px", display: "flex", flexDirection: "column", flex: 1 }} className="now-copy">
        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(26px,3vw,34px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 8 }}>{trip.title}</h3>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, fontStyle: "italic", color: "var(--color-text-muted)", marginBottom: 18 }}>
          {trip.where} · <span style={{ whiteSpace: "nowrap" }}>{trip.dates}</span>
        </p>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, color: "var(--color-text-body)", lineHeight: 1.7, marginBottom: 18 }}>{trip.hook}</p>
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, fontWeight: 600, color: "var(--color-text-headline)", marginBottom: 6 }}>{trip.price}</p>
        {trip.small && (
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, fontStyle: "italic", color: "var(--color-text-body)", marginBottom: 0 }}>{trip.small}</p>
        )}
        <div style={{ marginTop: "auto", paddingTop: 28 }}>
          <Link href={trip.href} className="ghost-btn trip-link">{trip.cta}</Link>
        </div>
      </div>
      <style>{`
        .trip-card{position:relative;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--color-bg-page);border:0.5px solid var(--color-border);border-radius:4px;transition:transform .45s ease,box-shadow .45s ease}
        .trip-photos{position:relative;aspect-ratio:4/3;overflow:hidden;background:var(--color-bg-card)}
        .trip-photo{position:absolute;inset:0;opacity:0;transform:scale(1);transition:opacity 1.2s ease,transform 0s linear 1.2s}
        .trip-photo[data-on="true"]{opacity:1;transform:scale(1.07);transition:opacity 1.2s ease,transform 7s ease-out}
        .trip-controls{position:absolute;z-index:2;left:0;right:0;bottom:0;display:flex;align-items:center;padding:28px 10px 6px 20px;background:linear-gradient(to top,rgba(45,37,33,.55),transparent);pointer-events:none}
        .trip-controls button{pointer-events:auto;background:none;border:none;padding:0;cursor:pointer;color:#FFFCF5}
        .trip-dot{width:32px;height:32px;display:flex;align-items:center}
        .trip-dot span{width:24px;height:2px;border-radius:2px;background:rgba(255,252,245,.55);transition:background .3s ease,height .3s ease}
        .trip-dot[aria-current="true"] span{height:4px;background:#FFFCF5}
        .trip-pause{margin-left:auto;width:36px;height:36px;display:flex;align-items:center;justify-content:center}
        /* the button stretches over the card, so a click anywhere opens the retreat.
           no scale on it: a transform would shrink that area back to the button */
        .trip-card .trip-link,.trip-card .trip-link:hover{transform:none}
        .trip-link::after{content:"";position:absolute;inset:0;z-index:1}
        @media(hover:hover){
          .trip-card:hover{transform:translateY(-6px);box-shadow:0 18px 44px rgba(45,37,33,.16)}
          .trip-card:hover .trip-link{background:var(--color-accent);color:#FFFCF5}
        }
        @media(prefers-reduced-motion:reduce){.trip-card,.trip-photo,.trip-photo[data-on="true"]{transition:none;transform:none}.trip-card:hover{transform:none}.trip-pause{display:none!important}}
      `}</style>
    </article>
  );
}
