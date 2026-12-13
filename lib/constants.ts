const ABOUT_ME_TEXT = `I'm Abdulqudus, a computer science enthusiast and passionate programmer.

For me, programming isn't about the tools, it's about solving problems and creating meaningful impact. I see programming languages and frameworks as stepping stones, not limitations. What matters most is the solution.

I learn quickly, adapt to new challenges, and thrive in collaborative environments. Beyond writing code, I enjoy sharing knowledge, exploring innovative ideas, and connecting with people who are equally passionate about technology and problem-solving.

Let's connect to collaborate, innovate, or exchange insights!`;

const CONTACT = {
  EMAIL: "hello@qudusayo.pro",
  PHONE: "+2347016412041",
  LINKEDIN: "https://www.linkedin.com/in/qudusayo/",
  X: "https://x.com/overboredmage",
  X_HANDLE: "@overboredmage",
  GITHUB: "https://github.com/boredmage",
  GITHUB_HANDLE: "@boredmage",

  OTHERS: [
    {
      name: "Discord",
      url: "https://discord.com/users/712416046317043762",
    },
    {
      name: "Stackoverflow",
      url: "https://stackoverflow.com/users/11659301/qudusayo",
    },
  ],
};

const NOT_FOUND_TEXT = `██╗  ██╗ ██████╗ ██╗  ██╗
██║  ██║██╔═████╗██║  ██║
███████║██║██╔██║███████║
╚════██║████╔╝██║╚════██║
     ██║╚██████╔╝     ██║
     ╚═╝ ╚═════╝      ╚═╝`;

const ERROR_TEXT = `███████╗ ██████╗  ██████╗
██╔════╝██╔═████╗██╔═████╗
███████╗██║██╔██║██║██╔██║
╚════██║████╔╝██║████╔╝██║
███████║╚██████╔╝╚██████╔╝
╚══════╝ ╚═════╝  ╚═════╝`;

const FIGURE_IT_OUT: {
  KICKER: string;
  TITLE: string;
  TAGLINE: string[];
  DESCRIPTION: string;
  EXAMPLES: string[];
  FIGURED_OUT: { title: string; href: string }[];
} = {
  // The hero of the page. The share image (opengraph-image.tsx) and the
  // social tags are built from the same strings.
  KICKER: "open invitation",
  TITLE: "Let's figure it out.",
  // One sentence per line: the hero and the share image stack them.
  TAGLINE: [
    "you bring the concept.",
    "I make it easier for you to understand.",
  ],
  DESCRIPTION:
    "Send me a concept you find boring or hard to understand. I'll pick some, learn how they work, and explain them back in plain words.",
  // Example concepts that rotate through the placeholder of the concept
  // field. Mostly everyday ones, so non-technical visitors feel invited.
  EXAMPLES: [
    "why do we dream?",
    "why does inflation happen?",
    "how do planes stay in the air?",
    "what is blockchain, really?",
    "how do vaccines train the immune system?",
    "how does compound interest work?",
    "how does the internet actually work?",
    "why is the sky blue?",
  ],
  // Published explanations, newest first. Add one here when it goes live:
  // { title: "tcp-congestion-control", href: "/somewhere-or-https://..." }
  FIGURED_OUT: [],
};

export {
  ABOUT_ME_TEXT,
  CONTACT,
  ERROR_TEXT,
  FIGURE_IT_OUT,
  NOT_FOUND_TEXT,
};
