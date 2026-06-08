# AGENTS.md

## Project Overview

- This repository is a small **Next.js restaurant landing page**.
- It uses the **App Router** (`app/` directory), not the legacy `pages/` router.
- The app is currently a **single-page marketing site** with static content and no backend, API routes, or database.
- The UI is for a Korean restaurant brand and is built as one scrolling page with sections for hero, menu, story, and booking.

## Stack

- Framework: `next` declared as `^15.3.0`, currently locked to `15.5.19`
- UI runtime: `react` declared as `^19.0.0`, currently locked to `19.2.7`
- Language: TypeScript (`.tsx`)
- Styling: plain global CSS in `app/globals.css`
- Images: `next/image` with remote image allowlist configured in `next.config.js`
- Package manager: `npm` with `package-lock.json`
- Linting: ESLint flat config via `eslint.config.mjs`

## Directory Guide

- `app/layout.tsx`
  - Root layout and metadata.
- `app/page.tsx`
  - Homepage route entry that composes section components.
- `app/globals.css`
  - Shared layout, typography, section, and responsive styles.
- `components/home/`
  - Homepage section components and content data.
- `public/gyeongbokgung.svg`
  - Local hero background asset.
- `next.config.js`
  - Remote image host configuration for `next/image`.
- `tsconfig.json`
  - TypeScript compiler configuration.
- `eslint.config.mjs`
  - Repository lint configuration.

## Current Architecture

- There is only **one route**: the homepage.
- The homepage is split into focused components under `components/home/`.
- Static copy and menu data live in `components/home/content.ts`.
- There are no client components, no hooks, and no stateful interactions beyond static form controls.
- The booking form is presentational only and does not submit anywhere.

## Working Conventions For Agents

- Preserve the existing **App Router** structure unless a change clearly benefits maintainability.
- Prefer keeping this project **simple and static** unless the task explicitly requires interactivity or data fetching.
- Put homepage copy and section data in `components/home/content.ts` instead of inlining large data blocks inside route files.
- When adding new images used by `next/image`, update `next.config.js` if the remote host is new.
- Keep responsive behavior aligned with the existing breakpoint style in `app/globals.css`.
- Match the existing visual direction: warm editorial landing-page design, large typography, strong section blocks, image-heavy presentation.

## Important Notes

- Earlier revisions contained **garbled Chinese text / encoding corruption**. Treat copy edits carefully and verify file encoding stays UTF-8.
- The dev server log shows the project runs successfully on Next `15.5.19`.
- There is currently **no test suite** in the repository.

## Commands

- Install dependencies:
  - `npm install`
- Start dev server:
  - `npm run dev`
- Build for production:
  - `npm run build`
- Run lint checks:
  - `npm run lint`
- Start production server:
  - `npm run start`

## PowerShell Note

- On some Windows setups, `npm` may be blocked by PowerShell execution policy when invoking `npm.ps1`.
- If that happens, use `npm.cmd` instead, for example:
  - `npm.cmd run dev`
  - `npm.cmd run build`
  - `npm.cmd run lint`

## Validation Expectations

- After meaningful UI or config changes, run:
  - `npm.cmd run lint`
  - `npm.cmd run build`
- If changing visuals, also verify the homepage in a browser at `http://localhost:3000`.

## Good Next Refactors

- Add a real reservation flow if the form needs to submit somewhere.
- Move repeated design tokens into CSS custom properties if styling keeps growing.
- Add tests once behavior extends beyond a static landing page.
