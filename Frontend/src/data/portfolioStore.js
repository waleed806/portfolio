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
    brandName: "John Doe",
    navLinks: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    footerText: "© 2026 John Doe",
  },
  hero: {
    headingLine1: "Hi, I'm John.",
    headingLine2Prefix: "I build",
    rotatingWords: ["APIs", "databases", "web apps", "services"],
    roleText:
      "John Doe, software developer. I build reliable backend APIs, databases, and modern web applications.",
    primaryCtaLabel: "See my projects",
    primaryCtaHref: "#projects",
    secondaryCtaLabel: "Contact me",
    secondaryCtaHref: "#contact",
    stackLabel: "Stack",
    stackIcons: ["node", "express", "pg", "mongo", "docker", "git", "js", "react"],
    avatarUrl: "/avatar.jpg",
    avatarAlt: "Portrait of John Doe",
    codeFilename: "routes/items.js",
    codeSnippet: `router.post('/items', create)\nrouter.get('/items/:id', read)\nrouter.put('/items/:id', update)\nrouter.delete('/items/:id', remove)`,
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a software developer focused on building clean APIs, scalable databases, and maintainable web applications.",
      "I manage source code with Git and deploy services using modern cloud platforms and containers.",
    ],
    codeFilename: "auth.js",
    codeSnippet: `const token = jwt.sign(
  { id: user.id },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
)
req.user = jwt.verify(token, secret)`,
    checklistHeading: "What goes into every project I build:",
    checklistItems: [
      "Clean REST endpoints with proper status codes",
      "Input validation and sanitization",
      "Rate limiting and security headers",
      "Authentication and role-based access",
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
        ],
      },
      {
        name: "Database",
        learning: false,
        items: [
          { label: "MongoDB", icon: "mongo", glyph: "" },
          { label: "PostgreSQL", icon: "pg", glyph: "" },
        ],
      },
      {
        name: "Frontend",
        learning: false,
        items: [
          { label: "HTML", icon: "html", glyph: "" },
          { label: "CSS", icon: "css", glyph: "" },
          { label: "JavaScript", icon: "js", glyph: "" },
          { label: "React", icon: "react", glyph: "" },
        ],
      },
      {
        name: "Tools",
        learning: false,
        items: [
          { label: "Docker", icon: "docker", glyph: "" },
          { label: "Git", icon: "git", glyph: "" },
          { label: "GitHub", icon: "github", glyph: "" },
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    items: [
      {
        kind: "Web application",
        title: "Project 1",
        text: "A full-stack web application with authentication, REST APIs, and database persistence.",
        points: [
          "User authentication and protected routes",
          "RESTful API with validation and error handling",
          "Responsive frontend interface",
        ],
        chips: [
          { label: "React", icon: "react", glyph: "" },
          { label: "Node.js", icon: "node", glyph: "" },
          { label: "Express", icon: "express", glyph: "" },
          { label: "MongoDB", icon: "mongo", glyph: "" },
        ],
        github: "https://github.com/example/project-1",
        preview: "",
        layers: [
          { name: "Client", detail: "React, Vite" },
          { name: "API", detail: "Node.js, Express" },
          { name: "Database", detail: "MongoDB" },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Tell me what you're working on.",
    email: "john@example.com",
    submitLabel: "Send message",
    statusMessage: "Message sent! Thank you for reaching out.",
    links: [
      {
        icon: "mail",
        label: "Email",
        value: "john@example.com",
        href: "mailto:john@example.com",
        ext: false,
      },
      {
        icon: "phone",
        label: "Phone",
        value: "+1 555 010 0000",
        href: "tel:+15550100000",
        ext: false,
      },
      {
        icon: "linkedin",
        label: "LinkedIn",
        value: "John Doe",
        href: "https://www.linkedin.com",
        ext: true,
      },
      {
        icon: "github",
        label: "GitHub",
        value: "johndoe",
        href: "https://github.com",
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

export function hasCachedPortfolioData() {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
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
