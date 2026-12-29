// All the words on the site live here. Update this file when the resume changes.

export const email = "shivampatel0304@gmail.com";
export const phone = "(438) 304-6898";
export const github = "https://github.com/Shivampatel304";
export const linkedin = "https://www.linkedin.com/in/shivampatel0304";
export const x = "https://x.com/ShivamPatel100X";
export const harnessUrl = "https://github.com/shivampatel304/coding_agent_harness";
export const exchangeUrl = "https://github.com/shivampatel304/Exness---Trading-Platform";

export const azzera = {
  company: "Azzera",
  role: "Full-Stack Developer",
  when: "May 2024 to present",
  where: "Toronto, Ontario",
  results: [
    { figure: "35%", label: "more accurate document analysis" },
    { figure: "40%", label: "less time per analysis" },
    { figure: "10K+", label: "document requests a month" },
  ],
  points: [
    "Architected and deployed a context-aware Model Context Protocol (MCP) server that orchestrates multi-agent workflows and tool calling for document analysis.",
    "Built the multi-agent RAG system that answers in real time, grounding LLM output in retrieved documents and live web search.",
    "Designed specialized agents for PDF parsing, web search and JSON extraction that turn unstructured documents into structured data.",
    "Automated the path to production for AI workflows and microservices with GitHub Actions and Docker, shortening deployments and reducing production incidents.",
    "Refactored the system architecture for scalability and availability under heavy load, and secured it to OWASP standards.",
  ],
};

export const earlierJobs = [
  {
    company: "OxAgile",
    role: "Software Developer",
    when: "Aug 2023 to Apr 2024",
    note: "Hired back after an internship, Jan to Apr 2023",
    where: "Toronto, Ontario",
    points: [
      "Designed and built the Node.js and Express APIs serving 500K+ requests a month with high availability.",
      "Engineered live collaboration with WebSockets and Socket.io, keeping 1,000+ concurrent users in sync at under 100 ms latency.",
      "Built responsive React, TypeScript and Redux interfaces with an improved UX design.",
      "Applied code splitting, Suspense and modern React patterns to shrink the initial bundle and speed up page loads.",
    ],
  },
  {
    company: "TD Bank",
    role: "Software Engineer Intern",
    when: "May to Aug 2023",
    where: "Toronto, Ontario",
    points: [
      "Developed a critical API in Java and Spring Boot, along with responsive user interfaces.",
      "Implemented CI/CD pipelines that reduced deployment time.",
      "Wrote Confluence documentation that shortened onboarding for new developers.",
    ],
  },
];

// Mirrors the tool lists in the harness: agent/src/index.ts and agent/src/subagent.ts
export const agents = ["Main", "Solver", "Tester", "Reviewer"];
export const toolAccess = [
  { tool: "Read and list files", who: ["Main", "Solver", "Tester", "Reviewer"] },
  { tool: "Delegate a task", who: ["Main"] },
  { tool: "Edit or create a file", who: ["Solver"], asks: true },
  { tool: "Run a command", who: ["Tester"], asks: true },
  { tool: "See the git diff", who: ["Reviewer"] },
];

export const otherProjects = [
  {
    title: "Centralized Exchange",
    text: "The account system for a crypto trading platform: an Express and TypeScript API with JWT authentication, bcrypt password hashing and Zod validation, plus a React and Material UI front end with protected routes.",
    tech: "TypeScript, React, Express, PostgreSQL, Prisma",
    link: exchangeUrl,
  },
  {
    title: "Collaborative Code Editor",
    text: "A real-time editor for 100+ concurrent users. Operational Transform keeps simultaneous edits in sync, and Kubernetes scales it horizontally.",
    tech: "React, Spring Boot, WebSockets, Docker, Kubernetes",
  },
  {
    title: "Student Engagement Classifier",
    text: "A CNN that reads five emotional states from facial expressions in real time at 77% accuracy. I measured its demographic bias, then reduced it.",
    tech: "Python, PyTorch, OpenCV",
  },
];

export const skills = [
  ["Agents and LLMs", "Multi-agent orchestration, subagents, tool calling, MCP, RAG, context management and compaction, structured extraction, human-in-the-loop approval, least-privilege tool access, prompt engineering"],
  ["Reliability and evaluation", "AI output quality testing, schema validation with retries, run tracing, containerized or restricted execution"],
  ["AI tools", "OpenAI API, AWS Bedrock, LangChain, Hugging Face, Pinecone, Weaviate, PyTorch"],
  ["Languages", "Python, TypeScript, JavaScript, Java"],
  ["Web and APIs", "React, Next.js, Redux, Node.js, Express, Spring Boot, REST, GraphQL, WebSockets"],
  ["Cloud and DevOps", "AWS (EC2, Lambda, S3), Docker, Kubernetes, GitHub Actions, microservices"],
  ["Data", "PostgreSQL, MongoDB, Redis, DynamoDB, Prisma"],
];

export const education = [
  ["Master of Applied Computer Science", "Concordia University", "2022 to 2024"],
  ["Bachelor of Engineering", "Gujarat Technological University", "2018 to 2022"],
];
