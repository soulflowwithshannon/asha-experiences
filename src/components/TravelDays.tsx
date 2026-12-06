"use client";

import { ReactNode } from "react";
import { AirplaneLanding, AirplaneTakeoff, Van } from "@phosphor-icons/react";

/**
 * Arrival & departure box for a retreat page: which airport, which day, and
 * what the included transfer covers. Transfers run on the first and last day
 * only; arriving early or leaving late is on her (decided Dec 2026).
 */
export type TravelRow = { kind: "arrive" | "together" | "leave"; label: string; when: string; detail: ReactNode };

const icons = { arrive: AirplaneLanding, together: Van, leave: AirplaneTakeoff };

export default function TravelDays({
  rows,
  accent = "var(--color-accent)",
  background = "var(--color-bg-page)",
  compact = false,
  note = (
    <>
      <span className="travel-note-lead">group transfers run on these days.</span>{" "}
      coming early or staying on? those days are your own adventure, and we&apos;re happy to help you plan them.
    </>
  ),
}: {
  rows: TravelRow[];
  accent?: string;
  background?: string;
  /** inside an FAQ answer: no box, no heading, no outer margin */
  compact?: boolean;
  /** small italic line under the rows; null hides it */
  note?: ReactNode;
}) {
  return (
    <div
      className={compact ? undefined : "travel-box"}
      style={
        compact
          ? { margin: "0 0 16px" }
          : {
              background,
              border: "0.5px solid var(--color-border)",
              borderRadius: 4,
              padding: "32px 32px 28px",
              maxWidth: 760,
              margin: "56px auto 0",
            }
      }
    >
      {!compact && <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent, textAlign: "center", marginBottom: 24 }}>
        arrival &amp; departure
      </p>}
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {rows.map((r, i) => {
          const Glyph = icons[r.kind];
          return (
            <li
              key={r.label}
              className="travel-row"
              style={{
                display: "grid",
                gridTemplateColumns: compact ? "24px 130px 1fr" : "28px 150px 1fr",
                gap: 16,
                alignItems: "start",
                padding: "14px 0",
                borderTop: i === 0 ? "none" : "0.5px solid var(--color-border)",
              }}
            >
              <Glyph aria-hidden="true" size={22} weight="light" color={accent} style={{ marginTop: 2 }} />
              <div>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--color-text-headline)" }}>{r.label}</p>
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, fontWeight: 600, color: accent, marginTop: 2 }}>{r.when}</p>
              </div>
              <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.65, color: "var(--color-text-body)" }}>{r.detail}</p>
            </li>
          );
        })}
      </ul>
      {note && (
        <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, fontStyle: "italic", lineHeight: 1.7, color: "var(--color-text-body)", textAlign: "center", margin: "20px auto 0", textWrap: "balance" }} className="travel-note">
          {note}
        </p>
      )}
      <style>{`.travel-note-lead{display:block;margin-bottom:8px}@media(max-width:600px){.travel-row{grid-template-columns:28px 1fr!important}.travel-row>p{grid-column:2}.travel-box{padding:28px 14px 24px!important}.travel-note{font-size:12px!important;text-wrap:wrap!important}}`}</style>
    </div>
  );
}
