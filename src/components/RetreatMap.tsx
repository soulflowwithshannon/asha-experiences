"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAP_SIZE, LAND, BORDERS, SPAIN, KENYA, VEJER, OL_PEJETA } from "@/lib/retreatMap";

/**
 * Map of both open retreats. The first time it scrolls into view it moves in on
 * Spain, then Kenya, then back out. The buttons (and the pins) zoom to a place
 * at any time and stop the tour. Without JS, or with reduced motion, the whole
 * map just shows with both pins. The mouse wheel is left alone on purpose so
 * the map never traps the page scroll.
 */
type Box = [number, number, number]; // x, y, size (the view is always square)
const SEA = "var(--color-bg-surface)";
const LAND_FILL = "color-mix(in srgb, var(--color-bg-card) 55%, var(--color-bg-surface))";

type View = "both" | "spain" | "kenya";

const around = ([x, y]: [number, number], size: number): Box => [x - size / 2, y - size / 2, size];
const views: Record<View, Box> = {
  both: [0, 0, MAP_SIZE],
  spain: around(VEJER, 190),
  kenya: around(OL_PEJETA, 220),
};

const pins = [
  { view: "spain" as const, at: VEJER, name: "Casa Amor", place: "Vejer de la Frontera", side: -1 },
  { view: "kenya" as const, at: OL_PEJETA, name: "Into the Wild", place: "Ol Pejeta", side: 1 },
];
const buttons: { view: View; label: string }[] = [
  { view: "spain", label: "spain" },
  { view: "kenya", label: "kenya" },
  { view: "both", label: "see both" },
];

export default function RetreatMap() {
  const svg = useRef<SVGSVGElement>(null);
  const box = useRef<Box>(views.both);
  const frame = useRef(0);
  const timers = useRef<number[]>([]);
  const toured = useRef(false);
  const [view, setView] = useState<View>("both");

  // pins and labels keep the same size on screen at every zoom level
  const draw = useCallback((next: Box) => {
    const el = svg.current;
    if (!el) return;
    box.current = next;
    const [x, y, size] = next;
    el.setAttribute("viewBox", `${x.toFixed(2)} ${y.toFixed(2)} ${size.toFixed(2)} ${size.toFixed(2)}`);
    const scale = size / (el.clientWidth || MAP_SIZE);
    el.querySelectorAll<SVGGElement>("[data-pin]").forEach((g) => {
      g.setAttribute("transform", `translate(${g.dataset.pin}) scale(${scale.toFixed(4)})`);
      // labels sit outside the pins, but on a phone they would run off the
      // map there, so they flip to the inside
      const flip = el.clientWidth < 480 ? -1 : 1;
      const side = Number(g.dataset.side) * flip;
      const label = g.querySelector("[data-label]");
      label?.setAttribute("text-anchor", side < 0 ? "end" : "start");
      label?.setAttribute("stroke", side < 0 && flip === 1 ? SEA : LAND_FILL);
      label?.querySelectorAll("text").forEach((t) => t.setAttribute("x", String(side * 18)));
    });
  }, []);

  const zoomTo = useCallback(
    (to: View) => {
      setView(to);
      cancelAnimationFrame(frame.current);
      const target = views[to];
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(target);
      const from = box.current;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1700));
        const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        draw([0, 1, 2].map((i) => from[i] + (target[i] - from[i]) * e) as Box);
        if (t < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [draw],
  );

  const pick = (to: View) => {
    toured.current = true;
    timers.current.forEach(clearTimeout);
    zoomTo(to);
  };

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const fit = () => draw(box.current);
    fit();
    window.addEventListener("resize", fit);

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (toured.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        toured.current = true;
        const stops: [View, number][] = [["spain", 700], ["kenya", 4200], ["both", 7900]];
        timers.current = stops.map(([to, ms]) => window.setTimeout(() => zoomTo(to), ms));
      },
      { threshold: 0.5 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(frame.current);
    };
  }, [draw, zoomTo]);

  return (
    <figure style={{ margin: 0, minWidth: 0 }} aria-label="Map marking Casa Amor in Vejer de la Frontera, Spain and Into the Wild at Ol Pejeta, Kenya">
      <svg
        ref={svg}
        viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
        aria-hidden="true"
        style={{ display: "block", width: "100%", height: "auto", aspectRatio: "1", background: SEA }}
      >
        <path d={LAND} fill={LAND_FILL} />
        <path d={SPAIN} fill="var(--color-accent)" fillOpacity={0.38} />
        <path d={KENYA} fill="var(--color-accent)" fillOpacity={0.38} />
        <path d={BORDERS} fill="none" stroke="var(--color-bg-page)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        {pins.map((p) => (
          <g key={p.view} data-pin={p.at.join(" ")} data-side={p.side} transform={`translate(${p.at.join(" ")})`} onClick={() => pick(p.view)} style={{ cursor: "pointer" }}>
            <circle r={22} fill="transparent" />
            <circle r={11} fill="var(--color-accent)" fillOpacity={0.28} />
            <circle r={5} fill="var(--color-accent)" />
            <g data-label textAnchor={p.side < 0 ? "end" : "start"} stroke={p.side < 0 ? SEA : LAND_FILL} strokeWidth={4} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
              <text x={p.side * 18} y={0} style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: 21, fontWeight: 600, fill: "var(--color-text-headline)" }}>
                {p.name}
              </text>
              <text x={p.side * 18} y={17} style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, fill: "var(--color-text-body)" }}>
                {p.place}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <figcaption style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 16px", marginTop: 8 }}>
        <span style={{ display: "flex", gap: 20 }}>
          {buttons.map((b) => (
            <button
              key={b.view}
              type="button"
              aria-pressed={view === b.view}
              onClick={() => pick(b.view)}
              style={{
                background: "none",
                border: "none",
                borderBottom: `1px solid ${view === b.view ? "var(--color-accent)" : "transparent"}`,
                padding: "10px 0 6px",
                cursor: "pointer",
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: view === b.view ? "var(--color-accent)" : "var(--color-text-body)",
              }}
            >
              {b.label}
            </button>
          ))}
        </span>
        <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, color: "var(--color-text-muted)" }}>Map: Natural Earth</span>
      </figcaption>
    </figure>
  );
}
