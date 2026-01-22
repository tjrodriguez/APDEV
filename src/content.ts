export type ProjectCategory = "Know" | "Learned" | "Aspirational";

export type PortfolioContent = {
  person: {
    name: string;
    heroName?: string;
    role: string;
    location: string;
    timezone?: string;
    email: string;
    availability: string;
    resumeUrl?: string;
    portraitUrl?: string;
    portraitAlt?: string;
    links: Array<{ label: string; url: string }>;
  };
  hero: {
    brand?: string;
    eyebrow: string;
    statement: string;
  };
  projects: Array<{
    id: string;
    category: ProjectCategory;
    title: string;
    tagline: string;
    description: string;
    stack: string[];
    links?: { demo?: string; code?: string };
  }>;
  learning: {
    now: string[];
    next: string[];
  };
};

// Edit this object to customize your portfolio content.
export const PORTFOLIO_CONTENT: PortfolioContent = {
  person: {
    name: "Terrence Rodriguez",
    heroName: "Terrence\nRodriguez",
    role: "Full-Stack Developer",
    location: "Butuan City, Philippines",
    timezone: "UTC+8",
    email: "terrence.rodriguez@urios.edu.ph",
    availability: "Open to internships and junior roles.",
    resumeUrl: "#",
    portraitUrl: "/assets/img/terrence-rodriguez.jpg",
    portraitAlt: "Terrence Rodriguez portrait",
    links: [
      { label: "GitHub", url: "https://github.com/tjrodriguez" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" },
      { label: "Blog", url: "https://your-site.com" },
    ],
  },

  hero: {
    brand: "Portfolio",
    eyebrow: "Hello, I am",
    statement:
      "I am a full-stack developer who builds reliable, user-centered web applications to help people solve real problems from interface to infrastructure.",
  },

  projects: [
    {
      id: "know-portfolio",
      category: "Know",
      title: "End-to-End Application",
      tagline: "A complete workflow, built across the stack",
      description:
        "Users needed a single, clear workflow instead of juggling disconnected tools and manual steps. I designed and implemented the frontend, backend APIs, database schema, and authentication flow. I chose a simpler architecture to prioritize maintainability over premature optimization; next I’d add caching, improve observability, and harden security for production scale.",
      stack: ["Frontend", "APIs", "Database", "Auth"],
      links: {
        demo: "#",
        code: "#",
      },
    },
    {
      id: "learned-api",
      category: "Learned",
      title: "Systems & Data Project",
      tagline: "Async data + persistence + failure handling",
      description:
        "This project required handling async data, persistence, and failures without breaking the user experience. I built REST endpoints, data models, and frontend state management while learning new backend patterns. I accepted some technical debt to move faster while learning unfamiliar tools; next I’d refactor into clearer service layers and add automated tests.",
      stack: ["REST", "Data Modeling", "State Management"],
      links: {
        demo: "#",
        code: "#",
      },
    },
    {
      id: "aspirational-fullstack",
      category: "Aspirational",
      title: "Scalable Platform Concept",
      tagline: "System design focused on long-term workflows",
      description:
        "This concept explores how scalable systems can support complex user workflows over time. I defined the system architecture, core features, and a working prototype across the stack. I limited feature depth to focus on system design and scalability; next I’d introduce background jobs, role-based access, and performance optimizations.",
      stack: ["Architecture", "Scalability", "Prototype"],
      links: {
        demo: "#",
        code: "#",
      },
    },
  ],

  learning: {
    now: [
      "API design: REST patterns, validation, and error handling",
      "Databases: schema design, indexing, and migrations",
      "Authentication: sessions, tokens, and authorization strategies",
      "Frontend architecture: state management and data fetching",
    ],
    next: [
      "Testing: backend services and end-to-end flows",
      "Performance: caching, query optimization, and monitoring",
      "Deployment: CI/CD, containerization, and cloud infrastructure",
    ],
  },
};
