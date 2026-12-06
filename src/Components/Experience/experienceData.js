const experienceEntries = [
  {
    id: "codebricks",
    role: "Full Stack Developer",
    company: "Codebricks",
    location: "Johar Town, Lahore",
    period: "Jul 2025 — Present",
    current: true,
    summary:
      "Developing and scaling a full-stack data analysis platform consumed by hundreds of internal and external users across NestJS, TypeScript, ReactJS, and Python FastAPI.",
    highlights: [
      "Architected RESTful APIs for statistical computation (ANOVA, Principal Component Analysis, Tukey's HSD) and introduced a Redis caching layer that cut report generation time by ~50%.",
      "Implemented real-time dashboard integrations and third-party data pipelines including FlavorWiki.",
      "Lead code reviews, enforce security and clean-architecture standards, and mentor junior developers.",
    ],
    stack: ["NestJS", "TypeScript", "React.js", "Python FastAPI", "Redis"],
  },
  {
    id: "i2c",
    role: "Full Stack Developer",
    company: "I2C",
    location: "Lahore",
    period: "Jan 2024 — Jun 2025",
    current: false,
    summary:
      "Delivered features across multiple enterprise-scale web applications powering large client organizations, spanning server-side business rules, Struts systems, and modern frontend UIs.",
    highlights: [
      "Implemented backend logic via MySQL, REST APIs, and third-party service integrations with a focus on system reliability.",
      "Built responsive, high-performance frontend components and collaborated across QA, product, and design in Agile delivery cycles.",
    ],
    stack: ["JavaScript", "React.js", "MySQL", "REST APIs", "Struts"],
  },
  {
    id: "gigalabs",
    role: "Junior Full Stack Developer",
    company: "GigaLabs",
    location: "Johar Town, Lahore",
    period: "Nov 2022 — Jan 2024",
    current: false,
    summary:
      "Designed and built a scalable inventory management system from the ground up using NestJS, TypeScript, ReactJS, Redux, and PostgreSQL.",
    highlights: [
      "Established modular backend patterns using dependency injection and TypeScript that were later adopted across teams.",
      "Built centralized Redux state management and disciplined testing practices, reducing bug reports by 40%.",
      "Optimized PostgreSQL database queries for production workloads, improving data retrieval performance by 20%.",
    ],
    stack: ["NestJS", "TypeScript", "React.js", "Redux", "PostgreSQL"],
  },
];

const educationEntry = {
  degree: "BSCS — Bachelor of Science in Computer Science",
  institution: "Government College University, Lahore",
  graduated: "November 2022",
};

export { experienceEntries, educationEntry };
