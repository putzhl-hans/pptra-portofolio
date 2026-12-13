import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/85 backdrop-blur-md">
      <div className="container-shell flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="font-display text-[1.35rem] tracking-tight text-fg transition-colors hover:text-accent"
          aria-label={`${site.name} home`}
        >
          {site.name.split(" ")[0].toLowerCase()}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-5">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm text-muted md:flex"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative decoration-line decoration-[var(--line)] transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
      <nav
        aria-label="Primary mobile"
        className="container-shell flex gap-5 overflow-x-auto border-t border-line/60 py-3 text-sm text-muted md:hidden"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="relative decoration-line decoration-[var(--line)] transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
