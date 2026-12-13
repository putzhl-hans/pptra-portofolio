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
    <div className="mb-12 grid gap-6 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-4">
        <p className="label mb-3">{index}</p>
        <h2 className="text-3xl leading-tight text-fg sm:text-4xl">{title}</h2>
      </div>
      {intro ? (
        <p className="max-w-2xl text-base leading-7 text-muted md:col-span-7 md:col-start-6 md:pt-8">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

function ToolsShowcase() {
  const tools = [
    { name: "Figma", key: "figma" },
    { name: "React", key: "react" },
    { name: "TypeScript", key: "typescript" },
    { name: "JavaScript", key: "javascript" },
    { name: "Git", key: "git" },
    { name: "Vite", key: "vite" },
  ];

  return (
    <section id="tools" className="hairline">
      <div className="container-shell section-pad">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-6 lg:grid-cols-6 xl:grid-cols-6 gap-2">
          {tools.map((tool) => (
            <div
              key={tool.key}
              className="flex items-center gap-2 rounded-full border border-line bg-bg-elev/70 px-4 py-2 text-sm text-fg"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 13h18v6H3zM3 8h18v6H3zM3 3h18v6H3z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {tool.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="hairline">
      <div className="container-shell section-pad">
        <SectionHeading
          index="03 / Services"
          title="Services"
          intro="What I offer as a UI/UX designer and frontend developer."
        />
        <div className="grid gap-6 md:grid-cols-12">
          {site.services.map((service) => (
            <div
              key={service.id}
              className="group grid gap-4 border-t border-line py-7 transition-colors hover:bg-bg-elev/40 md:grid-cols-12 md:items-start md:gap-8 md:px-2"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-sm text-muted">
                  {service.id}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="flex items-center gap-2 text-2xl text-fg">
                  {service.title}
                  <ArrowIcon className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </h3>
                <p className="mt-2 font-mono text-xs tracking-wide text-muted">
                  {service.description}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-[0.98rem] leading-7 text-muted">
                  {service.description}
                </p>
              </div>
              <div className="md:col-span-3">
                <ul className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end">
                  {/* Tags would go here, using service description as context */}
                  {service.description.split(" ").slice(0, 3).map((tag, i) => (
                    <li
                      key={i}
                      className="font-mono text-xs tracking-wide text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}

function PersonalStatementSection() {
  return (
    <section id="personal-statement" className="hairline">
      <div className="container-shell section-pad">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-6">
            <div className="space-y-5 text-[1.02rem] leading-8 text-muted">
              <p className="label mb-4">Personal Statement</p>
              <h2 className="text-3xl leading-tight text-fg sm:text-4xl">
                {site.personalStatement.headline}
              </h2>
              <p className="text-[1.02rem] leading-8 text-muted">
                {site.personalStatement.body}
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:justify-self-end reveal">
            <div className="hairline max-w-xs space-y-5 pt-6 text-sm">
              <div>
                <p className="label mb-2">Location</p>
                <p className="text-fg">{site.location}</p>
              </div>
              <div>
                <p className="label mb-2">Focus</p>
                <p className="text-fg">Design, web, and thoughtful details</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectedWorksSection() {
  return (
    <section id="works" className="hairline">
      <div className="container-shell section-pad">
        <SectionHeading
          index="04 / Selected Works"
          title="Selected projects"
          intro="A few things I've worked on. Replace these with your own projects, links, and stories."
        />
        <div className="space-y-0">
          {site.projects.map((project, i) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group grid gap-4 border-t border-line py-7 transition-colors hover:bg-bg-elev/40 md:grid-cols-12 md:items-start md:gap-8 md:px-2"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-sm text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="flex items-center gap-2 text-2xl text-fg">
                  {project.title}
                  <ArrowIcon className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </h3>
                <p className="mt-2 font-mono text-xs tracking-wide text-muted">
                  {project.year}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-[0.98rem] leading-7 text-muted">
                  {project.description}
                </p>
              </div>
              <div className="md:col-span-3">
                <ul className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-xs tracking-wide text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}

function AboutMeSection() {
  return (
    <section id="about" className="hairline">
      <div className="container-shell section-pad">
        <SectionHeading
          index="05 / About Me"
          title="About Me"
          intro="A simple snapshot of your journey. Edit or remove this section if you don't need it."
        />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-6">
            <div className="space-y-5 text-[1.02rem] leading-8 text-muted">
              <p className="label mb-4">I'm interested in the intersection of design and technology. I enjoy understanding how people interact with digital products and turning those insights into interfaces that are intuitive, functional, and thoughtfully crafted.</p>
              <div className="mt-10">
                <p className="label mb-4">What I work with</p>
                <ul className="flex flex-wrap gap-2">
                  {site.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-bg-elev/70 px-4 py-2 text-sm text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <div className="reveal">
              <img
                src="/assets/images/lplpl.jpeg"
                alt="Profile photo of Putra"
                className="rounded-full w-48 h-48 object-cover md:w-56 md:h-56"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  if (!site.testimonialsEnabled) {
    return null;
  }
  return (
    <section id="testimonials" className="hairline">
      <div className="container-shell section-pad">
        <SectionHeading
          index="06 / Testimonials"
          title="Testimonials"
          intro="What others say about working with me."
        />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="space-y-5 text-[1.02rem] leading-8 text-muted">
              <p className="label mb-4">Testimonial</p>
              <blockquote className="blockquote">
                <p className="text-fq">
                  "A great designer doesn't just make things look good — they make things work beautifully."
                </p>
                <footer className="blockquote-author">
                  — Someone Real
                </footer>
              </blockquote>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="space-y-5">
              <p className="label mb-4">More testimonials</p>
              <p className="text-[1.02rem] leading-8 text-muted">
                Toggle this section when you have real testimonials to share.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="hairline">
      <div className="container-shell section-pad">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label mb-4">04 / Contact</p>
            <h2 className="max-w-2xl text-4xl leading-tight text-fg sm:text-5xl">
              Let&apos;s make something
              <span className="text-accent"> meaningful.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-muted">
              Have a project in mind, an opportunity, or just want to say hi?
              My inbox is always open.
            </p>
            <p className="mt-8 text-sm text-accent">
              ⚠️ Contact form not connected to backend — email me directly at{" "}
              <a href={`mailto:${site.email}`} className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                {site.email}
              </a>
            </p>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 text-lg text-fg underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-xl"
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

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <Header />

      <main>
        <section className="container-shell pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className="grid gap-14 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-8">
              <p className="label reveal mb-6 flex items-center gap-3">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                {site.availability}
              </p>
              <h1 className="reveal reveal-delay-1 max-w-4xl text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.96] tracking-[-0.035em] text-fg">
                {site.name}
                <span className="mt-2 block font-sans text-[clamp(1.1rem,2.4vw,1.7rem)] font-normal tracking-normal text-muted">
                  {site.role}
                </span>
              </h1>
              <p className="reveal reveal-delay-2 mt-8 max-w-xl text-[1.05rem] leading-8 text-muted">
                {site.tagline}
              </p>
              <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                >
                  See my work
                  <ArrowIcon />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <div className="reveal reveal-delay-4 md:col-span-4 md:justify-self-end">
              <div className="hairline max-w-xs space-y-5 pt-6 text-sm">
                <div>
                  <p className="label mb-2">Location</p>
                  <p className="text-fg">{site.location}</p>
                </div>
                <div>
                  <p className="label mb-2">Focus</p>
                  <p className="text-fg">Design, web, and thoughtful details</p>
                </div>
                <div>
                  <p className="label mb-2">Contact</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ToolsShowcase />

        <ServicesSection />

        <PersonalStatementSection />

        <SelectedWorksSection />

        <AboutMeSection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <footer className="border-t border-line">
        <div className="container-shell flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl text-fg">
              {site.name.split(" ")[0].toLowerCase()}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 text-sm text-muted">
              &copy; {new Date().getFullYear()} {site.name}. Built with Next.js.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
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