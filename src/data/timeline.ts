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
    screens: 4,
    beats: [
      "College was where I learned the fundamentals in depth, by building them with my own hands.",
      "I wrote a compiler. A line like this one becomes tokens, the tokens become a syntax tree, and the tree becomes something a machine can run.",
      "I also built my first basic operating system, learned the basics of networking, and picked up the MERN stack.",
    ],
    tools: [
      "Compilers",
      "Operating systems",
      "Networking",
      "Databases",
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
    screens: 4,
    beats: [
      "In my final year I got deeply interested in machine learning and deep learning.",
      "For our group project we trained a deep neural network to estimate a dog's age from an image: pixels go in, each layer learns richer visual features, and the output layer turns them into an age estimate.",
      "It covered a few breeds, such as German Shepherd, Labrador and Golden Retriever.",
    ],
    tools: [
      "Machine learning",
      "Deep learning",
      "Neural networks",
      "Model training",
      "Image processing",
      "Python",
    ],
    projectIds: [],
  },
  {
    id: "real-world",
    n: "03",
    title: "Real-world engineering",
    era: "Work",
    years: "2025",
    theme: "night",
    screens: 5,
    beats: [
      "This is where writing code became engineering: one shared codebase, Git branches for every change, merging my work with my teammates', and not breaking what others had built.",
      "My first project: a multi-tenant advertising platform used daily by 200+ people across 4 companies. Operators manage sites, support staff upload geo-tagged photos, sales and executives follow along.",
      "I added features and fixed bugs, front end and back end. Geo-fencing lets a site photo be taken only at the site. I added lazy loading, and we brought in Kafka for the data volume.",
      "Next, a content platform for artists. Artists post and stream live; organizations hire them for events. I built uploads, live streaming and bookings, almost from scratch.",
    ],
    tools: [
      "Git",
      "Team collaboration",
      "PostgreSQL",
      "Kafka",
      "Multi-tenant architecture",
      "Role-based access",
      "Geo-fencing",
    ],
    projectIds: ["ooh-platform", "artist-platform"],
  },
  {
    id: "architecture",
    n: "04",
    title: "Designing for scale",
    era: "Work",
    years: "",
    theme: "night",
    screens: 5.2,
    beats: [
      "Then a system built from scratch: queue management for India's largest bank, in a team of 6–7 developers including the software architect.",
      "I worked on all five applications, across every layer: appointment booking, token activation, the TV display that announces each turn, counter calling, and dashboards.",
      "Kafka and sockets carry every token to the counters and branch displays in real time. I worked on both.",
      "Today it runs in 20,000+ branches and handles 500,000+ daily footfall.",
    ],
    tools: [
      "Java",
      "Spring Boot",
      "Oracle stored procedures",
      "WebSockets",
      "System design",
      "High concurrency",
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
    screens: 4,
    beats: [
      "I deployed the queue system and supported it in production.",
      "That is where I learned what happens after the code is written: releases have to be safe, and thousands of branches need it running every day.",
      "Supporting it meant following a problem through every layer, from web and application servers to the database and the real-time token events.",
    ],
    tools: [
      "Deployment",
      "Production support",
      "Web and application servers",
      "Docker",
    ],
    projectIds: ["queue-management"],
  },
  {
    id: "cloud",
    n: "06",
    title: "Cloud engineering",
    era: "Work",
    years: "",
    theme: "night",
    screens: 4,
    beats: [
      "My cloud work began on AWS, with the artist platform: EC2 for compute, RDS for the database, AWS storage for uploads, and deployment. It was my first time working in the cloud.",
      "Then Google Cloud: a billing platform for a GCP partner. Usage flows from BigQuery and Cloud Billing, margins and discounts apply, and invoices come out. It serves 1,000+ customers.",
      "And a Google Drive classification pipeline on Cloud Run: pattern rules and Cloud DLP score each file, Drive labels it and BigQuery records every decision, across the whole organization.",
    ],
    tools: [
      "AWS EC2",
      "RDS",
      "AWS storage",
      "BigQuery",
      "Cloud Billing",
      "Cloud SQL",
      "Cloud Run",
      "Cloud DLP",
      "Cloud Scheduler",
      "Secret Manager",
      "IAM",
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
    screens: 5,
    beats: [
      "At my company I build multi-agent systems: several agents, each with one job, passing work to each other until the outcome is done.",
      "In sales, Claude agents orchestrated with Paperclip collaborate end to end: one researches, one drafts the outreach, one follows up.",
      "For social media, agents plan, write, design and publish together, using image models like DALL·E and Stability AI, with rejected drafts looping back for another pass.",
      "n8n workflows carry the routine operations alongside them, such as invoice generation and document updates.",
    ],
    tools: [
      "Claude agents",
      "Multi-agent orchestration",
      "Paperclip",
      "n8n",
      "MCP",
      "Webhooks",
      "DALL·E",
      "Stability AI",
      "WordPress",
    ],
    projectIds: ["ai-agents"],
  },
  {
    id: "ai-security",
    n: "08",
    title: "AI security",
    era: "Work",
    years: "Now",
    theme: "night",
    screens: 5.2,
    beats: [
      "Now I build SecurePledge, my company's product, as its primary developer. It lets organizations use AI without handing over their sensitive data.",
      "Before a prompt leaves, the detection engine finds names, ID numbers and other sensitive values, and swaps them for placeholders.",
      "The model only ever sees the placeholders. When the reply comes back, the real values are put back in.",
      "Around that core: a browser extension, desktop agents, AI tool discovery, redaction, encrypted sharing, an admin console and a licensing server.",
    ],
    tools: [
      "AI governance",
      "Compliance (SOC 2, ISO 27001)",
      "HIPAA and GDPR basics",
      "PII/PHI detection",
      "Data masking and redaction",
      "Policy enforcement",
      "Shadow AI discovery",
      "Encryption (AES-256)",
      "Presidio",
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
