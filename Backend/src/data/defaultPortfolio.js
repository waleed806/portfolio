const DEFAULT_PORTFOLIO = {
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
    codeSnippet:
      "router.post('/items', create)\nrouter.get('/items/:id', read)\nrouter.put('/items/:id', update)\nrouter.delete('/items/:id', remove)",
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a software developer focused on building clean APIs, scalable databases, and maintainable web applications.",
      "I manage source code with Git and deploy services using modern cloud platforms and containers.",
    ],
    codeFilename: "auth.js",
    codeSnippet:
      "const token = jwt.sign(\n  { id: user.id },\n  process.env.JWT_SECRET,\n  { expiresIn: '15m' }\n)\nreq.user = jwt.verify(token, secret)",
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

module.exports = DEFAULT_PORTFOLIO;
