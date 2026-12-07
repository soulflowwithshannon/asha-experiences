/* "what do you need right now?" — the quiz at /find-your-retreat.
   Shared by the quiz (QuizWidget) and the email she can ask for
   (api/quiz-submit), so the page and the email never disagree.

   The four needs are evergreen. When the retreat schedule changes, update
   only the KENYA / SPAIN blocks and which retreat each need points to. */

export type Need = "rest" | "alive" | "release" | "people";

export const QUESTIONS: { q: string; options: { label: string; need: Need }[] }[] = [
  {
    q: "how full is your tank right now?",
    options: [
      { label: "running on fumes. tired in a way sleep doesn't fix.", need: "rest" },
      { label: "fine on paper, but flat. like I'm going through the motions.", need: "alive" },
      { label: "heavy. I'm still carrying something that already ended.", need: "release" },
      { label: "full of everyone else. there's not much left that's mine.", need: "people" },
    ],
  },
  {
    q: "when did you last feel like you?",
    options: [
      { label: "before life got this busy.", need: "rest" },
      { label: "somewhere new, doing something that scared me a little.", need: "alive" },
      { label: "before the chapter that just closed.", need: "release" },
      { label: "laughing with women who really knew me.", need: "people" },
    ],
  },
  {
    q: "what would you cancel first, if you could?",
    options: [
      { label: "every alarm.", need: "rest" },
      { label: "the same week on repeat.", need: "alive" },
      { label: "the thoughts I keep replaying.", need: "release" },
      { label: "another night scrolling alone.", need: "people" },
    ],
  },
  {
    q: "who do you have around you lately?",
    options: [
      { label: "plenty of people, but I'm the one holding everyone up.", need: "rest" },
      { label: "the same people, the same conversations.", need: "alive" },
      { label: "I've pulled back. I've needed space.", need: "release" },
      { label: "not many women who get where I am right now.", need: "people" },
    ],
  },
  {
    q: "pick the one that sounds like relief.",
    options: [
      { label: "a slow morning with nowhere to be.", need: "rest" },
      { label: "sunrise in the open, with the wild all around you.", need: "alive" },
      { label: "writing it all down and finally letting it go.", need: "release" },
      { label: "a long dinner table and a laugh that won't stop.", need: "people" },
    ],
  },
  {
    q: "what do you want to bring home?",
    options: [
      { label: "a nervous system that finally exhales.", need: "rest" },
      { label: "the feeling of being fully alive.", need: "alive" },
      { label: "a lighter heart and a clean page.", need: "release" },
      { label: "women I'll still be texting a year from now.", need: "people" },
    ],
  },
];

type Retreat = { retreat: string; place: string; href: string; image: string; imageAlt: string };

const KENYA: Retreat = {
  retreat: "Into the Wild",
  place: "Ol Pejeta Conservancy, Kenya · Nov 28 – Dec 4, 2027",
  href: "/retreats/kenya",
  image: "/images/Into the Wild Hero.jpg",
  imageAlt: "the Into the Wild safari retreat in Kenya",
};

const SPAIN: Retreat = {
  retreat: "Casa Amor",
  place: "Andalusia, Spain · June 15 – 20, 2027",
  href: "/retreats/spain",
  image: "/images/Vejer de la Frontera.jpeg",
  imageAlt: "the white town of Vejer de la Frontera, near Casa Amor",
};

export type Thing = { kind: string; text: string; href?: string };

export type Result = Retreat & {
  title: string;
  /** two short paragraphs, shown with space between them */
  body: [string, string];
  /** why this retreat holds this need; shown on the retreat card */
  why: string;
  things: [Thing, Thing, Thing];
};

export const RESULTS: Record<Need, Result> = {
  rest: {
    ...SPAIN,
    title: "you need rest.",
    body: ["not a nap. real rest, the kind where nobody needs anything from you.", "you've been holding it together for a long time, and your body has been keeping count."],
    why: "slow summer-house mornings, a saltwater pool, and a week where every meal and plan is already taken care of.",
    things: [
      { kind: "a small practice", text: "keep your phone in another room for the first 20 minutes tomorrow. coffee, a window, nothing else." },
      { kind: "a journal prompt", text: "what am I carrying right now that was never mine to carry?" },
      { kind: "something to read", text: "what sound healing is, and why it helps a tired nervous system let go.", href: "/blog/what-is-sound-healing" },
    ],
  },
  alive: {
    ...KENYA,
    title: "you need to come alive.",
    body: ["you're not broken, you're under-stimulated.", "you've been managing everything so well that you forgot what it feels like to be fully in your body."],
    why: "sunrise game drives, the open savannah, and a week big enough to remind you how alive you can feel.",
    things: [
      { kind: "a small practice", text: "do one thing this week you've never done before, however small. a new route, a new class, a new table." },
      { kind: "a journal prompt", text: "when did I last lose track of time, and what was I doing?" },
      { kind: "something to read", text: "how to make room for joy you don't have to earn.", href: "/blog/how-to-create-joy-you-dont-have-to-earn" },
    ],
  },
  release: {
    ...KENYA,
    title: "you need to let something go.",
    body: ["a chapter has closed, and part of you is still standing in the doorway.", "you don't need to rush it. you just need a place to put it down."],
    why: "seven days far enough from your routine that the old story can't follow you, with circles and ceremony to help you close it.",
    things: [
      { kind: "a small practice", text: "write a letter to what ended. you don't have to send it. read it once out loud, then fold it away." },
      { kind: "a journal prompt", text: "what am I ready to stop explaining to people?" },
      { kind: "something to read", text: "a journaling practice for women at a crossroads.", href: "/blog/journaling-practice-for-women-at-a-crossroads" },
    ],
  },
  people: {
    ...SPAIN,
    title: "you need your people.",
    body: ["you've been the one everyone leans on.", "what you're missing is a circle that holds you, too. women who understand where you are without you having to explain it."],
    why: "ten women, one summer house and long dinners in the garden. most women come solo and leave with a group chat for life.",
    things: [
      { kind: "a small practice", text: "text one woman you miss and ask her a real question, not “how are you?”" },
      { kind: "a journal prompt", text: "who do I feel most like myself around, and when did I last see her?" },
      { kind: "something to read", text: "what happened when one woman went on a retreat alone.", href: "/blog/going-on-a-womens-retreat-alone-heres-what-happened" },
    ],
  },
};

/** the most-picked need; ties go to whichever she picked first */
export function resultFor(answers: Need[]): Need {
  const tally: Partial<Record<Need, number>> = {};
  answers.forEach((a) => (tally[a] = (tally[a] ?? 0) + 1));
  let best: Need = answers[0] ?? "rest";
  for (const a of answers) if ((tally[a] ?? 0) > (tally[best] ?? 0)) best = a;
  return best;
}

/** the old quiz's result names, so a page loaded before the switch still emails something sensible */
export const LEGACY: Record<string, Need> = { releaser: "release", wild: "alive", dusk: "rest" };

/** splits text so anything in “curly quotes” can be set in italics */
export function quoteParts(text: string): { text: string; quoted: boolean }[] {
  return text.split(/(“[^”]*”)/).filter(Boolean).map((t) => ({ text: t, quoted: t.startsWith("“") }));
}
