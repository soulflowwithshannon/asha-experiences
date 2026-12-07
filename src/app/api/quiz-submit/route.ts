import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const dynamic = "force-dynamic";

import { RESULTS, LEGACY, type Need } from "@/lib/quiz";

const SITE = "https://ashaexperiences.com";
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  try {
    const { name, email, archetype, stage } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // "archetype" is the need key; old result names still map to one
    const key = String(archetype ?? "");
    const need: Need = Object.hasOwn(RESULTS, key) ? (key as Need) : Object.hasOwn(LEGACY, key) ? LEGACY[key] : "rest";
    const r = RESULTS[need];
    const retreatUrl = SITE + r.href;

    /* stage "start" — she's entered her details but hasn't answered yet.
       Add her to the audience now so an abandoned quiz is still a captured lead. */
    if (stage === "start") {
      if (audienceId) {
        try {
          await resend.contacts.create({ audienceId, email, firstName: name || undefined, unsubscribed: false });
        } catch (e) {
          console.error("quiz-submit: audience add failed", e);
        }
      } else {
        console.warn("quiz-submit: RESEND_AUDIENCE_ID is not set — contact not added to audience");
      }

      // tell us straight away, so an abandoned quiz is still a lead we know about
      const { error: startError } = await resend.emails.send({
        from: "ASHA Experiences <connect@ashaexperiences.com>",
        to: ["connect@ashaexperiences.com"],
        replyTo: email,
        subject: `quiz started — ${name || email}`,
        text: `${name || "(no name)"} <${email}> just started the quiz.\n\nyou'll get a second email with her result if she finishes.`,
      });
      if (startError) console.error("quiz-submit: 'started' email failed", startError.name, startError.message);

      return NextResponse.json({ success: true });
    }

    // 1. Add to the Resend audience. Never let a duplicate/list failure lose the lead.
    if (audienceId) {
      try {
        await resend.contacts.create({
          audienceId,
          email,
          firstName: name || undefined,
          unsubscribed: false,
        });
      } catch (e) {
        console.error("quiz-submit: audience add failed", e);
      }
    } else {
      console.warn("quiz-submit: RESEND_AUDIENCE_ID is not set — contact not added to audience");
    }

    // 2. Send her the result
    // (Resend returns errors rather than throwing, so each send is checked and logged)
    const firstName = name ? esc(String(name)) : "";
    const thingsText = r.things.map((t, i) => `${i + 1}. ${t.kind}: ${t.text}${t.href ? `\n   ${SITE}${t.href}` : ""}`).join("\n\n");
    const thingsHtml = r.things.map((t, i) => `
            <tr><td style="padding: 0 0 18px; vertical-align: top; width: 34px; font-family: Georgia, serif; font-size: 18px; color: #A67C52;">${i + 1}</td>
            <td style="padding: 0 0 18px;"><div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #8C6440; margin-bottom: 2px;">${t.kind}</div>
            <div style="color: #4A3F35;">${esc(t.text).replace(/(“[^”]*”)/g, "<em>$1</em>")}</div>${t.href ? `<a href="${SITE}${t.href}" style="color: #8C6440; font-size: 13px;">read on the journal</a>` : ""}</td></tr>`).join("");

    const { error: resultError } = await resend.emails.send({
      from: "ASHA Experiences <connect@ashaexperiences.com>",
      to: [email],
      replyTo: "connect@ashaexperiences.com",
      subject: `${r.title} here are your three things`,
      text: `${name ? name + "," : "hi,"}

${r.title}
${r.body.join("\n\n")}

three things for this week:

${thingsText}

when you're ready, the retreat that holds this: ${r.retreat}, ${r.place}.
${retreatUrl}

if you have questions, just reply to this email. it comes straight to us, Ashley and Shannon.`,
      html: `
        <div style="font-family: -apple-system, Helvetica, sans-serif; max-width: 520px; margin: 0 auto; color: #5C4D3F; line-height: 1.7;">
          <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #A67C52; margin-bottom: 18px;">${firstName ? firstName + ", right now" : "right now"}</p>
          <h1 style="font-family: Georgia, serif; font-size: 30px; color: #4A3F35; margin: 0 0 10px; font-weight: normal;">${r.title}</h1>
          <p style="margin: 0 0 28px; font-family: Georgia, serif; font-style: italic; font-size: 17px; color: #4A3F35;">${r.body.map(esc).join("<br><br>")}</p>
          <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #A67C52; margin: 0 0 14px;">three things for this week</p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; margin-bottom: 18px;">${thingsHtml}
          </table>
          <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #A67C52; margin: 0 0 12px;">when you're ready · the retreat that holds this</p>
          <div style="border: 1px solid #E2D8C3; border-radius: 6px; padding: 22px 24px; background: #FFFCF5; margin-bottom: 28px;">
            <p style="font-family: Georgia, serif; font-size: 21px; color: #4A3F35; margin: 0 0 6px;">${r.retreat}</p>
            <p style="margin: 0 0 10px; font-size: 14px;">${r.place}</p>
            <p style="margin: 0 0 18px; font-size: 14px;">${esc(r.why)}</p>
            <a href="${retreatUrl}" style="display: inline-block; padding: 11px 22px; background: #8C6440; color: #FFFCF5; text-decoration: none; font-size: 13px; letter-spacing: 0.04em;">see the retreat</a>
          </div>
          <p style="margin: 0 0 28px;">if you have questions, just reply to this email. it comes straight to us.</p>
          <p style="margin: 0; font-family: Georgia, serif; font-style: italic; color: #4A3F35;">Ashley &amp; Shannon</p>
          <p style="margin: 6px 0 0; font-size: 12px; color: #A67C52;">ASHA Experiences</p>
        </div>
      `,
    });

    if (resultError) console.error("quiz-submit: result email to her failed", resultError.name, resultError.message);

    // 3. Tell us a lead came in
    const { error: notifyError } = await resend.emails.send({
      from: "ASHA Experiences <connect@ashaexperiences.com>",
      to: ["connect@ashaexperiences.com"],
      replyTo: email,
      subject: `quiz completed — ${r.title} — ${name || email}`,
      text: `name: ${name || "(not given)"}\nemail: ${email}\nresult: ${r.title}\nretreat shown: ${r.retreat}\n\nshe has been sent her three things and added to the audience.`,
    });
    if (notifyError) console.error("quiz-submit: notification email failed", notifyError.name, notifyError.message);

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("quiz-submit failed", e);
    return NextResponse.json({ error: "Failed to submit. Please try again." }, { status: 500 });
  }
}
