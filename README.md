# Yashwanth A — Developer Portfolio

Editorial software developer portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, highlighting full-stack and backend projects (**TrueHire** and **FocusFlow**), verified technical skill provenance, live public GitHub contribution activity, and ATS resume integration.

## Homepage Information Architecture

The portfolio homepage follows a linear 8-section editorial flow with synchronized scroll-spy navigation (`Work`, `About`, `Skills`, `Activity`, `Contact`) and a dedicated `Resume` modal action:

1. **Hero (`src/components/HeroSection.tsx`)** — Software Developer positioning (Full-Stack & Backend Development | Computer Science Engineering Student), concise summary, Selected Work & Resume CTAs, and daylight workspace visual.
2. **Selected Work (`src/components/SelectedWorkSection.tsx`)** — Two vertically stacked project cards (`01 — TrueHire` primary featured, `02 — FocusFlow` secondary featured) linking to dedicated case-study routes (`/projects/truehire` and `/projects/focusflow`).
3. **About (`src/components/AboutSection.tsx`)** — Background, 8th-semester internship target roles, integrated VTU B.E. Computer Science and Engineering education details (no separate Education section), and verified certifications.
4. **Technical Skills (`src/components/TechStackSection.tsx`)** — Interactive provenance-based grouping across five categories: *Project Experience*, *Project-Specific Technologies* (Prisma for TrueHire; Drizzle ORM, SSE, and OAuth for FocusFlow), *Academic Foundation*, *Currently Learning* (Spring Boot, Java backend development, MongoDB), and *Tools*.
5. **Engineering Approach (`src/components/EngineeringApproachSection.tsx`)** — Core development habits across relational data modeling, deterministic logic, security/reliability defaults, and code clarity.
6. **GitHub Activity (`src/components/GitHubActivitySection.tsx`)** — Live public GitHub contribution calendar/heatmap for `@Yashcodes124`.
7. **Contact (`src/components/ContactSection.tsx`)** — Direct email copy, `mailto:` CTA, GitHub and LinkedIn links, and Resume modal trigger.
8. **Footer (`src/components/Footer.tsx`)** — Minimal identity summary and quick navigation links.

## Case-Study Routes

Detailed system architecture pipelines, persistence layer details, implemented capabilities, and engineering trade-offs live on dedicated case-study views (`src/components/ProjectCaseStudyPage.tsx`) handled by a lightweight history-API router (`src/utils/router.ts`):

- `/projects/truehire` — **TrueHire** (closed-loop resume intelligence, multi-ATS syncing, deterministic skill ontology matching, adaptive mock interviews, Prisma + PostgreSQL).
- `/projects/focusflow` — **FocusFlow** (calendar-aware capacity planning, hourly time-blocking, SSE-synced Pomodoro timer, Google Calendar OAuth, Drizzle ORM + PostgreSQL).

## Resume Integration

The `Resume` button (available in the header, hero, About section, Contact section, and footer) opens `src/components/ResumeModal.tsx`, which displays the verified ATS resume summary and checks for a downloadable PDF at:

```text
public/resume/Yashwanth_A_Resume.pdf
```

- When `public/resume/Yashwanth_A_Resume.pdf` is present and served as `application/pdf`, the modal automatically activates direct **Download PDF** (`download="Yashwanth_A_Resume.pdf"`) and **Open** links that work on desktop and mobile.
- If the PDF has not been added yet, the modal displays a clear notice with the exact path rather than serving a placeholder or broken download.

## GitHub Contribution Graph

`src/components/GitHubActivitySection.tsx` fetches live public contribution data directly from the token-free public endpoint:

```text
https://github-contributions-api.jogruber.de/v4/Yashcodes124?y=last
```

- **No secrets or tokens** are stored or exposed in frontend code.
- **No hardcoded sample data** or fabricated counts are used.
- `src/utils/githubActivity.ts` validates and transforms the 52-week response into accessible calendar rows styled with the portfolio's cobalt intensity scale.
- Includes a fixed-height loading skeleton, keyboard-focusable daily cells with exact date/count readout, and a graceful error fallback with a Retry action and direct link to `https://github.com/Yashcodes124`.

## Motion & Animation Approach

All animations use existing dependencies (zero extra animation packages) via GPU-composited `transform` and `opacity` keyframes in `src/index.css` plus a lightweight `IntersectionObserver` wrapper (`src/components/Reveal.tsx`):

- Staggered hero text and visual entrance (`animate-hero-enter`, `animate-hero-visual`).
- Subtle scroll-reveal transitions (`Reveal`) for sections, project cards, skill groups, and case-study blocks.
- Animated active navigation underline indicator and smooth mobile drawer transitions (`Header.tsx`).
- Smooth route transitions (`animate-route-enter`) and modal backdrop/panel transitions (`animate-modal-backdrop`, `animate-modal-panel`).
- Full `@media (prefers-reduced-motion: reduce)` compliance across CSS and JavaScript observers.

## Project Structure

- `src/data/profileData.ts` — Single source of truth for identity, education, certifications, provenance-grouped skills, engineering principles, and TrueHire/FocusFlow case studies.
- `src/components/` — Modular UI sections (`Header`, `HeroSection`, `SelectedWorkSection`, `AboutSection`, `TechStackSection`, `EngineeringApproachSection`, `GitHubActivitySection`, `ContactSection`, `Footer`, `ProjectCaseStudyPage`, `ResumeModal`, `Reveal`).
- `src/utils/` — Pure, unit-tested helpers (`router.ts`, `githubActivity.ts`, `profile.ts`, `profile.test.ts`).

## Local Setup & Scripts

```bash
# Install dependencies
npm install

# Run development server on http://localhost:3000
npm run dev

# Run TypeScript type-checking
npm run lint

# Run unit tests
npm test

# Create production build
npm run build
```
