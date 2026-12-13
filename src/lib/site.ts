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
      title: "SaaS Dashboard Concept",
      description:
        "A dashboard concept for a SaaS platform focusing on clean data visualization and intuitive workflow.",
      tags: ["Figma", "React", "TypeScript"],
      href: "https://example.com",
      year: "2026",
    },
    {
      title: "Mobile Application Design",
      description:
        "A mobile app design concept exploring user onboarding and interaction patterns.",
      tags: ["Figma", "UI Design"],
      href: "https://example.com",
      year: "2025",
    },
    {
      title: "Digital Product Landing Page",
      description:
        "A landing page design for a digital product showcasing features and value proposition.",
      tags: ["Figma", "HTML", "CSS"],
      href: "https://example.com",
      year: "2025",
    },
  ],
  testimonialsEnabled: false,
  experience: [],
};
export type Site = typeof site;