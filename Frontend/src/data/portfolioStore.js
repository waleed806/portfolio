import {
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSupabase,
  SiDocker,
  SiGit,
  SiJavascript,
  SiReact,
  SiMongodb,
  SiHtml5,
  SiGithub,
  SiTypescript,
  SiVite,
  SiRedis,
  SiPython,
  SiNextdotjs,
  SiTailwindcss,
  SiLinux,
  SiGraphql,
  SiPrisma,
} from "react-icons/si";
import { FaAws, FaLinkedinIn, FaInstagram, FaCss3Alt, FaGlobe, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone, FiLink, FiMapPin } from "react-icons/fi";

export const STORAGE_KEY = "portfolio_cms_data_v1";
export const TOKEN_KEY = "portfolio_admin_token_v1";
export const REFRESH_TOKEN_KEY = "portfolio_admin_refresh_v1";
export const DATA_UPDATED_EVENT = "portfolio-data-updated";
const API_BASE = import.meta.env.VITE_API_URL || "/api";

export const TECH_ICONS = {
  node: { component: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  express: { component: SiExpress, color: "#111111", label: "Express" },
  pg: { component: SiPostgresql, color: "#4169E1", label: "PostgreSQL" },
  supa: { component: SiSupabase, color: "#3FCF8E", label: "Supabase" },
  docker: { component: SiDocker, color: "#2496ED", label: "Docker" },
  git: { component: SiGit, color: "#F05032", label: "Git" },
  js: { component: SiJavascript, color: "#D4A800", label: "JavaScript" },
  react: { component: SiReact, color: "#149ECA", label: "React" },
  mongo: { component: SiMongodb, color: "#47A248", label: "MongoDB" },
  html: { component: SiHtml5, color: "#E34F26", label: "HTML5" },
  css: { component: FaCss3Alt, color: "#663399", label: "CSS3" },
  ts: { component: SiTypescript, color: "#3178C6", label: "TypeScript" },
  vite: { component: SiVite, color: "#9135FF", label: "Vite" },
  redis: { component: SiRedis, color: "#FF4438", label: "Redis" },
  github: { component: SiGithub, color: "#111111", label: "GitHub" },
  python: { component: SiPython, color: "#3776AB", label: "Python" },
  nextjs: { component: SiNextdotjs, color: "#111111", label: "Next.js" },
  tailwind: { component: SiTailwindcss, color: "#06B6D4", label: "Tailwind CSS" },
  linux: { component: SiLinux, color: "#111111", label: "Linux" },
  aws: { component: FaAws, color: "#FF9900", label: "AWS" },
  graphql: { component: SiGraphql, color: "#E10098", label: "GraphQL" },
  prisma: { component: SiPrisma, color: "#2D3748", label: "Prisma" },
};

export const CONTACT_ICONS = {
  mail: { component: FiMail, label: "Email" },
  phone: { component: FiPhone, label: "Phone" },
  linkedin: { component: FaLinkedinIn, label: "LinkedIn" },
  github: { component: SiGithub, label: "GitHub" },
  instagram: { component: FaInstagram, label: "Instagram" },
  twitter: { component: FaTwitter, label: "Twitter / X" },
  globe: { component: FaGlobe, label: "Website" },
  link: { component: FiLink, label: "Link" },
  pin: { component: FiMapPin, label: "Location" },
};

export const DEFAULT_PORTFOLIO_DATA = {
  site: {
    brandName: "Waleed Ahmad Sofi",
    navLinks: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    resumeLabel: "Resume",
    resumeUrl: "/Waleed_Ahmad_Sofi_Resume.pdf",
    footerText: "© 2026 Waleed Ahmad Sofi",
  },
  hero: {
    headingLine1: "Hi, I'm Waleed.",
    headingLine2Prefix: "I build",
    rotatingWords: ["APIs", "databases", "CRUD services", "login systems"],
    roleText:
      "Waleed Ahmad Sofi, backend developer. I write the APIs and database code behind web apps, mostly in Node.js, Express and PostgreSQL.",
    primaryCtaLabel: "See my projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Contact me",
    secondaryCtaHref: "#contact",
    stackLabel: "Stack",
    stackIcons: ["node", "express", "pg", "supa", "docker", "git", "js", "react"],
    avatarUrl: "/avatar.jpg",
    avatarAlt: "Portrait of Waleed Ahmad Sofi",
    codeFilename: "routes/users.js",
    codeSnippet: `router.post('/users', create)\nrouter.get('/users/:id', read)\nrouter.put('/users/:id', update)\nrouter.delete('/users/:id', remove)`,
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a backend developer. I build REST APIs with Node.js and Express, store the data in PostgreSQL or Supabase, and test every endpoint in Postman before it ships.",
      "My code lives in Git and goes up to a GitHub repository, so every change is tracked. I'm deploying my servers on Render, Railway and AWS.",
      "I use Claude and Antigravity to review and tidy my code. I write the logic myself first, then use AI to catch mistakes and clean it up.",
    ],
    codeFilename: "auth.js",
    codeSnippet: `const token = jwt.sign(
  { id: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
)
req.user = jwt.verify(token, secret)`,
    checklistHeading: "What goes into every backend I build:",
    checklistItems: [
      "CRUD endpoints with clear routes and correct status codes",
      "Input validation, so bad data never reaches the database",
      "Rate limiting, to slow down abuse and brute-force attempts",
      "Login and role-based access",
      "Access and refresh tokens, so logins stay short-lived but easy to renew",
      "Secure headers, CORS rules and secrets kept in environment variables",
      "Error handling that doesn't leak internals",
    ],
  },
  skills: {
    title: "Skills",
    categories: [
      {
        name: "Backend",
        learning: false,
        items: [
          { label: "Node.js", icon: "node", glyph: "" },
          { label: "Express", icon: "express", glyph: "" },
          { label: "REST APIs", icon: "", glyph: "" },
          { label: "Postman", icon: "", glyph: "" },
        ],
      },
      {
        name: "Data",
        learning: false,
        items: [
          { label: "PostgreSQL", icon: "pg", glyph: "" },
          { label: "Supabase", icon: "supa", glyph: "" },
          { label: "MongoDB", icon: "mongo", glyph: "" },
        ],
      },
      {
        name: "Front end",
        learning: false,
        items: [
          { label: "HTML", icon: "html", glyph: "" },
          { label: "CSS", icon: "css", glyph: "" },
          { label: "JavaScript", icon: "js", glyph: "" },
        ],
      },
      {
        name: "Tools and AI",
        learning: false,
        items: [
          { label: "Docker", icon: "docker", glyph: "" },
          { label: "Git", icon: "git", glyph: "" },
          { label: "GitHub", icon: "github", glyph: "" },
          { label: "Claude", icon: "", glyph: "" },
          { label: "Antigravity", icon: "", glyph: "A" },
        ],
      },
      {
        name: "Learning",
        learning: true,
        items: [
          { label: "Redis", icon: "redis", glyph: "" },
          { label: "AWS", icon: "", glyph: "aws" },
          { label: "Linux", icon: "", glyph: "$_" },
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    items: [
      {
        kind: "Web platform",
        title: "Prolifier",
        text: "A social platform where founders and developers find co-founders, post updates, join groups and message each other.",
        points: [
          "Co-founder matching",
          "Feed, groups and direct messages",
          "Auth, realtime and file storage through Supabase",
        ],
        chips: [
          { label: "React", icon: "react", glyph: "" },
          { label: "TypeScript", icon: "ts", glyph: "" },
          { label: "Vite", icon: "vite", glyph: "" },
          { label: "Node.js", icon: "node", glyph: "" },
          { label: "Express", icon: "express", glyph: "" },
          { label: "Supabase", icon: "supa", glyph: "" },
          { label: "PostgreSQL", icon: "pg", glyph: "" },
        ],
        github: "https://github.com/prolifier806/prolifier",
        preview: "",
        layers: [
          { name: "Client", detail: "React, TypeScript, Vite" },
          { name: "API", detail: "Node.js, Express" },
          { name: "Data", detail: "Supabase: PostgreSQL, Auth, Realtime, Storage" },
        ],
      },
      {
        kind: "Company web app",
        title: "Manifesting Media app",
        text: "A web app for Manifesting Media. Team members sign in and see a dashboard for their role.",
        points: [
          "Four roles: developer, designer, manager, marketing",
          "Task and sprint tracking per role",
          "Notifications, profiles, settings and team management",
        ],
        chips: [
          { label: "HTML", icon: "html", glyph: "" },
          { label: "CSS", icon: "css", glyph: "" },
          { label: "JavaScript", icon: "js", glyph: "" },
        ],
        github: "",
        preview: "",
        layers: [
          { name: "Entry", detail: "Landing page and login" },
          { name: "Access", detail: "One dashboard per role" },
          { name: "Features", detail: "Tasks, sprints, notifications, team management" },
        ],
      },
      {
        kind: "Desktop software",
        title: "Windows application",
        text: "A Windows desktop app sold commercially with a premium licence.",
        points: [
          "Premium features unlock only with a valid licence",
          "Licence checks stop unlicensed use of the paid version",
        ],
        chips: [
          { label: "Windows", icon: "", glyph: "" },
          { label: "Desktop", icon: "", glyph: "" },
          { label: "Licensing", icon: "", glyph: "" },
        ],
        github: "",
        preview: "",
        layers: [
          { name: "App", detail: "Windows desktop software" },
          { name: "Licensing", detail: "Premium licence checks" },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Tell me what you're working on.",
    email: "waleedsofi89@gmail.com",
    submitLabel: "Send message",
    statusMessage: "Opening your email app. Press send there to finish.",
    links: [
      {
        icon: "mail",
        label: "Email",
        value: "waleedsofi89@gmail.com",
        href: "mailto:waleedsofi89@gmail.com",
        ext: false,
      },
      {
        icon: "phone",
        label: "Phone",
        value: "+91 70067 77471",
        href: "tel:+917006777471",
        ext: false,
      },
      {
        icon: "linkedin",
        label: "LinkedIn",
        value: "Waleed Ahmad",
        href: "https://www.linkedin.com/in/waleed-ahmad-aa7a3b276",
        ext: true,
      },
      {
        icon: "github",
        label: "GitHub",
        value: "waleed806",
        href: "https://github.com/waleed806",
        ext: true,
      },
      {
        icon: "instagram",
        label: "Instagram",
        value: "@_waleed806",
        href: "https://instagram.com/_waleed806",
        ext: true,
      },
    ],
  },
};

function mergeDefaults(defaults, stored) {
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) {
    return structuredClone(defaults);
  }
  const result = { ...defaults };
  for (const key of Object.keys(defaults)) {
    if (key in stored && stored[key] !== undefined && stored[key] !== null) {
      if (
        typeof defaults[key] === "object" &&
        !Array.isArray(defaults[key]) &&
        typeof stored[key] === "object" &&
        !Array.isArray(stored[key])
      ) {
        result[key] = mergeDefaults(defaults[key], stored[key]);
      } else {
        result[key] = stored[key];
      }
    }
  }
  return result;
}

export function loadPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PORTFOLIO_DATA);
    const parsed = JSON.parse(raw);
    return mergeDefaults(DEFAULT_PORTFOLIO_DATA, parsed);
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
}

export function savePortfolioData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(DATA_UPDATED_EVENT));
}

export function resetPortfolioData() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(DATA_UPDATED_EVENT));
  return structuredClone(DEFAULT_PORTFOLIO_DATA);
}

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setAdminToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

let refreshPromise = null;

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const storedRefresh = localStorage.getItem(REFRESH_TOKEN_KEY) || "";
      const res = await fetch(`${API_BASE}/admin/refresh`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(storedRefresh ? { refreshToken: storedRefresh } : {}),
      });
      if (!res.ok) {
        clearAdminToken();
        throw new Error("Session expired. Please sign in again.");
      }
      const data = await res.json();
      const access = data.accessToken || data.token;
      if (access) setAdminToken(access);
      if (data.refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
      return access;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

async function apiRequest(path, options = {}, retried = false) {
  const token = getAdminToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });

  if (
    res.status === 401 &&
    !retried &&
    path.startsWith("/admin/") &&
    path !== "/admin/login" &&
    path !== "/admin/refresh"
  ) {
    await refreshAccessToken();
    return apiRequest(path, options, true);
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return json;
}

export async function fetchPortfolioFromApi() {
  const remote = await apiRequest("/portfolio");
  const merged = mergeDefaults(DEFAULT_PORTFOLIO_DATA, remote);
  savePortfolioData(merged);
  return merged;
}

export async function savePortfolioToApi(data) {
  const saved = await apiRequest("/admin/portfolio", {
    method: "PUT",
    body: JSON.stringify(data),
  });
  const merged = mergeDefaults(DEFAULT_PORTFOLIO_DATA, saved);
  savePortfolioData(merged);
  return merged;
}

export async function resetPortfolioOnApi() {
  const reset = await apiRequest("/admin/portfolio/reset", { method: "POST" });
  const merged = mergeDefaults(DEFAULT_PORTFOLIO_DATA, reset);
  savePortfolioData(merged);
  return merged;
}

export async function loginAdmin(email, password) {
  const res = await apiRequest("/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const access = res.accessToken || res.token;
  if (access) setAdminToken(access);
  if (res.refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, res.refreshToken);
  return res;
}

export async function logoutAdmin() {
  const storedRefresh = localStorage.getItem(REFRESH_TOKEN_KEY) || "";
  try {
    await apiRequest("/admin/logout", {
      method: "POST",
      body: JSON.stringify(storedRefresh ? { refreshToken: storedRefresh } : {}),
    });
  } catch {
    // Clear local session even if server is unreachable
  } finally {
    clearAdminToken();
  }
}

export async function updateAdminPassword(currentPassword, newPassword) {
  return apiRequest("/admin/password", {
    method: "PUT",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

export async function submitContactMessage(payload) {
  return apiRequest("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchMessages() {
  const res = await apiRequest("/admin/messages");
  return res.messages || [];
}

export async function markMessageRead(id) {
  return apiRequest(`/admin/messages/${id}/read`, { method: "PATCH" });
}

export async function deleteMessage(id) {
  return apiRequest(`/admin/messages/${id}`, { method: "DELETE" });
}
