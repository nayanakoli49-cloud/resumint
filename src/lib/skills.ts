/**
 * Skills Extraction and Matching Module
 * Combines keyword-based and embedding-based skill detection
 */

// Comprehensive list of technical and soft skills for matching
export const SKILL_DATABASE: Record<string, string[]> = {
  // Programming Languages
  programming: [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C++",
    "C#",
    "Ruby",
    "Go",
    "Rust",
    "Swift",
    "Kotlin",
    "PHP",
    "Scala",
    "R",
    "MATLAB",
    "Perl",
    "Objective-C",
    "Dart",
    "Lua",
    "Haskell",
    "Elixir",
    "Clojure",
    "F#",
    "Assembly",
    "COBOL",
    "Fortran",
    "Julia",
    "Groovy",
    "VB.NET",
    "Shell",
    "Bash",
    "PowerShell",
    "SQL",
    "PL/SQL",
    "T-SQL",
  ],

  // Frontend Technologies
  frontend: [
    "React",
    "Vue",
    "Angular",
    "Svelte",
    "Next.js",
    "Nuxt.js",
    "Gatsby",
    "HTML",
    "CSS",
    "SASS",
    "LESS",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
    "Styled Components",
    "Emotion",
    "Redux",
    "MobX",
    "Zustand",
    "Recoil",
    "React Query",
    "SWR",
    "GraphQL",
    "Apollo",
    "Webpack",
    "Vite",
    "Parcel",
    "Rollup",
    "Babel",
    "ESLint",
    "Prettier",
    "Jest",
    "Cypress",
    "Playwright",
    "Storybook",
    "Figma",
    "Adobe XD",
    "Sketch",
    "Responsive Design",
    "PWA",
    "WebSocket",
    "Service Workers",
    "Web Components",
    "Shadow DOM",
    "jQuery",
  ],

  // Backend Technologies
  backend: [
    "Node.js",
    "Express",
    "Fastify",
    "NestJS",
    "Django",
    "Flask",
    "FastAPI",
    "Spring Boot",
    "Spring MVC",
    "Hibernate",
    "ASP.NET",
    ".NET Core",
    "Rails",
    "Laravel",
    "Symfony",
    "Gin",
    "Echo",
    "Fiber",
    "Phoenix",
    "Actix",
    "REST API",
    "GraphQL",
    "gRPC",
    "WebSocket",
    "Microservices",
    "Serverless",
    "Lambda",
    "Azure Functions",
    "Cloud Functions",
    "API Gateway",
  ],

  // Databases
  databases: [
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Elasticsearch",
    "Cassandra",
    "DynamoDB",
    "Firebase",
    "Supabase",
    "SQLite",
    "Oracle",
    "SQL Server",
    "MariaDB",
    "CouchDB",
    "Neo4j",
    "InfluxDB",
    "TimescaleDB",
    "Prisma",
    "TypeORM",
    "Sequelize",
    "Mongoose",
    "Knex",
    "Drizzle",
  ],

  // Cloud & DevOps
  cloud: [
    "AWS",
    "Azure",
    "GCP",
    "Google Cloud",
    "Heroku",
    "Vercel",
    "Netlify",
    "DigitalOcean",
    "Cloudflare",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Jenkins",
    "GitHub Actions",
    "GitLab CI",
    "CircleCI",
    "Travis CI",
    "ArgoCD",
    "Helm",
    "Prometheus",
    "Grafana",
    "ELK Stack",
    "Datadog",
    "New Relic",
    "Splunk",
    "CloudWatch",
    "S3",
    "EC2",
    "ECS",
    "EKS",
    "Lambda",
    "API Gateway",
    "CloudFront",
    "Route 53",
    "RDS",
    "Aurora",
    "ElastiCache",
    "SQS",
    "SNS",
    "Kinesis",
    "Load Balancer",
  ],

  // AI/ML
  aiml: [
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",
    "Keras",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "OpenCV",
    "NLTK",
    "SpaCy",
    "Hugging Face",
    "Transformers",
    "BERT",
    "GPT",
    "Computer Vision",
    "NLP",
    "Neural Networks",
    "CNN",
    "RNN",
    "LSTM",
    "GAN",
    "Reinforcement Learning",
    "MLOps",
    "MLflow",
    "Kubeflow",
    "SageMaker",
    "Vertex AI",
    "Azure ML",
    "Data Science",
    "A/B Testing",
    "Feature Engineering",
    "Model Deployment",
    "TensorFlow.js",
  ],

  // Mobile Development
  mobile: [
    "React Native",
    "Flutter",
    "iOS",
    "Android",
    "Swift",
    "Kotlin",
    "Objective-C",
    "Xamarin",
    "Ionic",
    "Capacitor",
    "Expo",
    "SwiftUI",
    "Jetpack Compose",
    "Core Data",
    "Room",
    "Firebase",
    "Push Notifications",
    "App Store",
    "Play Store",
    "Mobile Testing",
    "Responsive Design",
  ],

  // Tools & Practices
  tools: [
    "Git",
    "GitHub",
    "GitLab",
    "Bitbucket",
    "SVN",
    "Jira",
    "Confluence",
    "Trello",
    "Asana",
    "Slack",
    "VS Code",
    "IntelliJ",
    "Eclipse",
    "Vim",
    "Postman",
    "Insomnia",
    "Swagger",
    "OpenAPI",
    "Linux",
    "Unix",
    "macOS",
    "Windows",
    "Terminal",
    "SSH",
    "Nginx",
    "Apache",
    "Load Balancing",
    "Caching",
    "CDN",
    "SSL/TLS",
    "OAuth",
    "JWT",
    "SAML",
    "SSO",
  ],

  // Soft Skills
  soft: [
    "Leadership",
    "Communication",
    "Teamwork",
    "Problem Solving",
    "Critical Thinking",
    "Time Management",
    "Project Management",
    "Agile",
    "Scrum",
    "Kanban",
    "Mentoring",
    "Collaboration",
    "Presentation",
    "Documentation",
    "Technical Writing",
    "Code Review",
    "Pair Programming",
    "Cross-functional",
    "Stakeholder Management",
    "Requirements Gathering",
    "Strategic Planning",
    "Innovation",
    "Adaptability",
    "Attention to Detail",
    "Self-motivated",
  ],

  // Testing
  testing: [
    "Unit Testing",
    "Integration Testing",
    "E2E Testing",
    "TDD",
    "BDD",
    "Jest",
    "Mocha",
    "Chai",
    "Jasmine",
    "Karma",
    "Cypress",
    "Playwright",
    "Selenium",
    "Puppeteer",
    "Testing Library",
    "Enzyme",
    "pytest",
    "JUnit",
    "TestNG",
    "Mockito",
    "Load Testing",
    "Performance Testing",
    "Security Testing",
    "Penetration Testing",
    "Code Coverage",
    "QA",
  ],

  // Security
  security: [
    "Cybersecurity",
    "OWASP",
    "Encryption",
    "Authentication",
    "Authorization",
    "OAuth",
    "JWT",
    "SAML",
    "SSO",
    "MFA",
    "2FA",
    "SSL/TLS",
    "HTTPS",
    "Firewall",
    "VPN",
    "Penetration Testing",
    "Vulnerability Assessment",
    "Security Audit",
    "GDPR",
    "HIPAA",
    "SOC2",
    "PCI DSS",
    "ISO 27001",
    "Data Privacy",
    "Access Control",
    "IAM",
    "RBAC",
    "Zero Trust",
  ],
};

// Flatten all skills for easy lookup
const ALL_SKILLS = Object.values(SKILL_DATABASE).flat();

// Create lowercase mapping for case-insensitive matching
const SKILL_MAP = new Map<string, string>();
ALL_SKILLS.forEach((skill) => {
  SKILL_MAP.set(skill.toLowerCase(), skill);
});

/**
 * Extract skills from text using keyword matching
 */
export function extractSkillsFromText(text: string): string[] {
  const normalizedText = text.toLowerCase();
  const foundSkills = new Set<string>();

  // Check each skill in our database
  for (const [lowercase, original] of SKILL_MAP.entries()) {
    // Create word boundary regex for accurate matching
    const regex = new RegExp(`\\b${escapeRegex(lowercase)}\\b`, "i");
    if (regex.test(normalizedText)) {
      foundSkills.add(original);
    }
  }

  return Array.from(foundSkills);
}

/**
 * Escape special regex characters
 */
function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Categorize skills by type
 */
export function categorizeSkills(skills: string[]): Record<string, string[]> {
  const categorized: Record<string, string[]> = {};

  for (const [category, categorySkills] of Object.entries(SKILL_DATABASE)) {
    const matching = skills.filter((skill) =>
      categorySkills.some((cs) => cs.toLowerCase() === skill.toLowerCase()),
    );
    if (matching.length > 0) {
      categorized[category] = matching;
    }
  }

  return categorized;
}

/**
 * Find missing skills that are in JD but not in resume
 */
export function findMissingSkills(
  resumeSkills: string[],
  jdSkills: string[],
): string[] {
  const resumeSkillsLower = new Set(resumeSkills.map((s) => s.toLowerCase()));

  return jdSkills.filter(
    (skill) => !resumeSkillsLower.has(skill.toLowerCase()),
  );
}

/**
 * Calculate skill match percentage
 */
export function calculateSkillMatch(
  resumeSkills: string[],
  jdSkills: string[],
): number {
  if (jdSkills.length === 0) {
    return 100; // No requirements means full match
  }

  const resumeSkillsLower = new Set(resumeSkills.map((s) => s.toLowerCase()));

  const matchedCount = jdSkills.filter((skill) =>
    resumeSkillsLower.has(skill.toLowerCase()),
  ).length;

  return Math.round((matchedCount / jdSkills.length) * 100);
}

/**
 * Get skill importance based on category
 */
export function getSkillPriority(skill: string): "high" | "medium" | "low" {
  const skillLower = skill.toLowerCase();

  // Technical skills are generally higher priority
  const highPriorityCategories = [
    "programming",
    "frontend",
    "backend",
    "databases",
    "cloud",
    "aiml",
  ];
  const mediumPriorityCategories = ["tools", "testing", "mobile", "security"];

  for (const category of highPriorityCategories) {
    if (SKILL_DATABASE[category].some((s) => s.toLowerCase() === skillLower)) {
      return "high";
    }
  }

  for (const category of mediumPriorityCategories) {
    if (SKILL_DATABASE[category].some((s) => s.toLowerCase() === skillLower)) {
      return "medium";
    }
  }

  return "low";
}
