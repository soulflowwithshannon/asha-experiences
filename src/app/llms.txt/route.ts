import { posts } from "@/lib/blog";
import { SOLD_NOTE, PAYMENT_PLAN_CLOSES, NINE_MONTH_PLAN_ENDS } from "@/lib/kenya";

// /llms.txt: a plain-text summary of the site for AI assistants (ChatGPT,
// Claude, Perplexity and others). Built at deploy time, so the journal list
// and the Kenya spot count stay in step with the site. When a retreat's
// price, dates or inclusions change on its page, change them here too.
export const dynamic = "force-static";

const SITE = "https://ashaexperiences.com";

export function GET() {
  const planOpen = Date.now() < PAYMENT_PLAN_CLOSES.getTime();
  const kenyaSpots = SOLD_NOTE ? ` ${SOLD_NOTE} at the last update.` : "";
  const kenyaPlan = planOpen
    ? "Pay in full, or reserve with a $1,000 deposit in December 2026 and pay the rest in 10 monthly payments of $590, January to October 2027 (this 10-month plan is for bookings made by December 31, 2026; bookings made in January 2027 pay 9 monthly payments of $656, February to October 2027; later bookings split the balance over the months left)."
    : Date.now() < NINE_MONTH_PLAN_ENDS.getTime()
    ? "Pay in full, or reserve with a $1,000 deposit in January 2027 and pay the rest in 9 monthly payments of $656, February to October 2027 (this 9-month plan is for bookings made by January 31, 2027; later bookings split the balance over the months left)."
    : "Pay in full, or reserve with a $1,000 deposit and split the balance evenly over the months left before it is due.";

  const journal = posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.summary || p.description}`).join("\n");

  const body = `# ASHA Experiences

> ASHA Experiences runs small-group, all-inclusive retreats for women, hosted start to finish by its two co-founders, Ashley and Shannon. Groups are capped at 10 women, both hosts are on the ground all week, and most women come solo. Retreats combine yoga, sound healing, ceremony, guided women's circles and time in nature. Everything during the retreat is included (where you sleep, every meal, ground transport and every activity); guests book their own flights.

Website: ${SITE}
Email: connect@ashaexperiences.com
Instagram: https://instagram.com/asha_experiences

## Quick answers

- What is ASHA Experiences? A women's retreat company. Co-founders Ashley and Shannon plan every retreat themselves and host it in person, start to finish.
- Where are the next retreats? Casa Amor in Andalusia, Spain (June 15–20, 2027, from $2,000) and Into the Wild, a safari retreat in Ol Pejeta Conservancy, Kenya (November 28 – December 4, 2027, $6,900).
- How big are the groups? 10 women at most.
- Can I come alone? Yes. Most women come solo.
- What is included? Accommodation, all meals, every activity and ground transport during the retreat. Flights are not included.
- Can I pay in instalments? Yes. Spain takes a $500 deposit; Kenya takes a $1,000 deposit with a monthly payment plan.
- Are payments refundable? No. All payments, including deposits, are non-refundable; a spot can be transferred.
- Can ASHA plan a private retreat? Yes, for groups of friends, teams, brands and communities: ${SITE}/retreats/custom

## Upcoming retreats

### [Casa Amor — Andalusia, Spain, June 15–20, 2027](${SITE}/retreats/spain)

- 6 days / 5 nights in a shared summer house near Vejer de la Frontera, a small white town close to the beaches of the Costa de la Luz.
- Up to 10 women; most come solo.
- Daily yoga, somatic work, journaling and sound baths with Ashley and Shannon; beach picnics; a sunset horseback ride on the beach; a flamenco class and live show in Vejer; a bikini-making workshop; candlelit dinners in the garden; free time every afternoon.
- Price per person, all-inclusive: $3,200 (the main character suite, private room), $2,700 (the bestie suite, shared twin room) or $2,000 (the hideaway, bunk cabin that sleeps up to 3).
- Payment: pay in full, or reserve with a $500 deposit. The balance is due May 16, 2027.
- Included: accommodation, all meals, every activity, and all transport during the week, including group airport transfers from and to Málaga Airport (AGP) on June 15 and June 20. Guests who choose a flight into another airport, such as Jerez (XRY) or Seville (SVQ), arrange their own ride to and from the house, and ASHA puts them in touch with other guests landing there to share it.
- Not included: flights to and from Spain, personal spending and souvenirs, travel insurance (recommended). Arriving early or staying on is up to each guest, and the hosts help plan it.

### [Into the Wild — Kenya, November 28 – December 4, 2027](${SITE}/retreats/kenya)

- 7 days / 6 nights at Ol Pejeta Safari Cottages, inside Ol Pejeta Conservancy at the foot of Mount Kenya.
- Up to 10 women.${kenyaSpots}
- Daily sunrise and sunset safari drives with expert guides; yoga, meditation and journaling overlooking the plains; workshops, ceremonies and women's circles; a visit to the Northern White Rhino Sanctuary and to Spinners and Weavers; a Kenyan cooking class.
- Price: $6,900 per person, shared room, all-inclusive.
- Payment: ${kenyaPlan} The balance is due October 29, 2027.
- Included: accommodation, all meals and beverages, conservancy fees, daily game drives, every activity, and private ground transport. Group transport leaves Nairobi on the morning of November 28, picking guests up at Nairobi airport (NBO) or the group's Nairobi hotel, and returns to NBO airport on December 4.
- Not included: flights to and from Nairobi; a Nairobi hotel night if a guest chooses to arrive the night before (optional); the Kenya eVisa (around $50); travel insurance; tips for the local team (suggested $100–$200 total); souvenirs.

All retreat payments are non-refundable, including deposits. A booked spot can be transferred to another woman, or to a future ASHA retreat within 12 months, up to 4 months before the retreat starts.

## Past retreats

- [Becoming HER — Riviera Maya, Mexico, October 27–31, 2026](${SITE}/retreats/mexico): five days in the jungle. This retreat has finished.
- [Sacred Sands — near Agadir, Morocco, November 29 – December 5, 2026](${SITE}/retreats/morocco): seven days of yoga, sound healing and the desert. This retreat has finished.

## Other ways in

- [All retreats](${SITE}/retreats)
- [Custom retreats](${SITE}/retreats/custom): ASHA designs private retreats for friends, teams and communities.
- [Find your retreat](${SITE}/find-your-retreat): a short quiz that suggests which retreat fits where you are right now.
- [About Ashley and Shannon](${SITE}/about)
- [Contact](${SITE}/contact): email, a message form, or a call with Ashley and Shannon.

## Journal

${journal}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
