export const profile = {
  name: "Richa Kumari",
  firstName: "Richa Kumari",
  location: "Hyderabad, India",
  email: "richakumari919935@gmail.com",
  emailLink: "https://mail.google.com/mail/?view=cm&fs=1&to=richakumari919935%40gmail.com",
  phone: "+91 7870043169",
  linkedin: "https://linkedin.com/in/richa-kumari25",
  github: "",
  photo: `${import.meta.env.BASE_URL}profile-img.jpg`,
  // Put your PDF in /public and set this to `${import.meta.env.BASE_URL}resume.pdf`
  // to show the "Resume" button.
  resumeUrl: "",
};

const CAREER_START = new Date(2025, 8, 1); // Sep 2025
const now = new Date();
const months =
  (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
  (now.getMonth() - CAREER_START.getMonth());
export const yearsOfExperience = Math.floor(months / 12);

export type Project = {
  name: string;
  domain: string;
  views: string[];
  workflows: Record<string, { summary: string; steps: { title: string; detail: string }[] }>;
  contributions: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    name: "Skolasti",
    domain: "Online learning management platform",
    views: ["Coach", "Educator"],
    workflows: {
      Coach: {
        summary: "A secure, multilingual route into the coach workspace.",
        steps: [
          { title: "Sign in securely", detail: "OTP or passkey authentication" },
          { title: "Choose a language", detail: "Interface language loads dynamically" },
          { title: "Open Coach workspace", detail: "Learning tools for coaches" },
        ],
      },
      Educator: {
        summary: "A secure, multilingual route into the educator workspace.",
        steps: [
          { title: "Sign in securely", detail: "OTP or passkey authentication" },
          { title: "Choose a language", detail: "Interface language loads dynamically" },
          { title: "Open Educator workspace", detail: "Learning tools for educators" },
        ],
      },
    },
    contributions: [
      "Contributed to full-stack development of a production LMS for coaches and educators",
      "Implemented multilingual translation resources and dynamic language selection with i18next",
      "Built passwordless OTP and Sign in with Passkey authentication using FusionAuth and WebAuthn",
      "Integrated React, Node.js and FusionAuth APIs while debugging authentication and workflow issues",
    ],
    tech: ["React.js", "Node.js", "TypeScript", "FusionAuth", "WebAuthn", "i18next", "REST APIs"],
  },
  {
    name: "AegisVision",
    domain: "Intelligent visual monitoring platform",
    views: ["Monitoring", "Alerts"],
    workflows: {
      Monitoring: {
        summary: "Pipeline activity moves from incoming events to live status.",
        steps: [
          { title: "Receive pipeline events", detail: "Services report status changes" },
          { title: "Process in background", detail: "RabbitMQ handles queued work" },
          { title: "Show live status", detail: "Updates stream through Socket.IO" },
        ],
      },
      Alerts: {
        summary: "Pipeline events are processed and delivered as live notifications.",
        steps: [
          { title: "Detect a status change", detail: "Pipeline event enters the system" },
          { title: "Queue alert processing", detail: "RabbitMQ handles background work" },
          { title: "Send a live notification", detail: "Updates stream through Socket.IO" },
        ],
      },
    },
    contributions: [
      "Developed a scalable monitoring application with React.js, Node.js, Express.js and PostgreSQL",
      "Designed RESTful APIs with Zod validation and Swagger documentation",
      "Built live pipeline status and notification features using Socket.IO",
      "Implemented RabbitMQ background processing, JWT access and refresh tokens, and Winston logging",
      "Managed Liquibase migrations and optimized database operations with SQL functions and stored procedures",
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Socket.IO", "RabbitMQ", "Liquibase", "Supabase"],
  },
];

export const experiences = [
  {
    title: "Associate Software Engineer",
    company: "InovarTech Private Limited",
    period: "Sep 2025 – Present",
    summary: "Building production-grade LMS and intelligent monitoring products as a full-stack developer.",
    points: [
      "Implemented internationalization, passwordless OTP authentication, and Passkey authentication with FusionAuth and WebAuthn",
      "Developed REST APIs, real-time updates, background jobs, and secure JWT authentication across frontend and backend services",
      "Used PostgreSQL, Supabase, Liquibase, SQL functions, and stored procedures for reliable data management",
      "Improved performance with caching, lazy loading, and optimized API handling while resolving production issues",
    ],
  },
];

export const skills = [
  { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "SQL"] },
  { category: "Frontend", items: ["React.js", "React Hooks", "Tailwind CSS", "React Hook Form", "i18next"] },
  { category: "Backend and APIs", items: ["Node.js", "Express.js", "RESTful APIs", "Microservices", "Zod", "Axios", "Swagger"] },
  { category: "Authentication and security", items: ["FusionAuth", "WebAuthn", "Passkeys", "Passwordless Authentication", "OTP", "JWT"] },
  { category: "Database and async", items: ["PostgreSQL", "Supabase", "Liquibase", "SQL Functions", "Stored Procedures", "Database Migrations", "Socket.IO", "RabbitMQ", "Winston"] },
  { category: "Engineering practices", items: ["State Management", "Internationalization", "Caching", "Lazy Loading", "API Integration", "Debugging", "Git", "GitHub", "Postman"] },
];

export const learning = ["Secure authentication", "Scalable APIs"];
