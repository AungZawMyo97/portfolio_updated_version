# AGENTS.md

Guidance for AI coding agents working on my **personal portfolio website**.
Read this file first, then read `DESIGN.md` before changing anything visual.

This repo is a **refactor** of an existing site. Preserve what works, improve
structure and quality, and do not rewrite content or design from scratch
unless asked.

## Purpose

The site helps a visitor decide to contact or hire me. It must answer, within
a few seconds:

1. Who am I and what do I do?
2. What have I built?
3. How do I work, and how do I get in touch?

**Audiences:** recruiters and hiring managers (remote, hybrid, or onsite
roles), and freelance clients. Keep one clear call to action: contact me.

## About me (source of truth for content)

Only use facts listed here or provided by me in the task. If something is
missing, leave a marked `TODO` and tell me. Do not guess.

- **Role:** Full-Stack Software Engineer, 4+ years of experience
- **Main stack:** .NET (C#, ASP.NET Core), SQL Server, AWS
- **Frontend:** React.js, Next.js, TypeScript
- **Location:** Bangkok, Thailand. Open to onsite and worldwide remote roles
- **Experience (general wording only):**
  - Backend APIs for a mobile digital wallet at a bank
  - Recruitment websites with Umbraco CMS, integrations with third-party
    APIs (for example JobAdder, Bullhorn), and deployment and maintenance
    on AWS, IIS, and FTP
  - Custom CMS with a .NET backend and React.js frontend
- **Personal projects:**
  - ChetGPT: Gemini API, Next.js, Vercel
  - Esports Scrim Manager: Next.js, TypeScript, Drizzle ORM, Neon PostgreSQL
- **Education:** BE in Computer Engineering & IT, Yangon Technological
  University (2014-2020). Confirm before displaying.
- **Studio:** I also run JER4X Digital Studio (freelance websites, web apps,
  backend systems). Link to it only if I ask. It is a separate brand.

## Content rules

- **No invented facts.** No made-up clients, metrics, testimonials, or
  employers' internal details.
- **Do not name or link client sites** I built for an employer, and do not
  show screenshots of them, unless I confirm permission. Describe the work
  in general terms instead.
- **No confidential information** from any current or past employer.
- Do not claim skills I have not listed. I do **not** have professional
  Angular or Node.js experience, so do not present them as strengths.
- Write in a clear, natural, professional tone. Short sentences. No hype
  words such as "passionate", "rockstar", or "cutting-edge".
- Describe projects by **problem, what I built, tools used**. Avoid
  resume-style lists of duties.

## Stack

Check `package.json` and the lockfile before assuming anything. The target
stack is:

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS
- Deployment: Vercel (change if the repo says otherwise)

If the existing site uses something different, **ask before migrating**.
Do not add a dependency without a clear reason.

## Commands

Use the package manager already in the repo. Read `package.json` for exact
script names. Before finishing any task, these must pass:

```
typecheck   tsc --noEmit
lint        ESLint
build       production build
```

## Structure (target)

```
app/                  # routes (App Router)
components/
  sections/           # Hero, About, Projects, Experience, Skills, Contact
  ui/                 # Button, Card, Tag, Section
content/              # all text and project data (typed)
public/               # images, resume PDF
```

Keep all visible content in `content/`, typed, so it can be updated without
touching components.

## Page sections (in order)

1. **Hero:** name, one-line role, location and availability, contact button
2. **Projects:** 3-4 best projects (problem, what I built, stack, link)
3. **Experience:** short, general, outcome-focused
4. **Skills:** grouped (Backend, Frontend, Cloud and deployment), no
   percentage bars
5. **About:** a short human paragraph
6. **Contact:** email, LinkedIn, GitHub, resume download

## Refactor rules

- Make small, reviewable changes. One concern per change.
- Keep URLs stable. If a route must change, add a redirect.
- Do not delete existing content; move or mark it and tell me.
- Remove dead code and unused dependencies only when you are sure.
- Add types where there are `any`s. Do not add `any`.
- Prefer Server Components. Add `"use client"` only for interactivity.
- Components stay small and single-purpose.

## Quality bar

- **Accessibility:** semantic HTML, keyboard navigation, visible focus,
  WCAG AA contrast, `alt` text, respect `prefers-reduced-motion`.
- **Performance:** `next/image` and `next/font`, compressed images, minimal
  client JavaScript. Aim for Lighthouse 90+ on all categories.
- **SEO:** unique `title` and `description`, Open Graph image, `sitemap.xml`,
  `robots.txt`, and structured data (`Person`).
- **Mobile first:** check 360px width before desktop.

## Do not

- Do not add analytics, tracking, chat widgets, or third-party scripts
  unless asked.
- Do not commit secrets or `.env` files.
- Do not change the visual identity defined in `DESIGN.md`.
- Do not add a blog, CMS, or backend unless asked.

## Definition of done

1. `typecheck`, `lint`, and `build` pass.
2. Works at 360px and desktop widths.
3. Follows `DESIGN.md`.
4. No invented content; every `TODO` is listed in your summary.
5. You list what changed, what you assumed, and anything I should check.
