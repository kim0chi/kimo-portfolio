// Single source of truth for portfolio content.
// Sourced from Benedict Gio B. Illustrisimo's updated CV (2026).

export const profile = {
  name: "Benedict Gio B. Illustrisimo",
  handle: "kim0chi",
  title: "Full-Stack Developer / AI Engineer",
  age: 22,
  tagline: "turning curiosity into code",
  location: "Lapu-Lapu City, Cebu, Philippines",
  email: "illustrisimo.jikimo@gmail.com",
  phone: "09765297831",
  links: {
    github: "https://github.com/kim0chi",
    linkedin: "https://www.linkedin.com/in/gio-illustrisimo-aa9a42133/",
    site: "https://k1m0.dev",
  },
  resume: "/Benedict Gio Illustrisimo CV.pdf",
}

export type Experience = {
  role: string
  org: string
  /** left empty when there's nothing useful to say */
  location: string
  period: string
  current?: boolean
  bullets: string[]
  tech: string[]
}

// Current roles first, then internships, then earlier work.
// The Evotech entry describes client work at a public level only: no seller data, internal systems or figures.
export const experience: Experience[] = [
  {
    role: "Junior Full-Stack Developer",
    org: "Evotech Software Solutions Inc.",
    location: "Cebu IT Park, Cebu City",
    period: "JUL 2026 — PRESENT",
    current: true,
    bullets: [
      "Develop Seller Investigators, Carbon6's platform that recovers reimbursements Amazon owes FBA sellers, with the Carbon6 team, in a Laravel, Vue 3 and MySQL codebase.",
      "Built and extended an internal email-campaign tool for the customer success team: audience targeting, scheduled and batched sending, delivery health checks that recover stalled sends, and outcome reports.",
      "Made the Python and Selenium automation behind the product more dependable.",
      "Fixed data-integrity and access-control issues in background jobs and admin workflows, backed by PHPUnit tests and static analysis in CI.",
    ],
    tech: ["PHP", "Laravel", "Vue 3", "MySQL", "Redis", "Python", "Selenium", "pytest", "GitHub Actions", "Docker"],
  },
  {
    role: "Lead Developer (Contract)",
    org: "OLTEK Solutions",
    location: "",
    period: "MAR 2026 — PRESENT",
    current: true,
    bullets: [
      "Lead development of Manifesto, which turns ocean-freight contract documents into structured, reviewable contract data: rates, lanes, validity windows and surcharges, each traced to its source.",
      "Designed the system: a Next.js review app, a FastAPI API on PostgreSQL, and a database-backed job queue that feeds the extraction workers.",
      "Grew it from the prototype that won OLTEK's Data: Logistics Automation Challenge in March 2026.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript", "LLMs"],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "SDAHA International",
    location: "Remote",
    period: "JAN 2025 — PRESENT",
    current: true,
    bullets: [
      "Build and run sdahacares.org for a Texas 501(c)(3) that helps families in Texas and the Philippines: online giving campaigns and private intake forms, live since September 2026.",
      "Built a staff portal for request triage, volunteers and campaign updates (in staging), and drafted the organisation's privacy and access policies with the founder.",
    ],
    tech: ["Next.js", "TypeScript", "Cloudflare Workers", "Cloudflare"],
  },
  {
    role: "Production Web & Mobile App Developer Intern",
    org: "Symph Inc.",
    location: "Cebu City",
    period: "NOV 2025 — APR 2026",
    bullets: [
      "Built and maintained Lesson Planner, a production web app for AI-assisted lesson planning, using Next.js, TypeScript, and modern UI libraries.",
      "Shipped UI improvements, v2 product features, admin tooling, performance optimizations, and backend logic changes from design and engineering specs.",
      "Applied company standards for code structure, naming, security, and deployment workflows.",
      "Worked in real-world production codebases with collaborative development and code reviews.",
    ],
    tech: ["Next.js", "TypeScript", "React", "Production"],
  },
  {
    role: "ServiceNow Developer Intern",
    org: "Rococo Global Technologies",
    location: "Cebu City",
    period: "JAN 2025 — MAY 2025",
    bullets: [
      "Project Manager & Lead Developer for a team of 7 interns delivering a ServiceNow web-based enrollment system.",
      "Designed the data model (Students, Courses, Sections, Enrollments) and built catalog items, Flow Designer workflows, and Business Rules / Script Includes to automate registration, waitlists, and approvals.",
      "Built a Service Portal / UI Builder front end with role-based access (ACLs) for students, faculty, and admins.",
    ],
    tech: ["ServiceNow", "Flow Designer", "JavaScript", "HTML/CSS"],
  },
  {
    role: "Customer Experience Agent",
    org: "Teleperformance",
    location: "Cebu City",
    period: "JUL 2023 — NOV 2023",
    bullets: [
      "Handled individual complaints with an open mind, asking detailed questions to understand issues.",
      "Monitored customer satisfaction metrics, identified trends, and developed strategies to address areas of concern.",
    ],
    tech: ["Support", "Communication"],
  },
]

export const education = {
  degree: "B.S. Computer Science",
  school: "University of Cebu — Lapu-Lapu & Mandaue",
  period: "2022 — 2026",
  coursework: [
    "Data Structures & Algorithms",
    "App Development",
    "Relational Databases",
    "Software Engineering",
    "Compiler Design",
    "Computer Organization",
    "Assembly",
    "Natural Language Processing",
    "Machine Learning",
    "Neural Networks",
  ],
  achievements: ["Dean's Lister — 5 semesters"],
}

export const certifications = [
  "DICT-ICTB02 — Basic Level of Software Engineering",
  "11th TOPCIT Philippines — Level 2 Passer",
]

export type SkillGroup = {
  label: string
  // level is a self-rated proficiency 0-100 used for the ASCII meters.
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: "LANGUAGES",
    skills: [
      { name: "Python", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "JavaScript", level: 80 },
      { name: "PHP", level: 70 },
      { name: "C#", level: 70 },
      { name: "Java", level: 60 },
      { name: "C", level: 55 },
    ],
  },
  {
    label: "FRAMEWORKS",
    skills: [
      { name: "React / Next.js", level: 85 },
      { name: "Laravel", level: 70 },
      { name: "Vue 3", level: 70 },
      { name: "FastAPI", level: 80 },
      { name: "Tailwind CSS", level: 85 },
      { name: ".NET / ASP.NET", level: 65 },
    ],
  },
  {
    label: "AI & AUTOMATION",
    skills: [
      { name: "LLMs / Agentic AI", level: 80 },
      { name: "Selenium", level: 75 },
      { name: "NLP", level: 75 },
      { name: "ASR (Whisper, T5, mT5)", level: 70 },
      { name: "RAG / Embeddings", level: 75 },
    ],
  },
]

// Flat skill tags shown as a marquee of capabilities.
export const skillTags = {
  Databases: ["PostgreSQL", "MySQL", "Redis", "SQLite", "Supabase", "Neon.Tech"],
  Deployment: ["Vercel", "Cloudflare", "Docker", "Azure", "GCP", "AWS", "DigitalOcean"],
  Tools: ["GitHub Actions", "pytest", "Postman", "ServiceNow", "Linux", "Jupyter"],
}

export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  tech: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
  award?: string
  /** Lifecycle status badge, e.g. "production" for actively-productionized work. */
  status?: string
  /** client or employer work: shown as "with the <team> team" */
  team?: string
}

export const projects: Project[] = [
  {
    id: "manifesto",
    title: "Manifesto",
    tagline: "AI document intelligence — hackathon winner",
    description:
      "Led development of an AI-powered system that extracts shipment details from 100–500 page contracts and manifests. Architected a FastAPI extraction pipeline with built-in validation and self-verification for accurate structured output, plus a cost-optimized LLM profiling algorithm balancing performance against inference cost.",
    tech: ["Next.js", "FastAPI", "LLMs", "React", "Tailwind", "shadcn/ui"],
    award: "Grand Prize — OLTEK Solutions: Data Logistics Automation Challenge",
    featured: true,
    status: "production",
    githubUrl: "https://github.com/kim0chi",
  },
  {
    id: "seller-investigators",
    title: "Seller Investigators",
    tagline: "Recovers the reimbursements Amazon owes FBA sellers",
    description:
      "Carbon6's service that investigates, files and manages Amazon FBA reimbursement cases for sellers. I work on it with the Carbon6 team: a Laravel, Vue 3 and MySQL platform with Python and Selenium automation.",
    tech: ["Laravel", "Vue 3", "MySQL", "Python", "Selenium"],
    liveUrl: "https://sellerinvestigators.com",
    team: "Carbon6",
  },
  {
    id: "lesson-planner",
    title: "Lesson Planner",
    tagline: "AI lesson plans, DLLs, presentations and quizzes for teachers",
    description:
      "A production web app that makes curriculum-aligned lesson plans, DLLs, presentations and quizzes. I built UI improvements, v2 features, admin tooling and performance work with the Symph team.",
    tech: ["Next.js", "TypeScript", "React"],
    liveUrl: "https://www.lessonplanner.org/v2",
    team: "Symph",
  },
  {
    id: "sdaha",
    title: "SDAHA International",
    tagline: "Nonprofit website, giving campaigns and staff portal",
    description:
      "The website and operations platform for a Texas 501(c)(3) that helps families in Texas and the Philippines. The public site runs donation campaigns and private intake forms for assistance, volunteers and nominations, and has been live since September 2026. A staff portal behind Cloudflare Access handles request triage, a volunteer pipeline and campaign updates through a Workers and D1 API (in staging).",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Vitest"],
    liveUrl: "https://sdahacares.org",
    status: "live",
  },
  {
    id: "kimo",
    title: "Kimo",
    tagline: "Self-hosted learning and work dashboard",
    description:
      "A private workspace that reads my Markdown notebooks in place and turns them into a study system: spaced-repetition flashcards, write-from-memory exercises, and in-browser code labs that run JavaScript, TypeScript, Python, PHP and SQL through WebAssembly. It also tracks tasks and ideas and queues learning jobs for AI coding agents, which commit reviewable guides on their own branches.",
    tech: ["Nuxt 4", "Vue 3", "TypeScript", "SQLite", "Tailwind CSS", "WebAssembly", "Docker"],
    status: "self-hosted",
  },
  {
    id: "dex",
    title: "Dex",
    tagline: "Agentic AI document intelligence",
    description:
      "An AI agent that automates document triage, preprocessing, layout analysis, component identification, classification, and structured content extraction — built on LangGraph, RAG, and vector embeddings with contextual understanding and document versioning.",
    tech: ["LangGraph", "RAG", "Vector Embeddings", "LLMs", "Python"],
    featured: true,
    status: "production",
    githubUrl: "https://github.com/kim0chi",
  },
  {
    id: "pulox",
    title: "Pulox",
    tagline: "Hybrid post-ASR correction & summarization",
    description:
      "A post-ASR error-correction and summarization pipeline for English–Tagalog classroom lecture transcripts. Combines Whisper, Wav2Vec 2.0, mT5, and T5 with inference-API LLMs (Gemini, Groq, OpenAI) for refinement, served over authenticated FastAPI endpoints.",
    tech: ["Next.js", "Python", "FastAPI", "Whisper", "Supabase", "GCP"],
    image: "/pulox-logo.webp",
    liveUrl: "https://pulox-kim0chis-projects.vercel.app/",
    githubUrl: "https://github.com/kim0chi/Pulox",
  },
  {
    id: "gradiant",
    title: "Gradiant",
    tagline: "Real-time grading PWA for teachers",
    description:
      "A Progressive Web App that helps teachers record grades, monitor attendance, generate reports, and analyze class performance trends in real time — eliminating manual spreadsheet grading with one platform that works on desktop and mobile.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    image: "/gradiant-logo.webp",
    liveUrl: "https://v0-maintenance-page-design-beta.vercel.app/",
    githubUrl: "https://github.com/kim0chi/gradiant",
  },
  {
    id: "campusflow",
    title: "CampusFlow",
    tagline: "Multi-approval enrollment system",
    description:
      "A student enrollment system with a multi-approval workflow and role-based access control, built on ASP.NET Core MVC with a PostgreSQL database and deployed to Azure.",
    tech: ["ASP.NET Core", "C#", "Razor Pages", "PostgreSQL", "Azure"],
    image: "/CampusFlow.webp",
    // no link for now: the Azure demo is down and the repo is private
  },
  {
    id: "bisaya-sentiment",
    title: "Bisaya Sentiment Analysis",
    tagline: "Cebuano NLP classifier",
    description:
      "A sentiment-analysis model for the Cebuano (Bisaya) language: scraped and gathered 20,000+ local news articles, preprocessed the text, and trained a classifier to detect positive and negative sentiment.",
    tech: ["Python", "NLP", "Machine Learning", "Web Scraping"],
    githubUrl: "https://github.com/kim0chi",
  },
]

export type Achievement = {
  id: string
  title: string
  event?: string
  result: string
  role?: string
  team?: string
  org?: string
  date?: string
  members?: string[]
  description: string
  image?: string
}

export const achievements: Achievement[] = [
  {
    id: "oltek",
    title: "OLTEK Solutions — Data: Logistics Automation Challenge",
    event: "Pro Paper Tech Competition",
    result: "Grand Prize Champion · ₱50,000",
    role: "Lead Developer",
    team: "AGENTX44",
    date: "March 2026",
    description:
      "As lead developer of team AGENTX44, I designed and built our solution end-to-end — a pipeline that turns dense logistics documents into clean, structured, business-ready data (productized as Manifesto). Beyond the technical win, it sharpened my leadership, collaboration, and problem-solving under pressure. A memorable milestone that keeps me building solutions that matter — and one I couldn't have reached without the whole team's ideas, time, and effort.",
    image: "/Oltek-web.webp",
  },
  {
    id: "lambo-2026",
    title: "LAMBO 2026 — AI-Powered Business Case Competition",
    event: "Cebu's AI Business Summit",
    result: "Top 10 · Semifinalist (Wildcard) — of 30 teams",
    role: "Data Analyst & Lead Developer",
    team: "SiXeven",
    org: "Representing University of Cebu — Lapu-Lapu & Mandaue Campus",
    date: "2026",
    members: [
      "Benedict Gio B. Illustrisimo",
      "Nathanael L. Larida",
      "Matt Alexius Y. Merano",
      "Raj Efpi O. Tag-at",
    ],
    description:
      "Representing UC Lapu-Lapu & Mandaue as team SiXeven, we advanced to the Semifinals (Top 10, Wildcard) out of 30 teams drawn from Cebu's top schools and competitors. Round after round we designed and pitched AI-powered business solutions case by case — each grounded in the realities of Filipino businesses: local market dynamics, operating constraints, data availability, and SME-friendly budgets, so every recommendation was practical and adoptable, not just technically impressive.",
    image: "/Lambo-web.webp",
  },
]
