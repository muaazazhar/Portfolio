import { formatExperienceDuration } from "./getExperience";

const experienceText = formatExperienceDuration();

const aboutParagraphs = [
  `I am Muaaz Azhar, a full-stack software engineer with ${experienceText} of professional experience designing, building, and optimizing production web and mobile applications across TypeScript, React, NestJS, Python FastAPI, PostgreSQL, MySQL, and MongoDB.`,
  "Across enterprise platforms, multi-tenant inventory systems, statistical data analysis tools, and e-commerce products, I take ownership from architecture and schema design through UI polish, caching, testing, and production support.",
];

const engineeringPrinciples = [
  {
    index: "01",
    title: "Clean, decoupled architecture",
    detail:
      "Feature-based modules, dependency injection, and clear service boundaries — keeping business logic testable and codebases easy for teams to maintain.",
  },
  {
    index: "02",
    title: "Measurable performance",
    detail:
      "Practical optimization backed by results: Redis caching layers that cut statistical report generation by ~50%, and PostgreSQL query tuning for 20% faster retrieval.",
  },
  {
    index: "03",
    title: "End-to-end ownership",
    detail:
      "From responsive React and React Native interfaces to versioned migrations, RBAC security, and technical mentoring alongside cross-functional Agile teams.",
  },
];

export { aboutParagraphs, engineeringPrinciples };
