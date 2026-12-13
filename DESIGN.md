# DESIGN.md — Pptra Portfolio

Visual specification derived from the reference screenshots in `assets/images/`.
The references are the **primary source of truth** for composition, spacing, and typography.

## Reference Assets

| File | Size | Section |
|------|------|---------|
| `01-hero.jpeg` | 414×259 | Navigation + Hero (name, role, tagline, avatar, CTAs, tool row) |
| `02-services-and-personal-statement.jpeg` | 414×337 | Services (numbered rows) + Personal Statement + avatar |
| `contact.jpeg` | 414×312 | Contact section (two halves) |
| `latest-projects.jpeg` | 414×504 | Selected Works (project grid) |
| `lplpl.jpeg` | 414×1600 | Full combined reference (all sections stacked, mobile width) |

All references are **414px wide** → mobile-first design target.

## Visual System

### Color (monochromatic)
| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#050505` | Page background |
| `--bg-elev` | `#111111` | Elevated surfaces, pills |
| `--fg` | `#FFFFFF` | Primary text |
| `--muted` | `#A1A1AA` | Secondary text |
| `--line` | `#333333` | 1px dividers / borders |
| `--accent` | `#FFFFFF` | Accent (monochrome) |

Reference also contains warm portrait tones (≈`#4E2B24`, `#D8BBA0`, `#A55539`) that come from the embedded portrait photos — not from UI chrome.

### Typography
Two families only, self-hosted from `public/assets/fonts/`:
- **Space Grotesk** (`--font-display`) — display & headings (variable, 400–700)
- **Inter** (`--font-body`) — body & interface (variable, 200–900)

Scale (clamp, mobile → desktop):

| Role | Weight | Letter-spacing | Line-height | Size |
|------|--------|----------------|-------------|------|
| Hero name | 700 | -0.04em | 1.05 | 52 → 120px |
| Hero role | 600 | -0.025em | 1.3 | 17 → 30px |
| Section heading | 700 | -0.03em | 1.12 | 28 → 52px |
| Personal statement | 500 | -0.025em | 1.35 | 19 → 30px |
| Item / project title | 600 | -0.02em | 1.35 | 16 → 22px |
| List numbers (01/) | 400 | 0 | 1.35 | 12 → 15px (muted) |
| Body text | 400 | 0 | 1.62 | 13 → 16px |
| Nav / labels / CTA | 500 | 0.01em | 1.2 | 12 → 15px |

Implemented as `.type-*` utility classes in `src/app/globals.css`.

## Section Mapping & Composition

1. **Hero** — large name + role + tagline on the left, avatar + location on the right; horizontal pill CTAs; monochrome tool row (Figma, React, TypeScript, JavaScript, Git, Vite).
2. **Services** — numbered rows (`01/`, `02/`, `03/`) separated by 1px `--line` dividers, each with title, short description, and a circular arrow button.
3. **Personal Statement** — headline "Obsessed with how things feel, not just how they look." + supporting sentence, paired with the portrait avatar.
4. **Selected Works** — large project previews/cards with number, title, year, description, tags.
5. **Contact** — editorial two-column layout; underline-style fields area (backend not connected — honest notice) + direct email CTA.
6. **Footer / Social** — monochrome GitHub, Instagram, LinkedIn, Behance links + minimal footer.

Testimonials are gated behind `site.testimonialsEnabled` (default `false`) until real testimonials exist.

## Assets
- Avatar extracted from `01-hero.jpeg` portrait region → `public/assets/images/avatar.png`.
- Fonts copied from `assets/fonts/` → `public/assets/fonts/` (required because Next.js only serves static files from `public/`).

## Rules
- No invented clients, metrics, testimonials, or awards.
- No emoji as UI icons.
- No glassmorphism, gradients, or color accents.
- Respect `prefers-reduced-motion`.
