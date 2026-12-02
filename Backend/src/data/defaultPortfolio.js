const DEFAULT_PORTFOLIO = {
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
    codeSnippet:
      "router.post('/users', create)\nrouter.get('/users/:id', read)\nrouter.put('/users/:id', update)\nrouter.delete('/users/:id', remove)",
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a backend developer. I build REST APIs with Node.js and Express, store the data in PostgreSQL or Supabase, and test every endpoint in Postman before it ships.",
      "My code lives in Git and goes up to a GitHub repository, so every change is tracked. I'm deploying my servers on Render, Railway and AWS.",
      "I use Claude and Antigravity to review and tidy my code. I write the logic myself first, then use AI to catch mistakes and clean it up.",
    ],
    codeFilename: "auth.js",
    codeSnippet:
      "const token = jwt.sign(\n  { id: user.id, role: user.role },\n  process.env.JWT_SECRET,\n  { expiresIn: '1h' }\n)\nreq.user = jwt.verify(token, secret)",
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

module.exports = DEFAULT_PORTFOLIO;
