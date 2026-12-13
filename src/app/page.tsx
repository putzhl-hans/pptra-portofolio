import { Header } from "@/components/header";
import { site } from "@/lib/site";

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
        <h2 className="text-2xl font-display font-bold leading-tight text-fg sm:text-3xl">{title}</h2>
      </div>
      {intro ? (
        <p className="max-w-xl text-base leading-relaxed text-muted md:col-span-7 md:col-start-6">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

// ----- Hero Section (01-hero.jpeg: 414×259, horizontal split) -----
function HeroSection() {
  return (
    <section id="hero" className="relative bg-[var(--bg)] overflow-hidden min-h-[260px]">
      <div className="absolute inset-0 reveal">
        <div className="container-shell flex flex-col md:flex-row md:items-end md:justify-between py-8 md:py-12 gap-4">
          <div className="w-full md:w-max reveal">
            <a
              href="#top"
              className="font-display text-[1.35rem] tracking-tight text-fg transition-colors hover:text-accent mb-4 block md:inline-block"
              aria-label={`${site.name} home`}
            >
              {site.name.split(" ")[0].toLowerCase()}
              <span className="text-accent">.</span>
            </a>

            <h1 className="type-hero-name">
              {site.name}
            </h1>
            <p className="type-hero-role">
              {site.role}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-end gap-4 reveal reveal-delay-1">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border border-[var(--line)]">
              <img
                src="/assets/images/avatar.png"
                alt="Putra avatar"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center md:text-left">
              <p className="text-base md:text-lg text-[var(--muted)] mb-2">
                {site.role}
              </p>
              <p className="text-sm md:text-base text-[var(--fg)]">
                {site.location}
              </p>
              <p className="text-sm md:text-base font-medium text-[var(--fg)]">
                {site.availability}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tools row at bottom of hero -- matches reference 01-hero.jpeg bottom band */}
      <div className="absolute bottom-0 left-0 right-0 container-shell py-2 flex flex-wrap gap-2">
        {["Figma", "React", "TypeScript", "JavaScript", "Git", "Vite"].map((tool, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-1.5 text-sm text-[var(--fg)]"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}

// ----- Services + Personal Statement Section (02-services-and-personal-statement.jpeg: 414×337) -----
// Reference: 3 numbered service items stacked vertically with 1px divider lines (:
// between them, then personal statement + avatar below.
function ServicesPersonalSection() {
  return (
    <section id="services-personal" className="hairline border-t">
      <div className="container-shell section-pad">
        {/* Three services stacked vertically with divider lines between */}
        <div className="grid gap-2 md:grid-cols-1 md:gap-4">
          {site.services.map((service, i) => (
            <div
              key={service.id}
              className="group grid gap-2 border-t border-[var(--line)] py-3 transition-colors hover:bg-[var(--bg-elev)]"
            >
              <div className="text-center">
                <span className="font-mono text-sm text-[var(--muted)]">
                  {service.id}/
                </span>
                <h3 className="mt-1 text-xl font-display font-bold text-[var(--fg)]">
                  {service.title}
                </h3>
              </div>
              <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Personal statement with avatar below the services */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-8">
          <div>
            <p className="uppercase text-xs tracking-wider text-muted mb-4">Personal Statement</p>
            <h2 className="text-3xl font-display font-bold leading-tight text-[var(--fg)] sm:text-4xl">
              {site.personalStatement.headline}
            </h2>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {site.personalStatement.body}
            </p>
          </div>
          <div className="hairline max-w-xs space-y-4 pt-6 text-sm">
            <div>
              <p className="uppercase text-xs tracking-wider text-muted mb-2">Location</p>
              <p className="text-[var(--fg)]">{site.location}</p>
            </div>
            <div>
              <p className="uppercase text-xs tracking-wider text-muted mb-2">Focus</p>
              <p className="text-[var(--fg)]">Design, web, and thoughtful details</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Contact Section (contact.jpeg: 414×312, two halves) -----
function ContactSection() {
  return (
    <section id="contact" className="hairline border-t">
      <div className="container-shell section-pad">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 reveal">
            <p className="uppercase text-xs tracking-wider text-muted mb-4">Contact</p>
            <h2 className="text-3xl font-display font-bold leading-tight text-[var(--fg)] sm:text-4xl">
              Let's make something
              <span className="text-[var(--accent)]"> meaningful.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
              Have a project in mind, an opportunity, or just want to say hi?
              My inbox is always open.
            </p>
            <p className="mt-8 text-sm text-[var(--accent)]">
              Contact form not connected to backend — email me directly at{" "}
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-line underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                {site.email}
              </a>
            </p>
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

// ----- Selected Works / Projects Section (latest-projects.jpeg: 414×504, 3-column grid) -----
function SelectedWorksSection() {
  return (
    <section id="works" className="hairline border-t">
      <div className="container-shell section-pad">
        <SectionHeading
          index="04 / Selected Works"
          title="Selected projects"
          intro="A few things I've worked on. Replace these with your own projects, links, and stories."
        />
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {site.projects.map((project, i) => (
            <article
              key={project.title}
              className="group grid gap-4 border-t border-[var(--line)] py-7 transition-colors hover:bg-[var(--bg-elev)]"
            >
              <div className="md:text-left">
                <span className="font-mono text-sm text-[var(--muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-display font-bold text-[var(--fg)]">
                  {project.title}
                  <ArrowIcon className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </h3>
                <p className="mt-2 font-mono text-xs tracking-wide text-[var(--muted)]">
                  {project.year}
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <p className="text-[0.98rem] leading-relaxed text-[var(--muted)]">
                  {project.description}
                </p>
              </div>
              <div className="mt-4 grid gap-x-2 gap-y-1 md:justify-end">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-xs tracking-wide text-[var(--muted)]"
                  >
                    {tag}
                  </li>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- About Me Section -----
function AboutMeSection() {
  return (
    <section id="about" className="hairline border-t">
      <div className="container-shell section-pad">
        <SectionHeading
          index="05 / About Me"
          title="About Me"
          intro="A simple snapshot of your journey. Edit or remove this section if you don't need it."
        />
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 md:col-start-6 reveal">
            <p className="text-[var(--muted)] leading-relaxed">
              I'm interested in the intersection of design and technology. I enjoy understanding how people interact with digital products and turning those insights into interfaces that are intuitive, functional, and thoughtfully crafted.
            </p>
            <div className="mt-6">
              <p className="uppercase text-xs tracking-wider text-muted mb-4">What I work with</p>
              <ul className="flex flex-wrap gap-2">
                {site.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)]/70 px-4 py-2 text-sm text-[var(--fg)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="md:col-span-5 md:justify-self-end reveal">
            <div className="hairline max-w-xs space-y-4 pt-6 text-sm">
              <div>
                <p className="uppercase text-xs tracking-wider text-muted mb-2">Location</p>
                <p className="text-[var(--fg)]">{site.location}</p>
              </div>
              <div>
                <p className="uppercase text-xs tracking-wider text-muted mb-2">Focus</p>
                <p className="text-[var(--fg)]">Design, web, and thoughtful details</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Header />
      <HeroSection />
      <ServicesPersonalSection />
      <ContactSection />
      <SelectedWorksSection />
      <AboutMeSection />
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
    </div>
  );
}