/**
 * A past guest's words, set small inside an FAQ answer or near a booking
 * button. Quotes come from the guest feedback pages in Notion, with each
 * woman's permission; credit is first name only.
 */
export default function GuestQuote({
  text,
  name,
  retreat = "Morocco 2026",
  accent = "var(--color-accent)",
  style,
}: {
  text: string;
  name: string;
  retreat?: string;
  accent?: string;
  style?: React.CSSProperties;
}) {
  return (
    <figure style={{ margin: "18px 0 0", padding: "2px 0 2px 16px", borderLeft: `2px solid ${accent}`, ...style }}>
      <blockquote style={{ margin: 0, fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 500, fontSize: 19, lineHeight: 1.45, color: "var(--color-text-headline)" }}>
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption style={{ marginTop: 6, fontFamily: "var(--font-dm-sans)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: accent, fontWeight: 700 }}>
        {name} · {retreat}
      </figcaption>
    </figure>
  );
}
