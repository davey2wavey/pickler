// Every string on the home page. Rewrite here, not in components.

export const email = "picklerdavid@gmail.com";
export const github = "https://github.com/davey2wavey";
/** Set when there is a profile worth linking. Empty hides the link everywhere. */
export const linkedin = "";
export const resume = "/David_Pickler_Resume_Technical.pdf";

export const site = {
  name: "David Pickler",
  url: "https://pickler-site.vercel.app",
  location: "Orange County, CA",
  footer: "Built with the tools above",
} as const;

/** Labels for the three ways to reach me. The bar and the last block share them. */
export const contact = {
  resume: "Resume",
  linkedin: "LinkedIn",
  connect: "Connect",
} as const;

export const hero = {
  title: "Hi, I'm David.",
  line: "I build apps and websites.",
  open: "I'm open to work as a Forward Deployed Engineer, Solutions or AI Engineer, or in a customer-facing role. Remote, or hybrid in Southern California. I also build websites for small businesses.",
} as const;

/** The only projects on the home page, in tile order. Others stay in the data, unlinked. */
export const showcase = ["regiment", "divot", "dekk"] as const;
export type ShowcaseSlug = (typeof showcase)[number];

/** Where each tile jumps: Regiment to its band, the others to the beta cards. */
export const tileTarget: Record<ShowcaseSlug, string> = {
  regiment: "#regiment",
  divot: "#beta",
  dekk: "#beta",
};

export const regiment = {
  lead: "A day planner for training. Your workout, meals and activity sit in one list for the day, and you check them off as you go.",
  body: "Most people track training in one app and food in another. Regiment keeps the whole day in one place, built for iPhone in Swift.",
  launch: "Launching Dec 31",
  beta: "In beta on TestFlight now",
  icon: "/shots/regiment/icon.png",
  shots: [
    {
      src: "/shots/regiment/today.png",
      alt: "Regiment's Today screen for Wednesday, Dec 9: wake up and breakfast checked off, then Full body A at 7:50 am, lunch, dinner and lights out as one list.",
    },
    {
      src: "/shots/regiment/workout-preview.png",
      alt: "Regiment's preview of Full body A: start time 7:50 am at home, a warm-up of reverse lunges, then a three-round superset of goblet squats and bench press.",
    },
    {
      src: "/shots/regiment/workout-player.png",
      alt: "Regiment's workout player mid warm-up: set 1 of 1, left side, 10 reps of bodyweight reverse lunge, with a large Done button.",
    },
  ],
} as const;

/** Screenshot size, in pixels. All three are iPhone captures at the same size. */
export const shotSize = { width: 1178, height: 2556 } as const;

export const beta = {
  title: "Also in beta on TestFlight",
  cards: {
    divot:
      "A golf scorecard that also tracks the bets. It settles who owes what when the round ends.",
    dekk: "A music player for the files you already own. No streaming account needed.",
  },
} as const;

export const websites = {
  title: "Websites",
  text: "I design and build websites for small businesses, from the first mockup to the live site. If yours needs a rebuild, send me the link and tell me what it should do for you.",
} as const;

export const workTogether = {
  title: "Want to work together?",
  text: "Hiring for a role, or need something built. Email me either way.",
} as const;

export const block = {
  selfDemo: "YOU ARE HERE",
} as const;
