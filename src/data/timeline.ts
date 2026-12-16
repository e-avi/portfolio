// One list feeds design mode (/design), the static career page and the project scenes.
export interface Stage {
  id: string;
  n: string;
  title: string;
  era: "College" | "Work";
  years: string; // empty when the source gives no date
  theme: "paper" | "night";
  screens: number; // section height in screens while pinned
  beats: string[]; // each at most 40 words
  tools: string[];
  projectIds: string[];
  image?: { src: string; alt: string }; // optional photo slot, none yet
}

export const eras = [
  { name: "College", years: "2021–25" },
  { name: "Work", years: "2025–now" },
] as const;

export const timeline: Stage[] = [
  {
    id: "foundation",
    n: "01",
    title: "Foundation",
    era: "College",
    years: "2021–25",
    theme: "paper",
    screens: 2.5,
    beats: [
      "College was where I learned the fundamentals in depth, by building them with my own hands.",
      "I wrote a compiler. A line like this one becomes tokens, the tokens become a syntax tree, and the tree becomes something a machine can run.",
      "I also built my first basic operating system, learned the basics of networking, and picked up the MERN stack.",
    ],
    tools: [
      "Compilers",
      "Operating systems",
      "Networking",
      "MongoDB",
      "Express",
      "React",
      "Node.js",
    ],
    projectIds: [],
  },
  {
    id: "machine-learning",
    n: "02",
    title: "Machine learning",
    era: "College",
    years: "Final year",
    theme: "paper",
    screens: 2.2,
    beats: [
      "In my final year I got deeply interested in machine learning and deep learning.",
      "For our group project we built a model that detects a dog's age.",
      "It covered a few breeds, such as German Shepherd, Labrador and Golden Retriever.",
    ],
    tools: ["Machine learning", "Deep learning", "Group project"],
    projectIds: [],
  },
  {
    id: "real-world",
    n: "03",
    title: "Real-world engineering",
    era: "Work",
    years: "2025",
    theme: "night",
    screens: 2.8,
    beats: [
      "Then I started working. My first project was a multi-tenant out-of-home advertising platform, used daily by 200+ people across 4 companies.",
      "I built geo-fenced photo capture: a site photo can only be taken and uploaded from inside the site's location. I also added lazy loading, and we brought in Kafka for the huge data volume.",
      "Next, a content platform for artists. I built uploads, live video streaming and event bookings, almost from scratch.",
    ],
    tools: ["React", "Node.js", "PostgreSQL", "Kafka", "AWS"],
    projectIds: ["ooh-platform", "artist-platform"],
  },
  {
    id: "architecture",
    n: "04",
    title: "Architecture",
    era: "Work",
    years: "",
    theme: "night",
    screens: 3.4,
    beats: [
      "Then a system built from scratch: queue management for India's largest bank, in a team of 6–7 developers including the software architect.",
      "I worked on all five applications, across every layer: appointment booking, token activation, the TV display that announces each turn, counter calling, and dashboards.",
      "Kafka and sockets carry every token to the counters and branch displays in real time. I worked on both.",
      "Today it runs in 20,000+ branches and handles 500,000+ daily footfall.",
    ],
    tools: [
      "Spring Boot",
      "Oracle stored procedures",
      "React",
      "Kafka",
      "WebSockets",
    ],
    projectIds: ["queue-management"],
  },
  {
    id: "devops",
    n: "05",
    title: "DevOps",
    era: "Work",
    years: "",
    theme: "night",
    screens: 2.0,
    beats: [
      "I also deployed the queue system and supported it in production.",
      "That is where I learned what happens after the code is written: five applications to build, release and keep running for the people who rely on them every day.",
    ],
    tools: ["Deployment", "Production support"],
    projectIds: ["queue-management"],
  },
  {
    id: "cloud",
    n: "06",
    title: "Cloud",
    era: "Work",
    years: "",
    theme: "night",
    screens: 2.8,
    beats: [
      "My first cloud work was on AWS, for the artist platform: EC2, RDS and storage.",
      "Then I built a Google Cloud billing platform alone. It pulls usage costs, adds the partner's margins and discounts, and creates invoices. It serves a partner with 1,000+ customers.",
      "I also built, alone, a pipeline that classifies Google Drive files by sensitivity with pattern rules and Cloud DLP, labels them and logs every decision. It runs across the whole organization.",
    ],
    tools: [
      "AWS EC2",
      "RDS",
      "BigQuery",
      "Cloud Billing",
      "Cloud SQL",
      "IAM",
      "Cloud Run",
      "Cloud DLP",
      "Cloud Scheduler",
      "Secret Manager",
      "Python",
    ],
    projectIds: ["artist-platform", "gcp-billing", "drive-classification"],
  },
  {
    id: "agentic-ai",
    n: "07",
    title: "Agentic AI",
    era: "Work",
    years: "",
    theme: "night",
    screens: 2.3,
    beats: [
      "At my company I build AI agents for our own operations.",
      "n8n workflows take care of routine work such as invoice generation and document updates.",
      "Claude agents, orchestrated with Paperclip, run two complete pipelines: a sales agent and a social media manager.",
    ],
    tools: ["n8n", "Claude agents", "Paperclip"],
    projectIds: ["ai-agents"],
  },
  {
    id: "ai-security",
    n: "08",
    title: "AI security",
    era: "Work",
    years: "Now",
    theme: "night",
    screens: 3.4,
    beats: [
      "Now I build SecurePledge, my company's product, almost alone. It lets organizations use AI without handing over their sensitive data.",
      "Before a prompt leaves, the detection engine finds names, ID numbers and other sensitive values, and swaps them for placeholders.",
      "The model only ever sees the placeholders. When the reply comes back, the real values are put back in.",
      "Around that core: a browser extension, desktop agents, AI tool discovery, redaction, encrypted sharing, an admin console and a licensing server.",
    ],
    tools: [
      "Node.js",
      "React",
      "Go",
      "MongoDB",
      "Redis",
      "BullMQ",
      "MinIO",
      "Presidio",
      "spaCy",
    ],
    projectIds: ["securepledge"],
  },
];

// Beat i of n is on screen for this slice of a stage's scroll progress; scenes key off the same slices.
export const BEAT_START = 0.13;
export const BEAT_END = 0.92;
export const beatWindow = (n: number, i: number): [number, number] => {
  const w = (BEAT_END - BEAT_START) / n;
  return [BEAT_START + i * w, BEAT_START + (i + 1) * w];
};
