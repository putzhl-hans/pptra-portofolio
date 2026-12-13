export const site = {
  name: "Pptra",
  role: "UI/UX Designer\nFrontend Developer",
  tagline: "I don't learn to collect answers. I learn to ask better questions.",
  location: "Indonesia",
  availability: "Open for new opportunities",
  email: "putrapjaa1@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/putzhl-hans" },
    { label: "Instagram", href: "https://www.instagram.com/nupocc_" },
  ],
  about: [
    "I don't learn to collect answers.\nI learn to ask better questions.\nI build to understand, and stay curious to discover what's next.",
  ],
  skills: [
    "UI/UX Design",
    "Frontend Development",
    "React",
    "TypeScript",
    "Figma",
    "Git",
    "Vite",
    "Design Systems",
  ],
  services: [
    {
      id: "01",
      title: "AI & Intelligent Systems",
      description:
        "AI agents with long-term memory, tool-calling, permission systems, and autonomous decision-making.",
    },
    {
      id: "02",
      title: "React & Task Management",
      description:
        "Component-based tracking apps, project workflows, and task automation with React and TypeScript.",
    },
    {
      id: "03",
      title: "Full-Stack Web Development",
      description:
        "TypeScript-powered web applications bridging design systems, frontend architecture, and backend integration.",
    },
  ],
  personalStatement: {
    headline: "I build to understand, and stay curious to discover what's next.",
    body:
      "I enjoy exploring the intersection of design and technology, turning ideas into thoughtful and functional digital experiences.",
  },
  projects: [
    {
      title: "Mupa V0.1",
      description:
        "Personal AI agent with long-term memory, tool-calling, project/task management, and a permission system requiring explicit confirmation for data writes.",
      tags: ["AI", "Next.js", "SQLite", "Tool-calling", "Permission System"],
      href: "https://github.com/putzhl-hans/nexus",
      year: "2024",
    },
    {
      title: "Tracking App",
      description:
        "Application for tracking projects, tasks, and progress with a simple, intuitive interface.",
      tags: ["React", "TypeScript", "Tracking", "Task Management"],
      href: "https://github.com/putzhl-hans/tracking-app",
      year: "2023",
    },
  ],
  testimonialsEnabled: false,
  experience: [],
};
export type Site = typeof site;