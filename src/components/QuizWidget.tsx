"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { QUESTIONS, RESULTS, resultFor, quoteParts, type Need } from "@/lib/quiz";

// "what do you need right now?" Questions, results and the retreat each
// need points to live in src/lib/quiz.ts (shared with the result email).

const ease = [0.22, 1, 0.36, 1] as const;

export default function QuizWidget() {
  const [phase, setPhase] = useState<"intro" | "quiz" | "result">("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Need[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent">("idle");
  const [err, setErr] = useState("");

  const result = resultFor(answers);
  const r = RESULTS[result];

  /* No gate: she sees her result first. Name + email are optional and asked
     for on the result screen, to send her three things so she can keep them.
     The "result" stage adds her to the audience and emails her and us. */
  async function sendResult(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { setErr("please add your first name"); return; }
    if (!email.trim()) { setErr("please add your email"); return; }
    setSendState("sending"); setErr("");
    try {
      const res = await fetch("/api/quiz-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, archetype: result, stage: "result" }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setErr(d.error || "something went wrong, please try again");
        setSendState("idle");
        return;
      }
      setSendState("sent");
    } catch {
      setErr("something went wrong. try again, or email us at connect@ashaexperiences.com");
      setSendState("idle");
    }
  }

  function choose(need: Need) {
    const next = [...answers.slice(0, step), need];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      setPhase("result");
      setSendState("idle");
      setErr("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStep(step + 1);
    }
  }

  const btn: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 14,
    width: "100%", textAlign: "left",
    padding: "16px 18px", marginBottom: 10,
    background: "var(--color-bg-surface)",
    border: "0.5px solid var(--color-bg-card)",
    borderRadius: 4, cursor: "pointer",
    fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.45,
    color: "var(--color-text-headline)",
    transition: "background .2s ease, border-color .2s ease, color .2s ease",
  };

  const key: React.CSSProperties = {
    flex: "none", width: 24, height: 24, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-dm-sans)", fontSize: 11, fontWeight: 500,
    background: "var(--color-bg-card)", color: "var(--color-text-headline)",
    transition: "background .2s ease, color .2s ease",
  };

  const input: React.CSSProperties = {
    width: "100%", padding: "14px 16px",
    background: "var(--color-bg-page)",
    border: "1px solid var(--color-text-headline)",
    borderRadius: 4, fontFamily: "var(--font-dm-sans)", fontSize: 15,
    color: "var(--color-text-body)", outline: "none", boxSizing: "border-box",
  };

  const eyebrow: React.CSSProperties = {
    fontFamily: "var(--font-dm-sans)", fontSize: 10, letterSpacing: ".16em",
    textTransform: "uppercase", color: "var(--color-accent)",
  };

  return (
    <div style={{ maxWidth: 620, margin: "0 auto", width: "100%" }}>
      {phase === "quiz" && (
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
            {QUESTIONS.map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 3, borderRadius: 2,
                background: i <= step ? "var(--color-accent)" : "var(--color-bg-card)",
                transition: "background .4s ease",
              }} />
            ))}
          </div>
          <p style={eyebrow}>question {step + 1} of {QUESTIONS.length}</p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {phase === "intro" ? (
          <motion.div key="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
            <div style={{
              background: "var(--color-bg-surface)",
              border: "0.5px solid var(--color-bg-card)",
              borderRadius: 6, padding: "28px 26px", textAlign: "center",
            }}>
              {/* a lead-in and three emoji rows; "when you're ready" never splits */}
              <p style={{ fontFamily: "var(--font-heading)", fontSize: 20, lineHeight: 1.2, color: "var(--color-text-headline)", marginBottom: 16 }}>
                at the end, you&apos;ll get:
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 auto 24px", display: "inline-flex", flexDirection: "column", gap: 10, textAlign: "left", fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.3, color: "var(--color-text-headline)" }}>
                {[
                  { emoji: "🌿", lead: "what you need", rest: <> right now</> },
                  { emoji: "✍️", lead: "three small things", rest: <> to try this week</> },
                  { emoji: "🌍", lead: "the retreat that holds it", rest: <>, <em style={{ fontFamily: "var(--font-cormorant)", fontSize: 17, whiteSpace: "nowrap" }}>when you&apos;re ready</em></> },
                ].map((row) => (
                  <li key={row.lead} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                    <span aria-hidden="true" style={{ fontSize: 15, flexShrink: 0 }}>{row.emoji}</span>
                    <span><strong style={{ fontWeight: 600 }}>{row.lead}</strong>{row.rest}</span>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => setPhase("quiz")} style={{
                width: "100%", padding: "14px 28px", background: "var(--color-accent)",
                border: "1px solid var(--color-accent)", color: "#FFFCF5",
                fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: ".04em",
                cursor: "pointer", borderRadius: 0,
              }}>
                start the check-in →
              </button>
            </div>
          </motion.div>
        ) : phase === "quiz" ? (
          <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
            <h2 style={{
              fontFamily: "var(--font-heading)", fontWeight: 700,
              fontSize: "clamp(22px,4vw,27px)", lineHeight: 1.25,
              color: "var(--color-text-headline)", marginBottom: 24,
            }}>
              {QUESTIONS[step].q}
            </h2>

            {QUESTIONS[step].options.map((o, i) => (
              <button
                key={o.label}
                onClick={() => choose(o.need)}
                style={btn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.color = "#FFFCF5";
                  const k = e.currentTarget.firstElementChild as HTMLElement;
                  if (k) { k.style.background = "rgba(255,252,245,0.25)"; k.style.color = "#FFFCF5"; }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-bg-surface)";
                  e.currentTarget.style.borderColor = "var(--color-bg-card)";
                  e.currentTarget.style.color = "var(--color-text-headline)";
                  const k = e.currentTarget.firstElementChild as HTMLElement;
                  if (k) { k.style.background = "var(--color-bg-card)"; k.style.color = "var(--color-text-headline)"; }
                }}
              >
                <span style={key} aria-hidden="true">{["A", "B", "C", "D"][i]}</span>
                {o.label}
              </button>
            ))}

            {step > 0 && (
              <button onClick={() => setStep(step - 1)} style={{
                marginTop: 12, background: "none", border: "none", cursor: "pointer",
                fontFamily: "var(--font-dm-sans)", fontSize: 12, color: "var(--color-accent)", padding: "8px 0",
              }}>
                ← back
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            {/* what she needs */}
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <p className="eyebrow-accent" style={{ marginBottom: 14 }}>right now</p>
              <h2 style={{
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: "clamp(30px,6vw,44px)", color: "var(--color-text-headline)",
                marginBottom: 14, lineHeight: 1.1, textWrap: "balance",
              }}>
                {r.title}
              </h2>
              {r.body.map((para, i) => (
                <p key={i} style={{
                  /* first line: upright, bolder, a step below the title; second: the softer italic */
                  fontFamily: "var(--font-cormorant)",
                  fontStyle: i === 0 ? "normal" : "italic",
                  fontWeight: i === 0 ? 600 : 400,
                  fontSize: i === 0 ? "clamp(23px,3vw,27px)" : "clamp(19px,2.6vw,22px)",
                  lineHeight: i === 0 ? 1.15 : 1.2,
                  color: "var(--color-text-headline)", maxWidth: 520, margin: i === 0 ? "0 auto 14px" : "0 auto", textWrap: "balance",
                }}>
                  {para}
                </p>
              ))}
            </div>

            {/* three things for this week */}
            <p style={{ ...eyebrow, textAlign: "center", marginBottom: 14 }}>three things for this week</p>
            <ol style={{ listStyle: "none", padding: 0, margin: "0 0 36px", display: "flex", flexDirection: "column", gap: 10 }}>
              {r.things.map((t, i) => (
                <li key={t.kind} style={{ display: "flex", gap: 16, alignItems: "flex-start", background: "var(--color-bg-surface)", border: "0.5px solid var(--color-bg-card)", borderRadius: 6, padding: "18px 20px" }}>
                  <span aria-hidden="true" style={{ flex: "none", width: 30, height: 30, borderRadius: "50%", border: "1px solid var(--color-accent)", color: "var(--color-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-cormorant)", fontSize: 17 }}>
                    {i + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ ...eyebrow, color: "var(--color-text-body)", marginBottom: 4 }}>{t.kind}</p>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.5, color: "var(--color-text-headline)" }}>{quoteParts(t.text).map((part, j) => part.quoted ? <em key={j} style={{ fontFamily: "var(--font-cormorant)", fontSize: 17, whiteSpace: "nowrap" }}>{part.text}</em> : <span key={j}>{part.text}</span>)}</p>
                    {t.href && (
                      <Link href={t.href} style={{ display: "inline-block", marginTop: 6, fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 600, color: "var(--color-accent)", textDecoration: "none" }}>
                        read on the journal →
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* keep them: email */}
            <div style={{ border: "0.5px solid var(--color-bg-card)", borderRadius: 6, padding: "22px 22px 18px", marginBottom: 40 }}>
              {sendState === "sent" ? (
                <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.7, color: "var(--color-text-body)", textAlign: "center" }}>
                  sent to <strong style={{ color: "var(--color-text-headline)", fontWeight: 500 }}>{email}</strong>. your three things are on their way.
                </p>
              ) : (
                <form onSubmit={sendResult}>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.7, color: "var(--color-text-body)", marginBottom: 14, textAlign: "center" }}>
                    want these in your inbox so you can keep them?
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <input style={input} type="text" required placeholder="first name" value={name} onChange={(e) => setName(e.target.value)} aria-label="first name" autoComplete="given-name" />
                    <input style={input} type="email" required placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="email" autoComplete="email" />
                    {err && <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-accent)" }}>{err}</p>}
                    <button type="submit" disabled={sendState === "sending"} style={{
                      padding: "14px 28px", background: "var(--color-accent)",
                      border: "1px solid var(--color-accent)", color: "#FFFCF5",
                      fontFamily: "var(--font-dm-sans)", fontSize: 13, letterSpacing: ".04em",
                      cursor: sendState === "sending" ? "not-allowed" : "pointer",
                      opacity: sendState === "sending" ? 0.6 : 1, borderRadius: 0,
                    }}>
                      {sendState === "sending" ? "one moment..." : "send me my three things →"}
                    </button>
                    <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: "var(--color-text-body)", textAlign: "center" }}>
                      no spam. leave any time.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* the retreat that holds it */}
            <p style={{ ...eyebrow, textAlign: "center", marginBottom: 14 }}>when you&apos;re ready · the retreat that holds this</p>
            <Link href={r.href} style={{ textDecoration: "none", display: "block" }}>
              <div style={{ borderRadius: 6, overflow: "hidden", background: "#2D2521" }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}>
                  <Image src={r.image} alt={r.imageAlt} fill style={{ objectFit: "cover" }} sizes="(max-width:768px) 100vw, 620px" />
                </div>
                <div style={{ padding: "22px 24px 24px" }}>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase", color: "#C5AA9B", marginBottom: 8 }}>
                    {r.place}
                  </p>
                  <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 26, lineHeight: 1.1, color: "#F1F0E5", marginBottom: 8 }}>
                    {r.retreat}
                  </p>
                  <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, lineHeight: 1.55, color: "#E8D5BC", marginBottom: 14 }}>{r.why}</p>
                  <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, fontWeight: 600, letterSpacing: ".02em", color: "#F1F0E5" }}>
                    see the retreat →
                  </span>
                </div>
              </div>
            </Link>
            <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 13, color: "var(--color-text-body)", textAlign: "center", marginTop: 16 }}>
              not ready to book?{" "}
              <Link href="/contact" style={{ color: "var(--color-accent)", fontWeight: 600, textDecoration: "none" }}>ask us anything first</Link>
            </p>

            <div style={{ textAlign: "center" }}>
              <button
                onClick={() => { setAnswers([]); setStep(0); setSendState("idle"); setErr(""); setPhase("quiz"); }}
                style={{
                  marginTop: 28, background: "none", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-dm-sans)", fontSize: 12, color: "var(--color-text-body)", padding: "8px 0",
                }}
              >
                ← take it again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
