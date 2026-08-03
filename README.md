
<p align="center">
  <img src="./public/images/logo.png" alt="Maheen Zuhra Logo" width="120" />
</p>

<h1 align="center">Maheen Zuhra</h1>

<p align="center">
  Frontend Developer
</p>

<p align="center">
  <a href="https://maheen-zuhra-portfolio.vercel.app/">Portfolio</a> •
  <a href="https://www.linkedin.com/in/maheen-zuhra/">LinkedIn</a>
</p>

# Maheen Zuhra — Frontend Developer Portfolio

A modern portfolio built to showcase my frontend development work, projects, and approach to building responsive web experiences.

## Live Demo

🔗https://maheen-zuhra-portfolio.vercel.app/

## Overview

This portfolio highlights my work as a Frontend Developer with a focus on clean UI, responsive layouts, performance, and user experience.

The design follows a minimal black-and-white editorial style while keeping interactions smooth and accessible.

## Features

- Responsive design
- Modern UI animations with Framer Motion
- Smooth scrolling with Lenis
- Custom cursor
- Animated background effects
- Project showcase
- Resume download
- Contact section
- SEO metadata
- Fully optimized for production

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis
- Lucide React

## Projects

- Bookie
- Siddiqui Consultant
- Bite Reserve

## Getting Started

Clone the repository

```bash
git clone https://github.com/yourusername/portfolio.git
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

## Folder Structure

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
## Design system

See `design-system.md` at the project root for the full color, typography, spacing, motion, and component reference this project was built against.



## Author

**Maheen Zuhra**
