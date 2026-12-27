export type Experience = {
  slug: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  sector: string;
  /** Brand-inspired colour for the company monogram. */
  color: string;
  /** Short versions of the bullets, shown on the home page cards. */
  highlights: string[];
  stack: string[];
  /** Opening resume bullet; `bullets` holds the remaining ones. */
  summary: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    slug: "alluxio",
    company: "Alluxio",
    role: "Senior Full Stack AI Engineer",
    location: "San Mateo, USA (Remote)",
    start: "Nov 2025",
    end: "Oct 2026",
    sector: "AI data infrastructure",
    color: "#2f6fed",
    highlights: [
      "Built Python services for distributed data infrastructure",
      "Supported data access workflows for AI and ML workloads",
      "Integrated LLM capabilities with structured outputs",
    ],
    stack: ["Python", "TypeScript", "React", "LLMs"],
    summary:
      "Contributed to the development and improvement of scalable software components supporting distributed data infrastructure and data-intensive computing workloads, with particular attention to AI/ML data access and processing requirements.",
    bullets: [
      "Developed backend functionality and service integrations using Python, focusing on reliable data processing, service communication, API integration, and maintainable application architecture.",
      "Built and maintained full-stack application components using TypeScript, JavaScript, and React, delivering interfaces for system configuration, operational visibility, and data-related workflows.",
      "Worked on backend APIs and service-oriented components, emphasizing consistent request handling, input validation, error management, and reliable communication between distributed services.",
      "Contributed to data-access and processing workflows supporting machine learning and AI infrastructure, considering performance, data availability, scalability, and operational reliability.",
      "Explored and integrated LLM-powered capabilities and AI-assisted workflows into software applications where appropriate, focusing on structured outputs, predictable behavior, and reliable interaction between AI services and backend systems.",
      "Worked with database and data-storage integrations, emphasizing efficient data retrieval, consistency, schema organization, and dependable application-level data management.",
      "Investigated complex software issues through systematic debugging, log analysis, performance profiling, and root-cause investigation.",
      "Improved software quality through code reviews, automated testing, regression testing, and validation of edge cases, helping maintain production-level engineering standards.",
      "Supported cloud-based development and deployment workflows using containerized environments and CI/CD practices, with attention to deployment consistency and service stability.",
      "Prepared technical documentation covering implementation decisions, system behavior, troubleshooting procedures, testing results, and engineering recommendations.",
      "Evaluated technical solutions against functional requirements, performance expectations, and reliability criteria, communicating findings clearly to engineering stakeholders.",
    ],
  },
  {
    slug: "bilibili",
    company: "Bilibili",
    role: "Full Stack AI Engineer",
    location: "Shanghai, China (Onsite)",
    start: "Aug 2023",
    end: "Oct 2025",
    sector: "Digital entertainment",
    color: "#0095c8",
    highlights: [
      "Built full-stack features for large-scale content workflows",
      "Designed REST APIs for content and user interactions",
      "Added LLM integrations and evaluated AI outputs",
    ],
    stack: ["Python", "Node.js", "React", "LLMs"],
    summary:
      "Developed and maintained full-stack application features for large-scale digital entertainment and content-platform workflows, emphasizing application responsiveness, service reliability, and maintainable software architecture.",
    bullets: [
      "Built backend services and API integrations using Python and Node.js, implementing application logic, data processing, validation, and communication between frontend and backend systems.",
      "Developed interactive frontend components and application interfaces using TypeScript, JavaScript, and React, focusing on usability, performance, and consistent behavior across different application workflows.",
      "Designed and maintained RESTful API endpoints supporting content-related application features, user interactions, data retrieval, and internal service integrations.",
      "Worked with relational and non-relational database systems to implement data models, optimize queries, maintain data consistency, and support reliable application operations.",
      "Contributed to AI-powered application functionality through LLM integrations, prompt engineering, and AI-assisted automation, focusing on practical applications of language models within existing software workflows.",
      "Worked on intelligent processing workflows involving structured inputs, contextual information, response validation, and integration of AI-generated outputs into application services.",
      "Evaluated AI-generated responses and application behavior for relevance, factual consistency, logical correctness, instruction adherence, and output quality.",
      "Investigated application defects, API failures, data inconsistencies, and performance bottlenecks through structured debugging and root-cause analysis.",
      "Participated in code reviews, unit testing, integration testing, and regression testing, helping ensure that new features did not compromise existing application functionality.",
      "Improved backend and frontend reliability through error handling, input validation, API response optimization, and more maintainable implementation patterns.",
      "Supported application deployment and maintenance through cloud-based environments, version control, and automated development workflows.",
      "Produced technical documentation describing API behavior, implementation details, debugging findings, testing procedures, and development decisions.",
      "Collaborated with engineers across frontend, backend, and AI-related development tasks to translate technical requirements into functional, maintainable software.",
    ],
  },
  {
    slug: "kong",
    company: "Kong",
    role: "Full Stack Engineer",
    location: "San Francisco, USA (Remote)",
    start: "Oct 2022",
    end: "Jul 2023",
    sector: "API management",
    color: "#0f7a5c",
    highlights: [
      "Built cloud-native components for API management",
      "Created React interfaces to configure and monitor services",
      "Worked across authentication, validation and error handling",
    ],
    stack: ["Python", "TypeScript", "React", "REST APIs"],
    summary:
      "Contributed to the development and maintenance of cloud-native software components within an API management and microservices ecosystem.",
    bullets: [
      "Developed backend functionality using Python and JavaScript/TypeScript, supporting API-related workflows, service integrations, and application-level business logic.",
      "Built and maintained frontend components using TypeScript, JavaScript, and React, creating interfaces for configuration, monitoring, and management of backend services.",
      "Worked with RESTful APIs, HTTP protocols, authentication mechanisms, and service-to-service communication, focusing on predictable API behavior and integration reliability.",
      "Contributed to API lifecycle workflows involving endpoint configuration, request validation, response handling, service connectivity, and error management.",
      "Worked with database-backed application functionality and data-access layers, emphasizing structured data models, query efficiency, and consistency.",
      "Investigated API failures, integration issues, unexpected application behavior, and performance problems using systematic debugging and log analysis.",
      "Participated in software quality activities, including peer code reviews, unit tests, integration tests, and regression testing, helping maintain the reliability of production-oriented services.",
      "Improved code maintainability through modular implementation, reusable components, clear separation of concerns, and adherence to established engineering conventions.",
      "Supported cloud-native development and deployment practices, including containerized environments, version control, and CI/CD workflows.",
      "Evaluated technical implementations against functional requirements, API contracts, compatibility expectations, and reliability standards.",
      "Prepared engineering documentation covering API behavior, implementation details, troubleshooting procedures, and technical decisions.",
    ],
  },
  {
    slug: "strikingly",
    company: "Strikingly",
    role: "Software Engineer",
    location: "Shanghai, China (Remote)",
    start: "Aug 2020",
    end: "Sep 2022",
    sector: "Website builder",
    color: "#7c4ddb",
    highlights: [
      "Built reusable React UI and website-editing experiences",
      "Developed REST APIs and backend logic in Python and Node.js",
      "Improved responsiveness across screens and browsers",
    ],
    stack: ["React", "TypeScript", "Node.js", "Python"],
    summary:
      "Developed and maintained software features for a web-based website-building platform, contributing to the application functionality used by customers to create, customize, and manage websites.",
    bullets: [
      "Built frontend functionality using JavaScript, TypeScript, and React, developing reusable UI components and interactive website-editing experiences.",
      "Implemented backend application logic using Python and JavaScript/Node.js, supporting user-facing functionality, application workflows, and communication between frontend and backend services.",
      "Developed and integrated RESTful APIs to support application features, user operations, data management, and internal service communication.",
      "Worked with database systems to implement data models, maintain application records, optimize queries, and support reliable persistence of user and website-related information.",
      "Improved frontend responsiveness, component consistency, and application usability across different screen sizes and browser environments.",
      "Contributed to website customization and publishing workflows, including application state management, user input handling, content-related operations, and integration with backend services.",
      "Investigated and resolved software defects, frontend rendering problems, API integration failures, and database-related issues through structured debugging.",
      "Participated in code reviews, unit testing, integration testing, and regression testing, improving implementation quality and reducing the risk of introducing defects.",
      "Supported application maintenance and production releases, following version-control practices and established deployment procedures.",
      "Collaborated with engineering and product stakeholders to understand requirements, assess implementation options, and deliver functional improvements.",
      "Documented technical implementations, recurring issues, testing procedures, and troubleshooting solutions to improve knowledge sharing and maintenance efficiency.",
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Converts a "Mon YYYY" label into a month count for arithmetic. */
function toMonths(label: string) {
  const [month, year] = label.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
}

export function formatTenure(start: string, end: string) {
  const total = toMonths(end) - toMonths(start) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [
    years ? `${years} yr${years > 1 ? "s" : ""}` : "",
    months ? `${months} mo${months > 1 ? "s" : ""}` : "",
  ];
  return parts.filter(Boolean).join(" ");
}

export function yearOf(label: string) {
  return label.split(" ")[1];
}

export const education = {
  school: "Tsinghua University",
  degree: "Bachelor's Degree in Computer Science and Technology",
  location: "Beijing, China",
  start: "Aug 2016",
  end: "Jul 2020",
};
