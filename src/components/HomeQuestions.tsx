import type { ReactNode } from "react";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import FaqJsonLd from "@/components/FaqJsonLd";
import { CALENDAR_URL } from "@/components/MeetUs";

/* Home page: the four questions women ask before they pick a retreat. The
   answers are short versions of the FAQs on /retreats/spain and
   /retreats/kenya. If a price, date or policy changes there, change it here. */
const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "I've never done a retreat, and opening up is new to me. will I fit in?",
    answer: (
      <p>most women who come haven&apos;t done one either, and most come solo. <strong>nothing here is mandatory.</strong> some women go deep on day one, others watch for a day or two first, and both are welcome.</p>
    ),
  },
  {
    question: "is it safe for a woman traveling on her own?",
    answer: (
      <>
        <p><strong>Spain</strong> is one of the easiest places in Europe to travel solo. we pick you up at Málaga Airport, and you&apos;re with us the whole week.</p>
        <p><strong>in Kenya</strong>, you&apos;re with us and the conservancy&apos;s guides from the moment group transport leaves Nairobi. Ol Pejeta runs its own security and emergency response teams around the clock.</p>
        <p>we recommend travel insurance for both.</p>
      </>
    ),
  },
  {
    question: "is it really all-inclusive?",
    answer: (
      <>
        <p><strong>yes.</strong> your room, every meal, transport during the week, and every excursion, workshop and ceremony are covered.</p>
        <p><strong>not included:</strong> your flights, travel insurance and souvenirs. for Kenya, add your visa (around $50 USD) and tips for the local team.</p>
      </>
    ),
  },
  {
    question: "how do payments and cancellations work?",
    answer: (
      <>
        <p>pay in full, or hold your spot with a deposit: <strong>$500 for Spain, $1,000 for Kenya</strong>. the balance is due 30 days before the retreat, and for Kenya you can pay it monthly.</p>
        <p><strong>all payments are non-refundable</strong>, including the deposit. if your plans change, you can transfer your spot to another woman, or to a future ASHA retreat within 12 months, up to 4 months before the retreat starts.</p>
      </>
    ),
  },
];

export default function HomeQuestions() {
  return (
    <section style={{ background: "var(--color-bg-page)", padding: "80px 32px" }}>
      <FaqJsonLd faqs={faqs} />
      <div className="hq-grid">
        <FadeIn>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,40px)", color: "var(--color-text-headline)", fontWeight: 700, marginBottom: 12 }}>
            questions
          </h2>
          <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: 15, lineHeight: 1.6, color: "var(--color-text-body)", maxWidth: 320 }}>
            still wondering about something?<br />
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="hq-link">book a call</a> or{" "}
            <Link href="/contact#send" className="hq-link">send us a message</Link>.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ borderTop: "0.5px solid var(--color-border)" }}>
            {faqs.map((faq) => (
              <details key={faq.question} className="hq-item">
                <summary>
                  <span>{faq.question}</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
                    <path d="M7 1v12" className="hq-bar" />
                    <path d="M1 7h12" />
                  </svg>
                </summary>
                <div className="hq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </FadeIn>
      </div>
      <style>{`
        .hq-grid{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:56px}
        .hq-link{color:var(--color-accent);font-weight:600;text-decoration:underline;text-decoration-thickness:0.5px;text-underline-offset:3px}
        .hq-item{border-bottom:0.5px solid var(--color-border)}
        .hq-item summary{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:20px 0;cursor:pointer;list-style:none;font-family:var(--font-dm-sans);font-size:16px;font-weight:500;line-height:1.45;color:var(--color-text-headline)}
        .hq-item summary::-webkit-details-marker{display:none}
        .hq-item summary svg{flex-shrink:0;color:var(--color-accent)}
        .hq-bar{transform-origin:center;transition:transform .25s ease}
        .hq-item[open] .hq-bar{transform:scaleY(0)}
        .hq-answer{font-family:var(--font-dm-sans);font-size:15px;line-height:1.65;color:var(--color-text-body);max-width:600px;padding-bottom:24px}
        .hq-answer p+p{margin-top:12px}
        @media(max-width:760px){.hq-grid{grid-template-columns:minmax(0,1fr);gap:32px}}
        @media(prefers-reduced-motion:reduce){.hq-bar{transition:none}}
      `}</style>
    </section>
  );
}
