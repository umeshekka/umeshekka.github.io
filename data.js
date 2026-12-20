window.PORTFOLIO = {
  /* -- 1. BASICS ----------------------------------------------------------- */
  name: "Umesh Kumar Ekka",
  initials: "UKE",
  role: "Full-Stack Developer",
  roles: [
    "web apps people love",
    "APIs that scale",
    "pixel-perfect interfaces",
    "ideas into products"
  ],
  hello: "Hello, world — I'm",
  tagline:
    "I design and build fast, accessible and delightful digital products — from the first sketch to the final deploy.",
  badgeText: "Open to work • Full-stack developer • ",
  heroChips: ["Clean code", "Pixel-perfect UI", "Fast & accessible"],

  status: { available: true, text: "Available for freelance & full-time roles" },

  email: "hello@example.com",
  location: "Your City, Country",
  timezone: "Asia/Kolkata",
  avatar: "",
  resumeUrl: "",

  githubUsername: "",
  githubRepos: [],

  defaultAccent: "aurora",
  defaultTheme: "dark",

  /* -- 2. SOCIAL LINKS ----------------------------------------------------- */
  socials: [
    { label: "GitHub",      url: "https://github.com/your-username",      icon: "github"    },
    { label: "LinkedIn",    url: "https://linkedin.com/in/your-username", icon: "linkedin"  },
    { label: "X / Twitter", url: "https://x.com/your-username",           icon: "x"         },
    { label: "Instagram",   url: "https://instagram.com/your-username",   icon: "instagram" }
  ],

  /* -- 3. ABOUT ------------------------------------------------------------ */
  about: {
    heading: "Curious mind, *clean code*, calm under deadlines.",
    paragraphs: [
      "I'm a **full-stack developer** who loves turning messy problems into simple, elegant products. I care about the details people feel but rarely notice — snappy interactions, thoughtful empty states, honest copy.",
      "Over the last few years I've shipped dashboards, online stores, SaaS tools and a few experiments that probably shouldn't exist. Away from the keyboard you'll find me sketching UI ideas, reading about design systems, or hunting for the perfect cup of coffee."
    ],
    currently: [
      { label: "Building",     value: "A real-time collaborative whiteboard", icon: "code" },
      { label: "Learning",     value: "Rust & WebAssembly",                   icon: "zap"  },
      { label: "Listening to", value: "Lo-fi beats while debugging",          icon: "music", equalizer: true }
    ],
    motto: "Make it work, make it right, make it beautiful."
  },

  stats: [
    { value: 3,  suffix: "+", label: "Years of experience" },
    { value: 25, suffix: "+", label: "Projects shipped"    },
    { value: 12, suffix: "",  label: "Happy clients"       }
  ],

  /* -- 4. SKILLS ----------------------------------------------------------- */
  skills: {
    marquee: [
      "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python",
      "Tailwind", "PostgreSQL", "MongoDB", "Docker", "Figma", "Git"
    ],
    groups: [
      { title: "Frontend", items: ["HTML5", "CSS3 / Sass", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind"] },
      { title: "Backend",  items: ["Node.js", "Express", "Python", "REST & GraphQL", "PostgreSQL", "MongoDB"] },
      { title: "Tools",    items: ["Git & GitHub", "Docker", "Figma", "Vite", "Jest", "CI/CD"] }
    ]
  },

  /* -- 5. SERVICES --------------------------------------------------------- */
  services: [
    {
      title: "Web Development",
      description: "Fast, responsive websites and web apps built with modern frameworks — SEO-friendly, accessible and easy to maintain.",
      tags: ["React", "Next.js", "Node.js"]
    },
    {
      title: "UI / UX Design",
      description: "Clean interfaces and thoughtful flows. From wireframes to polished prototypes in Figma, then straight into code.",
      tags: ["Figma", "Design systems", "Prototyping"]
    },
    {
      title: "API & Backend",
      description: "Secure, scalable APIs and databases that power your product — documented, tested and ready to grow.",
      tags: ["REST", "GraphQL", "PostgreSQL"]
    },
    {
      title: "Performance & SEO",
      description: "Audits and optimisations that make your site lightning fast and easy to find, Core Web Vitals included.",
      tags: ["Lighthouse", "Core Web Vitals", "Analytics"]
    }
  ],

  /* -- 6. PROJECTS --------------------------------------------------------- */
  projects: [
    {
      title: "Pulse Analytics",
      category: "Web",
      year: "2026",
      role: "Design & Development",
      description: "A real-time analytics dashboard with live charts, team workspaces and custom alerts.",
      long: "Pulse turns raw event streams into dashboards teams actually enjoy using. Data arrives over WebSockets, is aggregated on the server and rendered with buttery-smooth charts.",
      highlights: ["Live charts updating every second", "Role-based team workspaces", "Alert rules with email & Slack delivery"],
      tags: ["React", "Node.js", "WebSockets", "PostgreSQL"],
      live: "https://example.com",
      code: "https://github.com/your-username/pulse-analytics"
    },
    {
      title: "Orbit Commerce",
      category: "Web",
      year: "2025",
      role: "Full-stack Developer",
      description: "A headless storefront with lightning-fast checkout, inventory sync and a delightful admin panel.",
      long: "A headless e-commerce platform built for speed: statically generated product pages, a one-page checkout and an admin dashboard for managing orders and stock.",
      highlights: ["Sub-second page loads (Lighthouse 98+)", "Stripe checkout with saved carts", "Inventory sync across channels"],
      tags: ["Next.js", "Stripe", "Tailwind", "MongoDB"],
      live: "https://example.com",
      code: "https://github.com/your-username/orbit-commerce"
    },
    {
      title: "Lumen Notes",
      category: "Tools",
      year: "2025",
      role: "Solo project",
      description: "A distraction-free markdown notes app with offline sync and end-to-end encryption.",
      long: "Lumen is a calm place to think. Notes are written in markdown, stored locally first and synced when you're back online — encrypted on your device before they leave it.",
      highlights: ["Offline-first with background sync", "End-to-end encryption", "Keyboard-driven, command palette included"],
      tags: ["TypeScript", "IndexedDB", "PWA", "Web Crypto"],
      live: "https://example.com",
      code: "https://github.com/your-username/lumen-notes"
    },
    {
      title: "Sage Study Assistant",
      category: "AI",
      year: "2026",
      role: "Design & Development",
      description: "A conversational study companion that turns PDFs into flashcards, quizzes and summaries.",
      long: "Upload lecture notes or a textbook chapter and Sage generates summaries, spaced-repetition flashcards and practice quizzes — then adapts to what you keep getting wrong.",
      highlights: ["PDF to flashcards in seconds", "Adaptive quizzes", "Study streaks and progress insights"],
      tags: ["Python", "FastAPI", "LLM APIs", "React"],
      live: "https://example.com",
      code: "https://github.com/your-username/sage-assistant"
    },
    {
      title: "Trailhead",
      category: "Mobile",
      year: "2024",
      role: "Mobile Developer",
      description: "A hiking companion with offline maps, route recommendations and live weather.",
      long: "Trailhead helps you find the right hike and stay safe on it: downloadable offline maps, elevation profiles, difficulty ratings and hourly mountain weather.",
      highlights: ["Offline maps & GPS tracking", "Personalised route suggestions", "Weather and daylight alerts"],
      tags: ["React Native", "Mapbox", "Firebase"],
      live: "https://example.com",
      code: "https://github.com/your-username/trailhead"
    },
    {
      title: "Palette Lab",
      category: "Tools",
      year: "2024",
      role: "Solo project",
      description: "A colour-system generator that exports accessible design tokens for CSS, Tailwind and Figma.",
      long: "Pick a brand colour and Palette Lab builds a full, WCAG-checked scale for light and dark mode — then exports it as CSS variables, a Tailwind config or Figma tokens.",
      highlights: ["Automatic WCAG contrast checks", "Light & dark scales", "One-click export to CSS / Tailwind / Figma"],
      tags: ["Vue", "Vite", "Color theory"],
      live: "https://example.com",
      code: "https://github.com/your-username/palette-lab"
    }
  ],

  /* -- 7. JOURNEY ---------------------------------------------------------- */
  journey: [
    {
      type: "work",
      period: "2025 — Present",
      role: "Senior Full-Stack Developer",
      org: "Nova Labs",
      points: [
        "Lead a team of four building a SaaS analytics platform used by 10k+ people.",
        "Cut dashboard load time by 62% with code-splitting and smarter caching.",
        "Introduced a shared design system that sped up feature delivery."
      ]
    },
    {
      type: "work",
      period: "2023 — 2025",
      role: "Frontend Developer",
      org: "Brightside Studio",
      points: [
        "Shipped 15+ client websites and web apps in React and Next.js.",
        "Improved accessibility scores to AA across all delivered projects.",
        "Mentored two junior developers."
      ]
    },
    {
      type: "work",
      period: "2022 — 2023",
      role: "Freelance Web Developer",
      org: "Self-employed",
      points: [
        "Designed and built websites for local businesses and startups.",
        "Managed projects end-to-end: discovery, design, development and launch."
      ]
    },
    {
      type: "education",
      period: "2022 — 2026",
      role: "B.Tech in Computer Science",
      org: "GURU GHASIDAS VISH  WAVIDYALAYA",
      points: [
        "Graduated with distinction; focus on algorithms and web technologies.",
        "President of the coding club; organised two campus hackathons."
      ]
    }
  ],

  /* -- 8. CONTACT ---------------------------------------------------------- */
  contact: {
    heading: "Let's build something *unforgettable*.",
    text: "Have a project in mind, a role to fill, or just want to say hi? My inbox is always open — I usually reply within a day.",
    formspreeId: ""
  }
};