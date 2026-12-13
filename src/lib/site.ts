export const site = {
  name: "Pptra",
  role: "UI/UX Designer & Frontend Developer",
  tagline: "Building thoughtful digital experiences through design and technology.",
  location: "Indonesia",
  availability: "Open for new opportunities",
  email: "putra@pptra.id",
  socials: [
    { label: "GitHub", href: "https://github.com/putzhl-hans" },
    { label: "Instagram", href: "https://instagram.com/putra" },
    { label: "LinkedIn", href: "https://linkedin.com/in/putzhl-hans" },
    { label: "Behance", href: "https://behance.net/putra" },
  ],
  about: [
    "I'm interested in the intersection of design and technology. I enjoy understanding how people interact with digital products and turning those insights into interfaces that are intuitive, functional, and thoughtfully crafted.",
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
      title: "UI/UX Design",
      description:
        "Interface design, user experience thinking, wireframing, prototyping, responsive design.",
    },
    {
      id: "02",
      title: "Frontend Development",
      description:
        "React development, component-based architecture, responsive implementation, UI development.",
    },
    {
      id: "03",
      title: "Design to Development",
      description:
        "Figma to code, design consistency, interaction implementation, interface refinement.",
    },
  ],
  personalStatement: {
    headline: "Obsessed with how things feel, not just how they look.",
    body: "I enjoy exploring the intersection of design and technology, turning ideas into thoughtful and functional digital experiences.",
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