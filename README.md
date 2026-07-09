# Maheen Zuhra — Portfolio

A premium, editorial personal-brand site built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                    Routes (App Router)
    page.tsx              Home
    work/page.tsx          Selected Work (full list)
    work/[slug]/page.tsx    Case study template
    layout.tsx             Root layout (fonts, metadata, providers)
    globals.css
    robots.ts / sitemap.ts
  components/
    sections/              One component per home-page section
    shared/                 Reusable primitives (Button, cards, motion wrappers)
    case-study/             Components used only by the case study template
    layout/                 Header, Footer, MobileNav
    providers/              LenisProvider
    seo/                    JSON-LD
    animations/             Convenience re-exports of the motion wrappers
  hooks/                    useLenis
  lib/
    data/                   Typed content (projects, principles, case studies, ...)
    constants/              Site metadata, nav links
    types/                  Shared cross-cutting types
    fonts.ts                next/font config
    motion/variants.ts      Shared easing/duration tokens
public/
  images/                   Placeholder folders for portrait, project, and case-study imagery
  og/                       Open Graph image placeholder
  resume.pdf                Placeholder — replace with a real resume
```

## Replacing placeholder content

Everything is data-driven, so real content can replace placeholders without touching component code:

- **Copy & data** — edit the files in `src/lib/data/*` and `src/lib/constants/site.ts`.
- **Images** — drop real files into the matching `public/images/*` folder using the same filenames referenced in `src/lib/data/*`, or update the paths in the data files.
- **Resume** — replace `public/resume.pdf`.

## Design system

See `design-system.md` at the project root for the full color, typography, spacing, motion, and component reference this project was built against.
