# Kallam Vishnuvardhan Reddy — Portfolio Website

A Material Design 3 expressive personal portfolio built with **React**, **Vite**, **TypeScript**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Material 3 Expressive Shape System (`src/utils/materialShapes.ts`)**: 27 geometric and organic M3 shapes (`circle`, `square`, `slanted`, `arch`, `semicircle`, `oval`, `pill`, `triangle`, `diamond`, `pentagon`, `gem`, `sunny`, `cookie4/7/9/12`, `clover4/8`, `burst`, `softBurst`, `boom`, `flower`, `puffy`, `ghost`, `pixelCircle`, `pixelTriangle`, `heart`) normalized to a uniform 48-segment cubic Bezier representation for true 60fps SVG path interpolation.
- **Expressive Loading Animation (`src/components/LoadingAnimation.tsx`)**: Full-screen Material 3 Loading Indicator-inspired intro (~2.35s) with real SVG morphing, orbiting expressive shapes, active theme accent colors, "Vishnu" branding, progress bar, skip button, and `prefers-reduced-motion` fallback.
- **Dual Theme System (`src/styles/tokens.css`)**:
  - **Dark ("Midnight Indigo & Coral")**: `#13111C`, `#F3F4F6`, `#FF6B6B`, `#818CF8`
  - **Light ("Sage Green & Terracotta")**: `#F4F6F4`, `#1F2923`, `#2D5A43`, `#C86D51`
  - Persists in `localStorage`, respects OS `prefers-color-scheme`, initializes before first paint, and updates `<meta name="theme-color">`.
- **Accessible & Responsive**: Semantic HTML landmarks, keyboard focus management, focus-trapped certificate modal (`Esc` to close), WCAG AA contrast pairings, and mobile-first layout.

## Project Structure

```text
src/
  components/   Navbar, Hero, About, Skills, Experience, Internships, Projects,
                ProjectIllustration, Education, Certifications, Contact, Footer,
                LoadingAnimation, MorphingShape, ThemeToggle, ScrollProgress, SectionHeader
  data/         profile.ts, skills.ts, experience.ts, internships.ts,
                projects.ts, education.ts, certifications.ts
  hooks/        useTheme.ts, useActiveSection.ts, useReducedMotion.ts
  styles/       tokens.css, global.css
  utils/        materialShapes.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content & Assets

1. **Resume PDF**: Place your resume PDF at `public/resume/Kallam_Vishnuvardhan_Reddy_Resume.pdf` (or update `resumePath` in `src/data/profile.ts`).
2. **Profile Photo**: Add an image in `public/images/` and set `profileImage` in `src/data/profile.ts`.
3. **Certificate Images**: Add certificate images in `public/certificates/` and set `imagePath` on the matching entries in `src/data/certifications.ts`.
4. **Project Links**: Add verified `githubUrl` and `liveUrl` links in `src/data/projects.ts`.
5. **Skills / Experience / Education**: Edit the corresponding data files in `src/data/`.

## Deployment (Vercel)

This repository includes `vercel.json` configured for Vite (`npm run build` -> `dist`). Connect the GitHub repository to Vercel and deploy directly.
