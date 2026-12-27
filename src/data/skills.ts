/** Mirrors the Skills section of the resume. `id` selects the card theme in globals.css. */
export const skillGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "C#", "Java"],
  },
  {
    id: "ai-llms",
    title: "Artificial Intelligence & LLM Engineering",
    items: [
      "LLMs",
      "AI Integration",
      "AI Agents",
      "RAG",
      "OpenAI API",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
      "Langfuse",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    items: ["React", "Next.js", "Angular", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    items: [
      "Node.js",
      "NestJS",
      ".NET",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "Django",
      "Flask",
    ],
  },
  {
    id: "databases",
    title: "Databases & Data Systems",
    items: [
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "Vector Databases",
      "Pinecone",
      "Weaviate",
      "MySQL",
    ],
  },
  {
    id: "data-cloud",
    title: "Cloud & Platform Engineering",
    items: [
      "AWS (EC2, S3, RDS, Lambda)",
      "Azure",
      "GCP",
      "CloudWatch",
      "Azure AI Services",
    ],
  },
  {
    id: "delivery",
    title: "DevOps & Infrastructure",
    items: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "Terraform",
      "Linux",
      "Nginx",
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality Engineering",
    items: [
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Automated Testing",
      "Jest",
      "Playwright",
      "Cypress",
      "Postman",
    ],
  },
  {
    id: "automation",
    title: "AI Automation & Workflow Orchestration",
    items: [
      "Workflow Automation",
      "Intelligent Process Automation",
      "Agent Workflows",
      "API Integration",
      "n8n",
      "Zapier",
      "Make",
    ],
  },
  {
    id: "ai-assisted",
    title: "AI-Assisted Development",
    items: [
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
      "AI-Generated Code Review",
      "Code Validation",
      "AI-Assisted Debugging",
      "Test Generation",
    ],
  },
  {
    id: "architecture",
    title: "Software Architecture & Engineering Practices",
    items: [
      "System Design",
      "Microservices",
      "Performance Optimization",
      "Debugging",
      "Code Reviews",
      "API Integration",
      "Agile/Scrum",
    ],
  },
] as const;

export const focusAreas = [
  {
    title: "Full-stack product delivery",
    body: "Ship reliable React/Next.js frontends with typed APIs, clean architecture, and production-ready backend services.",
  },
  {
    title: "AI systems & agents",
    body: "Design LLM workflows, RAG pipelines, agent orchestration, and evaluation loops that hold up beyond demos.",
  },
  {
    title: "AI training & evaluation",
    body: "Assess AI-generated code and technical responses for correctness, reasoning quality, edge cases, and real-world applicability.",
  },
] as const;
