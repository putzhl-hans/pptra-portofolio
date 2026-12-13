"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/header";
import { site } from "@/lib/site";

function useScrollFade() {
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    const updateOpacity = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / docHeight;
      setOpacity(progress > 0.95 ? 0 : 1);
    };
    updateOpacity(); // initial position
    window.addEventListener("scroll", updateOpacity, { passive: true });
    return () => window.removeEventListener("scroll", updateOpacity);
  }, []);
  return opacity;
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7 17 17 7M7 7h10v10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-6 grid gap-4 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4">
        <p className="uppercase text-xs tracking-wider text-muted mb-2">{index}</p>
        <h2 className="type-section-heading">{title}</h2>
      </div>
      {intro ? (
        <p className="type-body max-w-xl">{intro}</p>
      ) : null}
    </div>
  );
}

// ----- Hero Section (01-hero.jpeg: 414×259, horizontal split) -----
function HeroSection() {
  return (
    <section id="hero" className="relative bg-[var(--bg)] overflow-hidden min-h-[260px]">
      <div className="container-shell reveal grid grid-cols-12 gap-4 md:gap-6 items-end py-8 md:py-12">
        <div className="col-span-7 md:col-span-6 reveal">
          <h1 className="type-hero-name">
            {site.name}
          </h1>
          <p className="type-hero-role">
            {site.role}
          </p>
        </div>

        <div className="col-span-5 md:col-span-6 flex flex-col gap-3 reveal reveal-delay-1">
          <div className="flex-shrink-0 relative w-20 h-20 rounded-full overflow-hidden border border-[var(--line)]">
            <img
              src="/assets/images/avatar.jpg"
              alt="Putra avatar"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="type-hero-role font-medium truncate">
            {site.role}
          </p>
          <p className="type-body text-sm line-clamp-2">
            {site.location}
          </p>
          <p className="type-body text-sm line-clamp-2">
            {site.availability}
          </p>
        </div>

        <div className="col-span-12 md:col-span-6 md:order-2 flex flex-col gap-4 reveal reveal-delay-2">
          <div>
            <a
              href="#projects"
              className="inline-block rounded-full border border-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--bg)] hover:bg-[var(--accent)] transition-colors"
            >
              View Work
            </a>
          </div>
        </div>
      </div>

      {/* Tools row at bottom of hero -- matches reference 01-hero.jpeg bottom band */}
      <div className="absolute bottom-0 left-0 right-0 container-shell py-2 flex flex-wrap gap-2">
        {["Figma", "React", "TypeScript", "JavaScript", "Git", "Vite"].map((tool, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-1.5 text-sm text-[var(--fg)] hover:bg-[color-mix(in srgb,var(--bg-elev)_90%,transparent)] transition-colors"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}

// ----- Services + Personal Statement Section (02-services-and-personal-statement.jpeg: 414×337) -----
// Reference: 3 numbered service items stacked vertically with 1px divider lines between them,
function ServicesPersonalSection() {
  return (
    <section id="services-personal" className="hairline border-t">
      <div className="container-shell section-pad">
        {/* Three services stacked vertically with divider lines between */}
        <div className="grid gap-2 md:grid-cols-1 md:gap-4">
          {site.services.map((service, i) => (
            <div
              key={service.id}
              className="group rounded-border grid gap-2 border-b border-[var(--line)]/60 py-3 transition-colors hover:bg-[var(--bg-elev)]"
            >
              <div className="text-left md:text-left">
                <span className="font-mono text-xs tracking-wider text-[var(--muted)]">
                  {service.id}/
                </span>
                <h3 className="mt-0.5 text-sm font-display font-bold leading-tight tracking-[-0.02em] text-[var(--fg)]">
                  {service.title}
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed tracking-[-0.02em] text-[var(--muted)]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Personal statement with avatar below the services */}
        <div className="mt-6 grid gap-4 md:gap-8">
          <div>
            <p className="uppercase text-xs tracking-wider text-muted mb-2">Personal Statement</p>
            <h2 className="type-statement mt-1.5">
              {site.personalStatement.headline}
            </h2>
            <p className="type-body mt-2 max-w-xl">
              {site.personalStatement.body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Contact Section (contact.jpeg: 414×312, two halves) -----
function ContactSection() {
  const [isCopied, setIsCopied] = useState(false);

  return (
    <section id="contact" className="hairline border-t">
      <div className="container-shell section-pad">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 reveal">
            <p className="uppercase text-xs tracking-wider text-muted mb-4">Contact</p>
            <h2 className="text-3xl font-display font-bold leading-tight text-[var(--fg)] sm:text-4xl">
              Let&#39;s make something
              <span className="text-[var(--accent)]"> meaningful.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
              Have a project in mind, an opportunity, or just want to say hi?
              My inbox is always open.
            </p>
            <div className="mt-8 text-sm text-[var(--accent)]">
              Contact form not connected to backend — email me directly at{" "}
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${site.email}`}
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  {site.email}
                </a>
                <button
                  onClick={() => setIsCopied(true)}
                  className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1.5 text-xs text-[var(--muted)] hover:bg-[var(--bg-elev)/80] transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {isCopied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 md:justify-self-end reveal reveal-delay-1">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 text-lg text-[var(--fg)] underline decoration-line underline-offset-8 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] sm:text-xl"
            >
              {site.email}
              <ArrowIcon className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Projects Section -----
function ProjectsSection() {
  return (
    <section id="projects" className="hairline border-t">
      <div className="container-shell section-pad">
        <SectionHeading
          index="06 / Projects"
          title="Selected Projects"
        />
        <div className="grid gap-6 md:grid-cols-1 md:gap-8">
          {site.projects.map((project, i) => (
            <div
              key={project.title}
              className="group rounded-border border border-[var(--line)]/40 bg-[var(--bg-elev)] p-6 transition-colors hover:border-[var(--line)] hover:bg-[var(--bg-elev)/80]"
            >
              <h3 className="text-lg font-display font-bold leading-tight tracking-[-0.02em] text-[var(--fg)] mb-3">
                {project.title}
              </h3>
              <p className="type-body text-sm leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--fg)] hover:bg-[var(--bg-elev)] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex gap-2 text-sm font-medium rounded-full border border-[var(--line)]/40 bg-[var(--bg-elev)] px-4 py-2.5 text-[var(--accent)] hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors"
              >
                View on GitHub
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 3h14v2H5V3m3 4h8v2h-8V7m3 4h8v2h-8v-2m-3 8V19h2v-2H8v2z"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// (smooth scroll handled inline in hero/contact CTA clicks)

// ----- About Me Section -----
function AboutMeSection() {
  return (
    <section id="about" className="hairline border-t">
      <div className="container-shell section-pad">
        <SectionHeading
          index="05 / About Me"
          title="About Me"
        />
        <div className="grid gap-4 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8 md:col-start-1 reveal">
            <p className="text-[var(--muted)] leading-relaxed max-w-xl">
              I&#39;m Putra, a UI/UX Designer &amp; Frontend Developer based in Indonesia. I&#39;m interested in the intersection of design and technology, enjoying how people interact with digital products and turning those insights into intuitive, functional, and thoughtfully crafted interfaces.
            </p>
            <p className="mt-4 text-[var(--muted)] leading-relaxed max-w-xl">
              What drives me is curiosity—understanding not just how an interface looks, but why it feels effortless to use and how it works under the hood. Lately, I’ve been exploring modern web apps and AI-assisted tools, bridging clean visual design with practical frontend engineering.
            </p>
            <div className="mt-8">
              <p className="uppercase text-xs tracking-wider text-muted mb-2">What I work with</p>
              <ul className="flex flex-wrap gap-2">
                {site.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-2 text-sm text-[var(--fg)] hover:bg-[var(--bg-elev)/80] transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="md:col-span-4 reveal">
            <div className="hairline space-y-4 pt-4 text-sm">
              <div className="aspect-[4/5] rounded-2xl border border-[var(--line)]/40 overflow-hidden bg-[var(--bg-elev)] mb-4">
                <img
                  src="/assets/images/okok.jpeg"
                  alt="Putra personal photo"
                  className="w-full h-full object-cover object-right-bottom"
                />
              </div>
              <div>
                <p className="uppercase text-xs tracking-wider text-muted mb-2">Location</p>
                <p className="text-[var(--fg)]">{site.location}</p>
              </div>
              <div>
                <p className="uppercase text-xs tracking-wider text-muted mb-2">Focus</p>
                <p className="text-[var(--fg)]">Web Apps & AI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const opacity = useScrollFade();

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Header />
      <main className="container-shell py-8 md:py-12">
        <HeroSection />
        <ServicesPersonalSection />
        <AboutMeSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="border-t border-[var(--line)]">
        <div className="container-shell flex flex-col gap-6 py-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xl text-[var(--fg)]">
              {site.name.split(" ")[0].toLowerCase()}
              <span className="text-[var(--accent)]">.</span>
            </p>
            <p className="text-sm text-[var(--muted)]">
              &copy; {new Date().getFullYear()} {site.name}. Built with Next.js.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
                >
                  {social.label}
                  <ArrowIcon className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <div
        className="fixed inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none z-20 transition-opacity duration-300 bg-gradient-to-t from-[var(--bg)] via-[var(--bg-elev)_75%] to-transparent opacity-90"
        style={{ opacity }}
      />
    </div>
  );
}