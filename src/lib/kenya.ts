// Into the Wild (Kenya 2027): values shown on more than one page.

// How full the retreat is, shown on the Kenya hero, the home page card,
// the Kenya journal posts and llms.txt as "40% sold". Update SPOTS_SOLD by hand as women book; the percentage follows.
// Set it to 0 to hide the note and show just the price.
const SPOTS_TOTAL = 10;
const SPOTS_SOLD = 4;
export const SOLD_NOTE = SPOTS_SOLD > 0 ? `${Math.round((SPOTS_SOLD / SPOTS_TOTAL) * 100)}% sold` : "";

// The 10-month payment plan ($1,000 in December, then $590 a month January to October) is for women who book by December 31, 2026
// (America/New_York). After this moment the site switches to the 9-month plan.
export const PAYMENT_PLAN_CLOSES = new Date("2027-01-01T00:00:00-05:00");

// From January 1 the site shows the 9-month plan: $1,000 in January, then February to October 2027
// (9 equal payments of $656, set up as a subscription). It closes on January 31, 2027. From
// February 1 the pages go back to "the rest split evenly over the months that are left".
export const NINE_MONTH_PLAN_ENDS = new Date("2027-02-01T00:00:00-05:00");
