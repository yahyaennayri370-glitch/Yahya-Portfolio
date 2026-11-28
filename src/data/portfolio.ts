export interface ProjectItem {
  id: string;
  title: string;
  category: "Data & AI" | "Full-Stack" | "Data & BI";
  year: string;
  summary: string;
  impact: string;
  stack: string[];
  accentColor: string;
  liveUrl: string;
  repoUrl: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Yahya Ennayri",
  shortName: "Yahya",
  role: "Data Analyst & Full-Stack Developer",
  location: "Errachidia, Maroc",
  phone: "+212 776 506 702",
  email: "yahyaennayri370@gmail.com",
  linkedin: "https://www.linkedin.com/in/yahya-ennayri-7a3a6b2a7/",
  github: "https://github.com/yahyaennayri370-glitch",
  bio: "Software Engineering graduate (LST, FST Errachidia) specializing in Data Analysis, Full-Stack development (React, Node.js, Django, SQL/NoSQL), and Generative AI automation.",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "C1" },
    { name: "English", level: "B2" },
  ],
};

export const NAV_LINKS = [
  { label: "Skills", href: "#craft", id: "craft" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "leadgen-maroc",
    title: "LeadGen Maroc — B2B AI Pipeline",
    category: "Data & AI",
    year: "2026",
    summary:
      "Automated Python pipeline collecting Moroccan businesses via Google Places API and generating AI-personalized outreach messages (Ollama & OpenAI) based on category, website, and Google rating.",
    impact: "Daily automated WhatsApp & Email reports via GitHub Actions",
    stack: ["Python", "Google Places API", "Ollama", "OpenAI", "GitHub Actions"],
    accentColor: "#DDFB52",
    liveUrl: "https://github.com/yahyaennayri370-glitch",
    repoUrl: "https://github.com/yahyaennayri370-glitch",
    featured: true,
  },
  {
    id: "fst-internships",
    title: "Internship Platform — FST Errachidia",
    category: "Full-Stack",
    year: "2026",
    summary:
      "Full-stack web platform for managing student internships with an online registration workflow, administrative dashboard, and automated participation analytics reports.",
    impact: "Centralized student & admin internship tracking",
    stack: ["Django", "Python", "SQL", "HTML5", "CSS3"],
    accentColor: "#C5B4FF",
    liveUrl: "https://github.com/yahyaennayri370-glitch",
    repoUrl: "https://github.com/yahyaennayri370-glitch",
    featured: true,
  },
  {
    id: "task-analytics-app",
    title: "Task & Productivity Analytics",
    category: "Full-Stack",
    year: "2026",
    summary:
      "Complete task management solution featuring real-time productivity analysis, statistical reports, and interactive data visualizations.",
    impact: "Real-time statistical tracking & MongoDB persistence",
    stack: ["Python", "React.js", "Node.js", "MongoDB"],
    accentColor: "#FF9B54",
    liveUrl: "https://github.com/yahyaennayri370-glitch",
    repoUrl: "https://github.com/yahyaennayri370-glitch",
  },
  {
    id: "signee-maroc-bi",
    title: "Client Performance Dashboards",
    category: "Data & BI",
    year: "2026",
    summary:
      "Web applications with automated REST API data extraction, ETL cleaning, and interactive dashboards built during my internship at Agence Signée Maroc.",
    impact: "Automated client KPI reporting & audience optimization",
    stack: ["Python", "REST API", "React.js", "Power BI", "ETL"],
    accentColor: "#7AE7C7",
    liveUrl: "https://github.com/yahyaennayri370-glitch",
    repoUrl: "https://github.com/yahyaennayri370-glitch",
  },
];

export const CRAFT_PILLARS = [
  {
    id: "data",
    badge: "Data & BI",
    accent: "#DDFB52",
    title: "Actionable insights from raw data",
    description:
      "Python (Pandas, NumPy), ETL & Data Cleaning, Matplotlib, Seaborn, Power BI, Tableau, Advanced Excel, and Statistics.",
    metrics: "Python • BI",
  },
  {
    id: "fullstack",
    badge: "Full-Stack",
    accent: "#C5B4FF",
    title: "Modern web & scalable backends",
    description:
      "React.js, JavaScript, HTML5/CSS3, Flutter (mobile), paired with Node.js, Django, PHP, REST APIs, SQL, MySQL, MongoDB, and Firebase.",
    metrics: "React • Django",
  },
  {
    id: "ai",
    badge: "AI & Automation",
    accent: "#FF9B54",
    title: "Generative AI & smart workflows",
    description:
      "Structured prompt engineering (ChatGPT, Claude, Ollama, OpenAI), automated pipelines, GitHub Actions, Git, and Docker.",
    metrics: "GenAI • CI/CD",
  },
];

export const EXPERIENCE = [
  {
    period: "Jan. 2026 — 2026",
    role: "Web & Data Development Intern",
    company: "Agence Signée Maroc",
    detail:
      "Built web applications with data extraction & processing, interactive client performance dashboards, and REST APIs for automated data collection.",
  },
  {
    period: "2026",
    role: "Photography & Digital Production Intern",
    company: "Agence Signée Maroc",
    detail:
      "Analyzed engagement metrics across digital content and optimized content strategies using audience data.",
  },
  {
    period: "2023 — 2026",
    role: "Licence Sciences et Techniques (LST) — Génie Logiciel",
    company: "FST Errachidia, Maroc",
    detail:
      "Graduate in Software Engineering. Key coursework: Data Structures, Algorithms, Advanced Databases, and Statistics.",
  },
  {
    period: "2023",
    role: "Baccalauréat — Sciences Physiques",
    company: "Lycée Bouzroual, Zagora, Maroc",
    detail:
      "Ongoing certifications: Python for Data Science (Coursera), Advanced SQL & Databases, Power BI Fundamentals (Microsoft Learn).",
  },
];
