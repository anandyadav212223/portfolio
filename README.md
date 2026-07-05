# Anand Yadav — Portfolio

Awwwards-style portfolio for a .NET Developer, built with:

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — dark neon (blue/purple) glassmorphism design system
- **Framer Motion** — scroll reveals, magnetic buttons, tilt cards, page-level micro-interactions
- **GSAP + ScrollTrigger** — synced with Lenis for scroll-driven effects
- **Lenis** — smooth scrolling
- **Three.js** (vanilla, imperative — see Notes below for why not React Three Fiber) — subtle rotating wireframe geometry in the hero
- **Lucide Icons**
- **shadcn/ui conventions** (`cn()` utility via `clsx` + `tailwind-merge`, `class-variance-authority` included for extending components)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/                 # App Router entry (layout, page, global styles)
  components/
    layout/            # Navbar, MobileMenu, Footer, Loader, CustomCursor, ScrollProgress
    sections/          # Hero, About, Experience, Skills, Software, Projects, Education, Contact
    ui/                 # GlassCard, MagneticButton, Counter, ParticleField, DevScene, ProjectCard, PortraitFrame
    shared/             # SectionHeading
  hooks/                # useLenis, useMousePosition
  lib/                  # data.ts (all content), utils.ts (cn helper)
public/
  resume/               # Downloadable resume PDF
  images/               # Portrait photo
```

## Content

All copy lives in `src/lib/data.ts` — update experience, projects, skills, or contact info there
and it propagates through every section automatically.

## Notes

- The photo (`public/images/anand.jpg`) uses a "wave" animation on the framed portrait:
  on desktop it plays while you hover over the photo; on touch devices (no hover capability)
  it loops continuously instead, so it's never static on mobile. See the `.portrait-wave` rules
  in `globals.css` and `src/components/ui/PortraitFrame.tsx`.
- **Uses plain Three.js, not React Three Fiber.** There's a confirmed Next.js 15 + React Three
  Fiber v8 incompatibility (see vercel/next.js issues #71836 / #66468 — `Cannot read properties
  of undefined (reading 'ReactCurrentOwner'/'ReactCurrentBatchConfig')`). The hero's rotating
  wireframe geometry (`src/components/ui/DevScene.tsx`) is driven imperatively inside a
  `useEffect` instead, avoiding the broken reconciler bridge entirely.
- Fonts (Space Grotesk / Inter / JetBrains Mono) are loaded via a CSS `@import` in `globals.css`
  rather than `next/font/google`, so the build doesn't need network access to Google Fonts at
  build time.
- The contact form currently simulates a submission client-side (loading → success state) with no
  backend. Wire it to an API route, or a service like Resend/Formspree, when you're ready to
  receive real messages.
- The "School Management System" project links out to `srisss.kesug.com`. The "Personal Portfolio
  Website" project entry refers to this site itself.
- The `resumeUrl` in `src/lib/data.ts` points to `/resume/ANAND_YADAV_RESUME.pdf`. Replace that
  file with an updated resume any time.
