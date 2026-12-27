export const spotlights = [
  {
    id: "happylife", name: "HappyLife Chicken", type: "Online grocery",
    line: "Plan a family shop", art: "shop", accent: "#ffbd54", ink: "#421b10",
    benefit: "Build a basket by weight and see how each pack changes the total and remaining stock.",
  },
  {
    id: "checkam", name: "CheckAm", type: "AI research",
    line: "Check before sharing", art: "check", accent: "#8ee9bc", ink: "#0b352c",
    benefit: "Trace a forwarded claim to a public source and see exactly which detail needs correcting.",
  },
  {
    id: "bible-rush", name: "Bible Rush", type: "Mobile game",
    line: "Race the clock", art: "bible", accent: "#ffda7c", ink: "#17142d",
    benefit: "Take a three-question challenge, build a streak and find the passage behind each answer.",
  },
  {
    id: "evayoung", name: "Evayoung", type: "Photography",
    line: "From portfolio to shoot", art: "portrait", accent: "#ffe1ca", ink: "#32201e",
    benefit: "Choose a photography style and a time, then turn your choices into a session brief.",
  },
  {
    id: "scoutly", name: "Scoutly", type: "Sales automation",
    line: "Give every lead a next step", art: "scout", accent: "#c5c6ff", ink: "#21194c",
    benefit: "Turn an incoming brief into a proposal outline and queue a follow-up for the right day.",
  },
  {
    id: "findr", name: "Findr", type: "Local marketplace",
    line: "Find the right person nearby", art: "findr", accent: "#bcecfe", ink: "#092c51",
    benefit: "Compare nearby professionals by travel distance, price and availability before you choose.",
  },
  {
    id: "onyx", name: "Onyx Publishing", type: "Editorial design",
    line: "Look inside a book", art: "ocean", accent: "#ecdbac", ink: "#212d24",
    benefit: "Explore two approaches to a book spread and save a direction for your manuscript.",
  },
  {
    id: "seekers", name: "Kingdom Seekers", type: "Community app",
    line: "Make time to serve", art: "seeker", accent: "#ffd7b4", ink: "#47241b",
    benefit: "Choose a community mission that fits your week and track the time you give.",
  },
] as const;

export type Spotlight = (typeof spotlights)[number];
