export const STORAGE_KEY = "waleed-portfolio-content";

export const DEFAULT_CONTENT = {
  name: "Waleed Ahmad Sofi",
  email: "waleedsofi89@gmail.com",
  phone: "+91 70067 77471",
  avatar: "/avatar.jpg",
  resume: "/Waleed_Ahmad_Sofi_Resume.pdf",
  heroWords: ["APIs", "databases", "CRUD services", "login systems"],
  role: "Waleed Ahmad Sofi, backend developer. I write the APIs and database code behind web apps, mostly in Node.js, Express and PostgreSQL.",
  aboutParagraphs: [
    "I'm a backend developer. I build REST APIs with Node.js and Express, store the data in PostgreSQL or Supabase, and test every endpoint in Postman before it ships.",
    "My code lives in Git and goes up to a GitHub repository, so every change is tracked. I'm deploying my servers on Render, Railway and AWS.",
    "I use Claude and Antigravity to review and tidy my code. I write the logic myself first, then use AI to catch mistakes and clean it up.",
  ],
  aboutBullets: [
    "CRUD endpoints with clear routes and correct status codes",
    "Input validation, so bad data never reaches the database",
    "Rate limiting, to slow down abuse and brute-force attempts",
    "Login and role-based access",
    "Access and refresh tokens, so logins stay short-lived but easy to renew",
    "Secure headers, CORS rules and secrets kept in environment variables",
    "Error handling that doesn't leak internals",
  ],
  skillGroups: [
    { name: "Backend", items: [{ label: "Node.js", icon: "node" }, { label: "Express", icon: "express" }, { label: "REST APIs" }, { label: "Postman" }] },
    { name: "Data", items: [{ label: "PostgreSQL", icon: "pg" }, { label: "Supabase", icon: "supa" }, { label: "MongoDB", icon: "mongo" }] },
    { name: "Front end", items: [{ label: "HTML", icon: "html" }, { label: "CSS", icon: "css" }, { label: "JavaScript", icon: "js" }] },
    { name: "Tools and AI", items: [{ label: "Docker", icon: "docker" }, { label: "Git", icon: "git" }, { label: "GitHub", icon: "github" }, { label: "Claude" }, { label: "Antigravity", glyph: "A" }] },
    { name: "Learning", learning: true, items: [{ label: "Redis", icon: "redis" }, { label: "AWS", glyph: "aws" }, { label: "Linux", glyph: "$_" }] },
  ],
  projects: [
    {
      kind: "Web platform", title: "Prolifier",
      text: "A social platform where founders and developers find co-founders, post updates, join groups and message each other.",
      points: ["Co-founder matching", "Feed, groups and direct messages", "Auth, realtime and file storage through Supabase"],
      chips: [{ label: "React", icon: "react" }, { label: "TypeScript", icon: "ts" }, { label: "Vite", icon: "vite" }, { label: "Node.js", icon: "node" }, { label: "Express", icon: "express" }, { label: "Supabase", icon: "supa" }, { label: "PostgreSQL", icon: "pg" }],
      github: "https://github.com/prolifier806/prolifier", preview: "",
      layers: [{ name: "Client", details: "React, TypeScript, Vite" }, { name: "API", details: "Node.js, Express" }, { name: "Data", details: "Supabase: PostgreSQL, Auth, Realtime, Storage" }],
    },
    {
      kind: "Company web app", title: "Manifesting Media app",
      text: "A web app for Manifesting Media. Team members sign in and see a dashboard for their role.",
      points: ["Four roles: developer, designer, manager, marketing", "Task and sprint tracking per role", "Notifications, profiles, settings and team management"],
      chips: [{ label: "HTML", icon: "html" }, { label: "CSS", icon: "css" }, { label: "JavaScript", icon: "js" }],
      github: "", preview: "",
      layers: [{ name: "Entry", details: "Landing page and login" }, { name: "Access", details: "One dashboard per role" }, { name: "Features", details: "Tasks, sprints, notifications, team management" }],
    },
    {
      kind: "Desktop software", title: "Windows application",
      text: "A Windows desktop app sold commercially with a premium licence.",
      points: ["Premium features unlock only with a valid licence", "Licence checks stop unlicensed use of the paid version"],
      chips: [{ label: "Windows" }, { label: "Desktop" }, { label: "Licensing" }],
      github: "", preview: "",
      layers: [{ name: "App", details: "Windows desktop software" }, { name: "Licensing", details: "Premium licence checks" }],
    },
  ],
  contacts: [
    { label: "Email", value: "waleedsofi89@gmail.com", href: "mailto:waleedsofi89@gmail.com", icon: "email" },
    { label: "Phone", value: "+91 70067 77471", href: "tel:+917006777471", icon: "phone" },
    { label: "LinkedIn", value: "Waleed Ahmad", href: "https://www.linkedin.com/in/waleed-ahmad-aa7a3b276", icon: "linkedin", external: true },
    { label: "GitHub", value: "waleed806", href: "https://github.com/waleed806", icon: "github", external: true },
    { label: "Instagram", value: "@_waleed806", href: "https://instagram.com/_waleed806", icon: "instagram", external: true },
  ],
};

export function loadContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_CONTENT, ...JSON.parse(saved) } : DEFAULT_CONTENT;
  } catch {
    return DEFAULT_CONTENT;
  }
}

export function saveContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}