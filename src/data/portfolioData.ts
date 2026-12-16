import owaspLlm from "../content/blog/owasp-llm-top-10-attacks.md?raw";
import agentic from "../content/blog/agentic-ai-attacks.md?raw";
import mcp from "../content/blog/mcp-attacks.md?raw";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  stage: string; // timeline stage whose scene illustrates it
  freeze: number; // scene progress shown as the still on simple-mode pages
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  // Detailed fields for subpages
  longDescription?: string;
  techStackDetails?: string[];
  keyFeatures?: string[];
  challengesAndSolutions?: { challenge: string; solution: string }[];
  impactOrMetrics?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  duration: string;
  location: string;
  description: string[];
  skills: string[];
  // Detailed fields for subpages
  longDescription?: string;
  projectIds?: string[];
  contributions?: string[];
}

export interface Education {
  school: string;
  place: string;
  degree: string;
  years: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  readTime: string;
  tags: string[];
  category: string;
  coverImage?: string;
  content: string; // Markdown or detailed text content
  links?: { label: string; url: string }[]; // copies on other platforms
}

export interface PortfolioData {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  location: string;
  avatarUrl?: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
    twitter?: string;
  };
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  blogs: BlogPost[];
}

// Long articles live as Markdown so they can be pasted onto other platforms unchanged.
const article = (raw: string) => ({
  content: raw.replace(/^# .*\n+/, "").trim(),
  readTime: `${Math.round(raw.split(/\s+/).length / 220)} min read`,
});

export const portfolioData: PortfolioData = {
  name: "Vidit Saxena",
  title: "Vidit Saxena",
  subtitle: "Software Engineer · AI Security",
  bio: "I build software that lets organizations use AI without exposing their sensitive data: detection, masking, and the governance controls around them. Before that, I built enterprise systems, from a queue platform for India's largest bank to cloud billing and data-classification pipelines.",
  location: "India",
  socials: {
    github: "https://github.com/e-avi",
    linkedin: "https://www.linkedin.com/in/vidit-saxena-54a489251",
    email: "mailto:saxenavidit2312@gmail.com",
  },
  skills: [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "Java", "Python", "Go", "SQL"],
    },
    {
      category: "Frameworks",
      skills: ["React", "Node.js", "Spring Boot", "Flask", "FastAPI"],
    },
    {
      category: "Data & messaging",
      skills: [
        "PostgreSQL",
        "Oracle",
        "MongoDB",
        "Redis",
        "BullMQ",
        "Kafka",
        "WebSockets",
        "MinIO",
      ],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "Docker",
        "BigQuery",
        "Cloud Run",
        "Cloud DLP",
        "Cloud SQL",
        "Cloud Billing",
        "IAM",
        "Secret Manager",
        "AWS EC2",
        "AWS RDS",
      ],
    },
    {
      category: "AI & security",
      skills: [
        "Microsoft Presidio",
        "spaCy",
        "PII detection",
        "Claude agents",
        "Paperclip",
        "n8n",
      ],
    },
  ],
  experience: [
    {
      id: "naks-digital",
      role: "Software Engineer & AI Consultant",
      company: "Naks Digital Consulting Pvt. Ltd.",
      duration: "Jan 2025 – Present",
      location: "India",
      description: [
        "Building SecurePledge, the company's AI data-security suite, as its primary developer.",
        "Built a queue management system from scratch in a team of 6–7 for India's largest bank, now live in 20,000+ branches.",
        "Built a Google Cloud billing platform and an organization-wide Drive classification pipeline.",
      ],
      skills: [
        "Node.js",
        "React",
        "Go",
        "Spring Boot",
        "Kafka",
        "Python",
        "GCP",
      ],
      longDescription:
        "My first and current role. I started on existing products, adding features to an advertising platform and an artist platform, then helped build a bank-wide queue system from scratch and supported it in production. Since then I have built cloud products, set up multi-agent systems for our own operations, and now build SecurePledge, the company's own product.",
      projectIds: [
        "securepledge",
        "queue-management",
        "gcp-billing",
        "drive-classification",
        "ooh-platform",
        "artist-platform",
        "ai-agents",
      ],
      contributions: [
        "Built SecurePledge, a product suite that lets organizations use AI without exposing sensitive data, as its primary developer (Node.js, React, Go, MongoDB, Redis, BullMQ, MinIO).",
        "Built its PII detection engine on Microsoft Presidio and spaCy, adding 59 ID recognizers covering 18 countries, custom patterns and risk scoring.",
        "Built a queue management system from scratch in a team of 6–7 for India's largest bank, now live in 20,000+ branches handling 500,000+ daily footfall.",
        "Built real-time token updates to counters and branch displays using Kafka and WebSockets, and deployed and supported the system in production.",
        "Built a Google Cloud billing platform from scratch, now used to serve a partner's 1,000+ customers.",
        "Built a GCP pipeline that classifies and labels Google Drive files by sensitivity, rolled out across the whole organization.",
        "Automated routine operations with n8n, and built end-to-end sales and social media pipelines with Claude agents orchestrated by Paperclip.",
      ],
    },
  ],
  education: [
    {
      school: "Raja Balwant Singh Engineering Technical Campus",
      place: "Agra, Uttar Pradesh",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      years: "2021 – 2025",
    },
  ],
  projects: [
    {
      id: "securepledge",
      title: "SecurePledge",
      description:
        "A product suite that lets organizations use AI without exposing sensitive data. I am its primary developer.",
      tags: ["Node.js", "React", "Go", "MongoDB", "Redis"],
      stage: "ai-security",
      freeze: 0.715,
      role: "Primary developer",
      featured: true,
      longDescription:
        "SecurePledge is my company's product, and I am its primary developer. It sits between people and AI tools: it finds sensitive values in prompts and files, masks or blocks them before they reach a model, and gives administrators the policy controls, inventory and evidence they need to govern how AI is used.",
      techStackDetails: [
        "Node.js and React (services and consoles)",
        "Go (macOS and Windows desktop agent)",
        "MongoDB, Redis and BullMQ (data and job queues)",
        "MinIO (file storage)",
        "Microsoft Presidio and spaCy (detection engine)",
      ],
      keyFeatures: [
        "Detection engine: Microsoft Presidio and spaCy, 59 added ID recognizers for 18 countries, custom patterns, an optional second model and risk scoring.",
        "Masker: an AI chat for OpenAI, Anthropic and Gemini with the customer's own key. Sensitive values become placeholders and are restored in replies, including PDF and image attachments.",
        "Protector: a Chrome extension that monitors, anonymizes or restricts prompts, and a macOS and Windows desktop agent built on accessibility features.",
        "AI Discovery: an inventory of the AI tools in use, from a catalog of 26, with PDF and CSV reports.",
        "Redactor: permanent removal of sensitive data from PDFs and images, with OCR.",
        "Encryptor: AES-256-GCM encrypted sharing with one-time download, for PDFs up to 2 GB.",
        "Governor: policy, users and seats, a risk dashboard, Google and Microsoft sign-in, and SOC 2 / ISO 27001 evidence reports.",
        "Central server and licensing service: clients buy licenses and manage them per seat.",
      ],
      challengesAndSolutions: [
        {
          challenge:
            "A prompt must never slip through unchecked when detection is unavailable.",
          solution:
            "The gateway refuses prompts while the detection engine is down instead of passing them through.",
        },
        {
          challenge:
            "A reply full of placeholders is useless to the person who asked.",
          solution:
            "Values are swapped for placeholders such as <PERSON_1> before the prompt leaves, and put back into the model's reply on the way in.",
        },
      ],
      impactOrMetrics: [
        "59 added ID recognizers covering 18 countries",
        "A catalog of 26 AI tools, 7 confirmed on real devices",
        "Works with OpenAI, Anthropic and Gemini",
      ],
    },
    {
      id: "queue-management",
      title: "Bank queue management system",
      description:
        "Built from scratch in a team of 6–7 for India's largest bank. Now live in 20,000+ branches, handling 500,000+ daily footfall.",
      tags: ["Spring Boot", "React", "Oracle", "Kafka", "WebSockets"],
      stage: "architecture",
      freeze: 0.7,
      role: "Developer across all five applications",
      featured: true,
      longDescription:
        "A queue system for India's largest bank, built from scratch by a team of 6–7 developers including the software architect. A customer books an appointment, activates a token at the branch, watches for their turn on the TV display and is called to a counter, while managers follow it all on dashboards. I worked on all five applications and every layer, worked on the Kafka and socket parts, and handled deployment and production support.",
      techStackDetails: [
        "Spring Boot (services)",
        "Oracle with stored procedures (data)",
        "React (all five front ends)",
        "Kafka and WebSockets (real-time token updates)",
      ],
      keyFeatures: [
        "Appointment booking: the public-facing module where customers book a visit.",
        "Token activation: activates an appointment at the branch and adds the token to the queue.",
        "TV display: shows the queue and what each counter is serving, and announces each new turn.",
        "Counter calling: used by staff at bank counters to call and attend customers.",
        "Dashboards: branch statistics for branch managers and for district, zonal and central heads.",
      ],
      impactOrMetrics: [
        "Live in 20,000+ branches",
        "500,000+ daily footfall",
        "Five applications, built from scratch",
      ],
    },
    {
      id: "gcp-billing",
      title: "Google Cloud billing platform",
      description:
        "Built for a Google Cloud partner: customer onboarding and per-project billing. Serves the partner's 1,000+ customers.",
      tags: ["Node.js", "React", "BigQuery", "Cloud SQL"],
      stage: "cloud",
      freeze: 0.63,
      role: "Developer",
      longDescription:
        "Google Cloud partners need to onboard customers and bill them per project, which the Google Cloud console does not do for them. I built this platform from scratch. It onboards customers, pulls their usage costs, applies the partner's margins and discounts, and creates invoices.",
      techStackDetails: [
        "Node.js and React",
        "BigQuery and Cloud Billing (usage costs)",
        "Cloud SQL (application data)",
        "IAM (access)",
      ],
      keyFeatures: [
        "Customer onboarding.",
        "Per-project billing built from collected usage costs.",
        "Partner margins and discounts applied to each bill.",
        "Invoice generation.",
      ],
      impactOrMetrics: [
        "Serves a partner with 1,000+ customers",
        "Built from scratch",
      ],
    },
    {
      id: "drive-classification",
      title: "Drive classification pipeline",
      description:
        "Classifies and labels Google Drive files by sensitivity, rolled out across the whole organization.",
      tags: ["Python", "Cloud Run", "Cloud DLP", "BigQuery"],
      stage: "cloud",
      freeze: 0.92,
      role: "Developer",
      longDescription:
        'A Google Cloud pipeline that finds sensitive files in Google Drive and labels them. Pattern and keyword rules run first, such as SSN formats and "Confidential" markers, then Cloud DLP, with confidence logic on top. The highest sensitivity found wins. Every decision is written to BigQuery for audit.',
      techStackDetails: [
        "Python (Flask / FastAPI) on Cloud Run",
        "Cloud DLP, Drive API and Admin SDK",
        "BigQuery (audit log)",
        "Cloud Scheduler, Secret Manager and IAM",
      ],
      keyFeatures: [
        "Classifies files with pattern rules first, then Cloud DLP; the highest sensitivity wins.",
        "Reads Google-native documents, Office files and text PDFs.",
        "Applies Drive labels and writes one BigQuery audit row per decision.",
        "Lists users with the Admin SDK and acts on their behalf through a service account.",
        "Scans new and changed files every five hours, and backfilled existing files.",
      ],
      challengesAndSolutions: [
        {
          challenge: "One unreadable file should not stop a whole scan.",
          solution:
            "A bad file is logged and skipped, and the batch carries on.",
        },
        {
          challenge:
            "Labeling a whole organization's files is risky to get wrong.",
          solution:
            "It ran first on a small test group, with results reviewed by hand and the rules tuned, before rolling out to everyone.",
        },
        {
          challenge:
            "A service that reads everyone's files has to be locked down.",
          solution:
            "Secrets live in Secret Manager, IAM is least-privilege, and alerting and a budget alert watch the service.",
        },
      ],
      impactOrMetrics: [
        "Rolled out across the whole organization",
        "Scans new and changed files every five hours",
        "An audit row for every labeling decision",
      ],
    },
    {
      id: "ooh-platform",
      title: "Out-of-home advertising platform",
      description:
        "A multi-tenant platform used daily by 200+ people across 4 companies. I added features, including geo-fenced photo capture, and fixed bugs.",
      tags: ["React", "Node.js", "PostgreSQL", "Kafka"],
      stage: "real-world",
      freeze: 0.66,
      role: "Developer, frontend and backend",
      longDescription:
        "My first project. A multi-tenant product used by out-of-home advertising companies, with four roles: operators manage their sites, support staff photograph sites and update them with geo-tags, sales manage their sites, and executives follow status on a dashboard. The product already existed; I added features and fixed bugs.",
      techStackDetails: ["React", "Node.js", "PostgreSQL", "Kafka"],
      keyFeatures: [
        "Role-based access for operators, support, sales and executives.",
        "Geo-fenced photo capture: site photos can only be taken and uploaded from inside the site's location.",
        "Lazy loading to keep data-heavy screens responsive.",
        "Introduced Kafka with the team to handle the high data volume.",
      ],
      impactOrMetrics: ["200+ daily users", "Used by 4 companies"],
    },
    {
      id: "artist-platform",
      title: "Content platform for artists",
      description:
        "Built content uploads, live video streaming and event bookings, almost from scratch, on React, Node.js and AWS.",
      tags: ["React", "Node.js", "AWS"],
      stage: "real-world",
      freeze: 0.92,
      role: "Developer",
      longDescription:
        "A platform with logins for artists, audiences and organizations. Artists post content and stream video; there is a free tier and a paid tier for each artist at a rate the artist sets, and organizations can hire artists to perform at their events. I joined the existing product and built uploads, live streaming and bookings almost from scratch. It was also my first cloud work.",
      techStackDetails: ["React", "Node.js", "AWS EC2 and RDS", "AWS storage"],
      keyFeatures: [
        "Live video streaming, built largely from scratch.",
        "Content uploads for artists to publish their work.",
        "A booking flow through which organizations hire artists for events.",
      ],
    },
    {
      id: "ai-agents",
      title: "In-house AI agents",
      description:
        "Multi-agent systems: Claude agents on Paperclip collaborating on sales and social media, plus n8n workflows for routine operations.",
      tags: ["n8n", "Claude", "Paperclip"],
      stage: "agentic-ai",
      freeze: 0.92,
      role: "Builder",
      longDescription:
        "Multi-agent systems built in-house for my company's own operations. Claude agents, orchestrated with Paperclip, each take one job and hand work to each other until the outcome is done, in a sales pipeline and a social media pipeline. Routine work runs through n8n workflows.",
      techStackDetails: [
        "Claude agents and Paperclip (orchestration)",
        "n8n and webhooks (workflows)",
        "MCP (connecting agents to tools)",
        "DALL·E and Stability AI (images)",
        "WordPress (publishing)",
      ],
      keyFeatures: [
        "n8n workflows for invoice generation and document updates.",
        "An end-to-end sales agent pipeline on Claude agents and Paperclip.",
        "An end-to-end social media manager pipeline on Claude agents and Paperclip.",
      ],
    },
  ],
  blogs: [
    {
      id: "owasp-top-10-llm-attacks",
      links: [
        {
          label: "DEV Community",
          url: "https://dev.to/avi_dit/owasp-top-10-for-llm-applications-2026-attacks-examples-and-defenses-3gb3",
        },
      ],
      title:
        "OWASP Top 10 for LLM Applications 2026: Attacks, Examples and Defenses",
      summary:
        "All ten LLM security risks in the 2026 OWASP list, from prompt injection to improper output handling, with attack examples, defenses and hands-on labs in AI Goat.",
      tags: ["LLM Security", "OWASP", "Prompt Injection", "AI Goat"],
      category: "AI Security",
      ...article(owaspLlm),
    },
    {
      id: "agentic-ai-attacks",
      links: [
        {
          label: "DEV Community",
          url: "https://dev.to/avi_dit/agentic-ai-attacks-the-owasp-top-10-for-agentic-applications-2026-explained-222f",
        },
      ],
      title:
        "Agentic AI Attacks: The OWASP Top 10 for Agentic Applications (2026) Explained",
      summary:
        "How AI agents get attacked: goal hijack, tool misuse, memory poisoning, rogue agents and more, with scenarios, real incidents and practical defenses.",
      tags: ["Agentic AI", "OWASP", "AI Agents", "AI Goat"],
      category: "AI Security",
      ...article(agentic),
    },
    {
      id: "mcp-attacks",
      links: [
        {
          label: "DEV Community",
          url: "https://dev.to/avi_dit/mcp-security-model-context-protocol-attacks-and-how-to-stop-them-7i8",
        },
      ],
      title:
        "MCP Security: Model Context Protocol Attacks and How to Stop Them",
      summary:
        "Tool poisoning, rug pulls, lookalike servers, remote code execution and malicious packages: the main MCP attacks, the OWASP MCP Top 10 and how to defend.",
      tags: ["MCP", "Tool Poisoning", "AI Security", "OWASP"],
      category: "AI Security",
      ...article(mcp),
    },
  ],
};
