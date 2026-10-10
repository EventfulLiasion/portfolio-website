export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

/**
 * Based on the owner's resume, extended only with technologies verified
 * in the showcased repositories (Python, C#, FastAPI, OpenGL…).
 * Ordered by exposure, not mastery — edit freely in this file.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    note: "From resume + repos",
    items: ["C", "C++", "JavaScript", "Python", "C#", "SQL", "HTML", "CSS"],
  },
  {
    title: "Backend & data",
    note: "APIs, stores and patterns built with",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Redis",
      "FastAPI",
      "BullMQ",
      "Celery",
      "JWT",
      "Zod",
      "OpenAPI",
      "Prometheus",
    ],
  },
  {
    title: "Frontend, apps & graphics",
    note: "Interfaces and rendering worked with",
    items: [
      "React",
      "Vite",
      "Chart.js",
      "HTML5",
      "CSS3",
      "Canvas",
      "OpenGL",
      "GLFW",
      "PySide6",
      "SignalR",
    ],
  },
  {
    title: "Tooling & practices",
    note: "Day-to-day workflow",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "npm",
      "CMake",
      "pytest",
      "Adversarial testing",
    ],
  },
];
