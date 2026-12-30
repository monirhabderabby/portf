/**
 * All portfolio content lives here. Edit this file to make the site yours —
 * no environment variables, CMS, or backend required.
 */

/* ----------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------- */

export type SocialPlatform = "github" | "linkedin" | "x" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  /** Short name / initials shown in the navbar logo. */
  shortName: string;
  role: string;
  email: string;
  location: string;
  /** IANA timezone, e.g. "Europe/Berlin". Used for the live local-time card. */
  timezone: string;
  /** Human-friendly timezone label, e.g. "CET (UTC+1)". */
  timezoneLabel: string;
  availability: {
    available: boolean;
    label: string;
  };
  headline: {
    lead: string;
    highlight: string;
  };
  valueProposition: string;
  bio: string[];
  resumeUrl?: string;
}

export interface Metric {
  value: string;
  label: string;
  description: string;
}

export type FocusIcon = "layers" | "users" | "gauge" | "sparkles";

export interface FocusArea {
  icon: FocusIcon;
  title: string;
  description: string;
}

export type ProjectCategory = "SaaS" | "Full-Stack" | "Tools / Extensions";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  solution: string;
  highlights: string[];
  links: {
    live?: string;
    github?: string;
  };
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  impact: string[];
  stack: string[];
}

export type SkillIcon = "frontend" | "backend" | "devops" | "ai";

export interface SkillGroup {
  title: string;
  icon: SkillIcon;
  description: string;
  skills: string[];
}

export interface NavLink {
  id: string;
  label: string;
}

export interface Portfolio {
  profile: Profile;
  socials: SocialLink[];
  metrics: Metric[];
  focusAreas: FocusArea[];
  heroStack: string[];
  projectCategories: readonly ("All" | ProjectCategory)[];
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
  nav: NavLink[];
  contact: {
    heading: string;
    subheading: string;
    responseTime: string;
  };
}

/* ----------------------------------------------------------------------------
 * Content
 * ------------------------------------------------------------------------- */

export const portfolio: Portfolio = {
  profile: {
    name: "Alex Morgan",
    shortName: "AM",
    role: "Full-Stack Engineer & Technical Lead",
    email: "hello@alexmorgan.dev",
    location: "Lisbon, Portugal",
    timezone: "Europe/Lisbon",
    timezoneLabel: "WET (UTC+0)",
    availability: {
      available: true,
      label: "Available for freelance & leadership roles",
    },
    headline: {
      lead: "I build fast, reliable products",
      highlight: "and the teams that ship them.",
    },
    valueProposition:
      "Full-stack engineer and tech lead with 9+ years turning ambiguous ideas into production SaaS. I care about clean architecture, sharp UX, and shipping weekly.",
    bio: [
      "I'm a full-stack engineer who grew into technical leadership by obsessing over the boring parts: deploy pipelines, data models, and the handoff between design and code.",
      "Today I lead small, senior teams building B2B SaaS — owning architecture, mentoring engineers, and staying hands-on in the codebase every single week.",
    ],
    resumeUrl: undefined,
  },

  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/alexmorgan",
      handle: "@alexmorgan",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/alexmorgan",
      handle: "in/alexmorgan",
    },
    {
      platform: "x",
      label: "X / Twitter",
      href: "https://x.com/alexmorgan",
      handle: "@alexmorgan",
    },
  ],

  metrics: [
    {
      value: "9+",
      label: "Years experience",
      description: "Shipping production web software since 2016.",
    },
    {
      value: "24",
      label: "Products shipped",
      description: "SaaS apps, internal tools, and browser extensions.",
    },
    {
      value: "12",
      label: "Engineers led",
      description: "Across product squads and platform teams.",
    },
  ],

  focusAreas: [
    {
      icon: "layers",
      title: "Product architecture",
      description: "Scalable Next.js + Node systems with clear boundaries.",
    },
    {
      icon: "users",
      title: "Team leadership",
      description: "Hiring, mentoring, and lightweight engineering process.",
    },
    {
      icon: "gauge",
      title: "Performance",
      description: "Core Web Vitals, edge caching, and lean bundles.",
    },
    {
      icon: "sparkles",
      title: "AI features",
      description: "LLM-powered workflows that actually ship to users.",
    },
  ],

  heroStack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
    "tRPC",
    "Redis",
    "Docker",
    "AWS",
    "Vercel",
    "OpenAI",
    "Stripe",
  ],

  projectCategories: ["All", "SaaS", "Full-Stack", "Tools / Extensions"] as const,

  projects: [
    {
      slug: "relay-analytics",
      title: "Relay Analytics",
      tagline: "Privacy-first product analytics for B2B teams",
      description:
        "A lightweight analytics SaaS with real-time funnels, cohort retention, and a 1KB tracking script.",
      category: "SaaS",
      year: "2025",
      role: "Tech Lead · Architecture & Frontend",
      stack: ["Next.js", "TypeScript", "ClickHouse", "tRPC", "Tailwind CSS"],
      problem:
        "Mid-market SaaS teams wanted product analytics without heavyweight SDKs, cookie banners, or six-figure contracts.",
      solution:
        "Designed an event pipeline on ClickHouse with edge ingestion and a cookieless tracking script, paired with a fast, keyboard-first dashboard.",
      highlights: [
        "Sub-200ms p95 query time across 2B+ events",
        "Grew to 340 paying workspaces in 10 months",
        "Tracking script under 1KB gzipped",
      ],
      links: {
        live: "https://example.com",
        github: "https://github.com/alexmorgan",
      },
      featured: true,
    },
    {
      slug: "invoicely",
      title: "Invoicely",
      tagline: "Automated invoicing & payments for freelancers",
      description:
        "Recurring invoices, Stripe payouts, and smart reminders that cut average time-to-paid by 41%.",
      category: "SaaS",
      year: "2024",
      role: "Founding Engineer",
      stack: ["Next.js", "Stripe", "PostgreSQL", "Prisma", "Resend"],
      problem:
        "Freelancers lose hours every month chasing late payments across spreadsheets and email threads.",
      solution:
        "Built an invoicing engine with Stripe Connect, configurable reminder cadences, and a client portal that makes paying a one-click action.",
      highlights: [
        "41% faster average time-to-paid",
        "$4.2M processed in the first year",
        "Zero-downtime migrations with expand/contract pattern",
      ],
      links: {
        live: "https://example.com",
      },
      featured: true,
    },
    {
      slug: "orbit-crm",
      title: "Orbit CRM",
      tagline: "A real-time CRM for small sales teams",
      description:
        "Collaborative pipeline boards with live presence, offline support, and Gmail sync.",
      category: "Full-Stack",
      year: "2024",
      role: "Lead Engineer",
      stack: ["React", "Node.js", "WebSockets", "Redis", "PostgreSQL"],
      problem:
        "Sales teams were juggling stale spreadsheets and clunky enterprise CRMs that nobody wanted to open.",
      solution:
        "Shipped a real-time collaborative board using CRDT-backed state, optimistic UI, and a background sync worker for Gmail threads.",
      highlights: [
        "Live multiplayer presence with <50ms updates",
        "Offline-first: edits queue and reconcile on reconnect",
        "Adopted by 60+ teams during private beta",
      ],
      links: {
        github: "https://github.com/alexmorgan",
      },
    },
    {
      slug: "shipyard",
      title: "Shipyard",
      tagline: "Internal developer platform for preview environments",
      description:
        "One-click preview environments for every pull request, with seeded databases and automatic teardown.",
      category: "Full-Stack",
      year: "2023",
      role: "Platform Lead",
      stack: ["Go", "Docker", "Kubernetes", "Next.js", "AWS"],
      problem:
        "QA and design reviews were blocked on a single shared staging environment, slowing every release.",
      solution:
        "Built a platform that spins up isolated, seeded environments per PR and posts the URL back to GitHub — then cleans up on merge.",
      highlights: [
        "Release cadence moved from bi-weekly to daily",
        "Cut cloud spend 28% via automatic teardown",
        "Used by 45 engineers across 4 product squads",
      ],
      links: {
        github: "https://github.com/alexmorgan",
      },
    },
    {
      slug: "tabflow",
      title: "TabFlow",
      tagline: "Chrome extension for focused research sessions",
      description:
        "Groups, snoozes, and summarizes tabs with on-device AI so research stays organized.",
      category: "Tools / Extensions",
      year: "2025",
      role: "Solo Developer",
      stack: ["TypeScript", "Chrome APIs", "React", "IndexedDB", "OpenAI"],
      problem:
        "Researchers routinely end up with 80+ open tabs, losing context and grinding their browser to a halt.",
      solution:
        "An extension that auto-groups tabs by topic, snoozes inactive ones, and generates one-line summaries so you can safely close them.",
      highlights: [
        "12k+ weekly active users",
        "4.8★ average rating on the Chrome Web Store",
        "All tab data stays local in IndexedDB",
      ],
      links: {
        live: "https://example.com",
        github: "https://github.com/alexmorgan",
      },
    },
    {
      slug: "schema-lens",
      title: "Schema Lens",
      tagline: "VS Code extension to visualize Prisma schemas",
      description:
        "Interactive ER diagrams generated straight from your schema file, updated as you type.",
      category: "Tools / Extensions",
      year: "2023",
      role: "Creator & Maintainer",
      stack: ["TypeScript", "VS Code API", "React Flow", "Prisma"],
      problem:
        "Understanding relationships in large Prisma schemas meant scrolling through hundreds of lines of models.",
      solution:
        "A VS Code webview that parses the schema AST and renders a live, searchable ER diagram beside the editor.",
      highlights: [
        "30k+ installs on the VS Code Marketplace",
        "Parses 500-model schemas in under 100ms",
        "Open source with 20+ contributors",
      ],
      links: {
        github: "https://github.com/alexmorgan",
      },
    },
  ],

  experience: [
    {
      role: "Technical Lead",
      company: "Northwind Labs",
      location: "Remote",
      start: "2023",
      end: "Present",
      summary:
        "Leading a 7-person product squad building analytics and billing for a B2B SaaS platform.",
      impact: [
        "Re-architected the monolith into a modular Next.js + tRPC stack, cutting p95 page load by 52%.",
        "Introduced RFCs, trunk-based development, and preview environments — deploys went from weekly to 15+ per day.",
        "Hired and mentored 4 engineers; two promoted to senior within 18 months.",
      ],
      stack: ["Next.js", "tRPC", "PostgreSQL", "AWS"],
    },
    {
      role: "Senior Full-Stack Engineer",
      company: "Brightline",
      location: "Lisbon, PT",
      start: "2020",
      end: "2023",
      summary:
        "Core engineer on a fintech platform serving 200k+ small businesses.",
      impact: [
        "Led the payments revamp on Stripe Connect, increasing successful payouts by 18%.",
        "Built a shared design system adopted by 5 product teams, reducing UI bugs by 35%.",
        "Owned on-call reliability; drove uptime from 99.5% to 99.95%.",
      ],
      stack: ["React", "Node.js", "GraphQL", "Kubernetes"],
    },
    {
      role: "Full-Stack Engineer",
      company: "Pixelforge Studio",
      location: "Berlin, DE",
      start: "2018",
      end: "2020",
      summary:
        "Agency engineer shipping web apps for startups and scale-ups.",
      impact: [
        "Delivered 14 client products end-to-end, from discovery to launch.",
        "Introduced TypeScript and automated testing across the agency's projects.",
      ],
      stack: ["TypeScript", "React", "Express", "MongoDB"],
    },
    {
      role: "Frontend Developer",
      company: "Launchpad",
      location: "Berlin, DE",
      start: "2016",
      end: "2018",
      summary: "First engineering hire at an early-stage marketplace startup.",
      impact: [
        "Built the customer-facing web app from scratch to 50k monthly users.",
        "Improved Lighthouse performance scores from 48 to 96.",
      ],
      stack: ["JavaScript", "React", "Sass", "Firebase"],
    },
  ],

  skills: [
    {
      title: "Frontend",
      icon: "frontend",
      description: "Accessible, fast interfaces with great DX.",
      skills: [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "Radix UI",
        "TanStack Query",
        "Zustand",
      ],
    },
    {
      title: "Backend",
      icon: "backend",
      description: "Typed APIs and resilient services.",
      skills: [
        "Node.js",
        "tRPC",
        "GraphQL",
        "REST",
        "Go",
        "WebSockets",
        "Stripe",
        "Auth.js",
      ],
    },
    {
      title: "Database & DevOps",
      icon: "devops",
      description: "Data models and pipelines that scale.",
      skills: [
        "PostgreSQL",
        "Prisma",
        "Redis",
        "ClickHouse",
        "Docker",
        "Kubernetes",
        "AWS",
        "GitHub Actions",
      ],
    },
    {
      title: "AI & Tools",
      icon: "ai",
      description: "Practical AI and a sharp toolchain.",
      skills: [
        "OpenAI API",
        "Vercel AI SDK",
        "RAG pipelines",
        "pgvector",
        "Playwright",
        "Vitest",
        "Figma",
        "Linear",
      ],
    },
  ],

  nav: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],

  contact: {
    heading: "Let's build something great together.",
    subheading:
      "Have a product to ship, a team to level up, or an idea that needs a technical partner? My inbox is always open.",
    responseTime: "Usually replies within 24 hours",
  },
};
