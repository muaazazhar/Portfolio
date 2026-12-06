const capabilityGroups = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend and mobile",
    description:
      "Responsive web interfaces and cross-platform mobile apps with clean state architecture.",
    primary: ["TypeScript", "React.js", "React Native (Expo)", "Redux Toolkit"],
    supporting: ["JavaScript", "HTML5 & CSS3", "Tailwind CSS", "Material UI", "Ant Design"],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend and APIs",
    description:
      "Modular server-side systems, real-time gateways, payment flows, and statistical compute APIs.",
    primary: ["NestJS", "Node.js", "Python FastAPI", "RESTful APIs"],
    supporting: ["Socket.IO", "Stripe & Stripe Connect", "JWT & RBAC", "Swagger / OpenAPI"],
  },
  {
    id: "data",
    index: "03",
    title: "Data, caching and infrastructure",
    description:
      "Relational and document data modeling, query optimization, caching layers, and containerized delivery.",
    primary: ["PostgreSQL", "MySQL", "MongoDB", "Redis (Caching)"],
    supporting: ["Prisma ORM", "TypeORM", "Docker", "GitHub & CI/CD"],
  },
  {
    id: "practices",
    index: "04",
    title: "Engineering practice",
    description:
      "Production discipline spanning architecture reviews, performance tuning, and team mentorship.",
    primary: [
      "Clean Architecture",
      "Performance Optimization",
      "Statistical Computing",
      "Technical Mentoring",
    ],
    supporting: [
      "Code Review & Debugging",
      "Agile / Scrum",
      "AI-Assisted Workflows",
      "Cross-Functional Leadership",
    ],
  },
];

export { capabilityGroups };
