export interface StackCategory {
  id: string;
  title: string;
  indexLabel: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl: string;
  metrics: { label: string; value: string }[];
}

export interface JourneyNode {
  id: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  description: string;
  kind: "experience" | "education";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  code: string;
}

export const PORTFOLIO_PROFILE = {
  shortName: "Abhayjeet",
  fullName: "Abhayjeet Singh",
  location: "New Delhi / Noida, India",
  headline: "Software & AI Engineer | Technical Trainee | Final-Year MCA @ ABES Engineering College",
  bio: "Final-year MCA student (84.10%) combining 1+ year of tech market research experience at XDBS Worldwide with hands-on software engineering, AI workflows, front-end development, and end-to-end data analytics. I build production-ready dashboards, LLM-powered web apps, and automated reporting pipelines.",
  email: "abhayjeet1903@gmail.com",
  phone: "+91 6396848534",
  linkedinUrl: "https://www.linkedin.com/in/ai-engineer-abhayjeetsingh",
  githubUrl: "https://github.com/AbhayThakurAJ",
  resumeUrl: "/Abhayjeet_Singh_Combined_Resume.pdf",
  traineeResumeUrl: "/Abhayjeet_Singh_Technical_Trainee_Resume.pdf",
  portraitUrl: "/portrait.jpg",
} as const;

export function isConfiguredUrl(url?: string): boolean {
  return Boolean(url && /^https?:\/\//i.test(url));
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "languages-core",
    title: "Languages & Core",
    indexLabel: "01 // CORE",
    skills: [
      "Python",
      "C++",
      "JavaScript",
      "SQL",
      "OOP",
      "Data Structures & Algorithms",
    ],
  },
  {
    id: "ai-data-testing",
    title: "AI, Data & Testing",
    indexLabel: "02 // AI & DATA",
    skills: [
      "Google Gemini API",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Plotly",
      "Statistical Analysis (EDA)",
      "Data Cleaning & Validation",
      "Pytest",
      "Testing & Debugging",
    ],
  },
  {
    id: "web-db-tools",
    title: "Web, DB & Tools",
    indexLabel: "03 // INFRA",
    skills: [
      "HTML5",
      "CSS3",
      "SQLite (3NF Star Schema)",
      "MySQL",
      "JWT Auth",
      "Git",
      "GitHub CI/CD",
      "Power BI",
      "VS Code",
      "Cursor AI / Claude / ChatGPT",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "hiring-trend-analysis",
    code: "PRJ-01",
    title: "Hiring Trend Analysis",
    subtitle: "HCLTech Career Shaper",
    summary:
      "End-to-end tech hiring analytics platform evaluating Indian job market trends.",
    highlights: [
      "10-screen interactive Streamlit & Plotly dashboard with synchronized global slicers & dynamic KPI cards",
      "Normalized 3NF SQLite Star Schema modeling 652 job postings and 2,600+ skills",
      "Full EDA in Jupyter (Tukey's IQR outlier detection, OLS regression)",
      "Deployed with GitHub CI/CD and 15 automated Pytest unit tests (100% pass rate)",
    ],
    stack: [
      "Python",
      "SQLite",
      "Pandas",
      "Plotly",
      "Streamlit",
      "Pytest",
      "GitHub CI/CD",
    ],
    liveUrl: "https://hiring-trend-analysis-recruit.streamlit.app/",
    githubUrl: "https://github.com/AbhayThakurAJ/hiring-trend-analysis",
    metrics: [
      { label: "Dashboard Views", value: "10 Screens" },
      { label: "Star Schema", value: "652 Jobs / 2,600+ Skills" },
      { label: "Pytest Suite", value: "15 / 15 Passing" },
    ],
  },
  {
    id: "ai-career-navigator",
    code: "PRJ-02",
    title: "AI Career Navigator",
    subtitle: "Gemini LLM Platform",
    summary:
      "LLM-powered personalized career roadmap generator built with the Google Gemini API.",
    highlights: [
      "Developed a roadmap generator using the Google Gemini API with structured prompt engineering",
      "Built the frontend with HTML, CSS, and JavaScript to collect user interests and career goals through a simple input flow",
      "Structured generated output into clear milestones and skill-building steps for each selected career path",
      "Tested and debugged prompts and API responses to keep generated roadmaps consistent and well-formatted",
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Google Gemini API",
      "Prompt Engineering",
    ],
    liveUrl: "https://ai-career-navigator2026.netlify.app/",
    githubUrl: "https://github.com/AbhayThakurAJ/ai-career-navigator",
    metrics: [
      { label: "LLM Engine", value: "Google Gemini" },
      { label: "Output Format", value: "Structured Milestones" },
      { label: "Architecture", value: "Clean Web Flow" },
    ],
  },
  {
    id: "student-performance-analyzer",
    code: "PRJ-03",
    title: "Student Performance Analyzer",
    subtitle: "Academic Analytics Suite",
    summary:
      "Interactive academic analytics dashboard with automated reporting.",
    highlights: [
      "Developed an interactive dashboard in Python using Pandas, NumPy, and Streamlit to analyze student academic performance",
      "Implemented data cleaning, preprocessing, and validation to handle missing values, duplicate records, and invalid marks",
      "Performed statistical analysis using mean, median, standard deviation, subject-wise averages, and student rankings",
      "Built interactive visualizations and filters to identify academic trends and compare subject-wise results",
      "Automated CSV and PDF report generation with configurable grading criteria",
    ],
    stack: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly"],
    liveUrl: "https://student-performance-analyzer-123.streamlit.app/",
    githubUrl: "https://github.com/AbhayThakurAJ/student-performance-analyzer",
    metrics: [
      { label: "Data Pipeline", value: "Dedupe & Validation" },
      { label: "Statistics", value: "Mean / SD / Rankings" },
      { label: "Exports", value: "CSV & PDF Reports" },
    ],
  },
];

export const JOURNEY_TIMELINE: JourneyNode[] = [
  {
    id: "hcltech",
    period: "Nov 2026",
    role: "Data Analytics Trainee",
    organization: "HCLTech (Career Shaper Programme)",
    location: "Noida",
    description:
      "Engineered and deployed the Hiring Trend Analysis platform.",
    kind: "experience",
  },
  {
    id: "ibm-skillsbuild",
    period: "Jul 2026",
    role: "AI + Sustainability Virtual Intern",
    organization: "IBM SkillsBuild",
    description:
      "Completed AI workflow design & model lifecycle tracking modules; devised a 3-metric sustainability evaluation framework and presented analytical findings during cohort reviews.",
    kind: "experience",
  },
  {
    id: "mca-abes",
    period: "Sep 2025 – Sep 2027",
    role: "MCA (Computer Engineering)",
    organization: "ABES Engineering College",
    location: "Ghaziabad",
    description:
      "Final-year Master of Computer Applications candidate maintaining 84.10% aggregate.",
    kind: "education",
  },
  {
    id: "xdbs-worldwide",
    period: "Aug 2024 – Sep 2025",
    role: "Senior Research Analyst",
    organization: "XDBS Worldwide",
    description:
      "Analyzed Cloud, AI/ML, IoT, DevOps & SaaS markets; awarded Star of the Quarter.",
    kind: "experience",
  },
  {
    id: "bca-apex",
    period: "Aug 2020 – Aug 2023",
    role: "BCA",
    organization: "Apex Institute of Technology",
    location: "Rampur",
    description:
      "Bachelor of Computer Applications graduate with 67.95% aggregate.",
    kind: "education",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "oci-ai",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    code: "OCI-2025",
  },
  {
    id: "azure-ai",
    title: "Microsoft Azure AI Essentials Professional Certificate",
    issuer: "Microsoft",
    code: "AZURE-AI",
  },
  {
    id: "iitm-aiml",
    title: "AI/ML Using Python (IITM Pravartak / IIT Madras)",
    issuer: "IITM Pravartak",
    code: "IITM-ML",
  },
  {
    id: "deloitte-cyber",
    title: "Deloitte Australia – Cyber Job Simulation",
    issuer: "Deloitte",
    code: "CYBER-SIM",
  },
];

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  score: string;
  period?: string;
}

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: "mca",
    degree: "MCA (Computer Engineering)",
    institution: "ABES Engineering College, Ghaziabad",
    score: "84.10%",
    period: "Sep 2025 – Sep 2027",
  },
  {
    id: "bca",
    degree: "BCA",
    institution: "Apex Institute of Technology, Rampur",
    score: "67.95%",
    period: "Aug 2020 – Aug 2023",
  },
  {
    id: "class-12",
    degree: "Class XII",
    institution: "New Age Public School",
    score: "79.40%",
  },
  {
    id: "class-10",
    degree: "Class X",
    institution: "New Age Public School",
    score: "70.60%",
  },
];

export const STARTER_PROMPTS = [
  "Tell me about Hiring Trend Analysis",
  "What is his work experience?",
  "What's his tech stack?",
  "How can I contact him?",
] as const;
