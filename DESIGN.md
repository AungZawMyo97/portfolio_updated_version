# DESIGN.md

Design system for my **personal portfolio website**.

**Direction:** calm, clean, and professional. The site should feel like an
engineer who cares about detail: clear structure, plenty of space, and
nothing decorative that does not help.

> This is a refactor. If the current site already has colors or fonts I like,
> keep them and update the tokens below to match. The defaults here follow my
> JER4X Digital Studio look (dark, one red accent) so my brands feel related.

## Principles

1. **Clarity over decoration.** Every element must earn its place.
2. **Content first.** Projects and contact info are the stars.
3. **Quiet confidence.** Calm colors, restrained motion, plain language.
4. **Fast and accessible.** Light pages, readable text, usable by everyone.

## Color tokens

Use tokens in components, never raw hex values.

| Token | Dark (default) | Light |
|---|---|---|
| `bg` | `#0B0B0D` | `#FAFAFA` |
| `surface` | `#151417` | `#FFFFFF` |
| `border` | `#2C2A2D` | `#E4E4E7` |
| `text` | `#F4F4F6` | `#111113` |
| `text-muted` | `#A0A0A8` | `#5C5C66` |
| `accent` | `#E21D26` | `#C8141D` |

Rules:
- **Accent is small.** Links on hover, primary button, small markers, one
  highlight per section. Never for large areas or long text.
- Provide **dark by default** with a light option that follows
  `prefers-color-scheme` and a manual toggle.
- All text meets WCAG AA contrast in both themes.

## Typography

| Use | Font |
|---|---|
| Headings and UI | **Poppins** (Medium, Bold) |
| Body | **Inter** (Regular, Medium) |
| Code and tech tags | **JetBrains Mono** (Regular) |

Load with `next/font`. Scale (mobile / desktop):

- Hero name: 40px / 72px, Bold
- Section heading: 28px / 40px, Bold
- Card title: 20px / 22px, Medium
- Body: 16px / 18px, line height 1.7
- Small label or tag: 12-13px, Medium

Max line length for paragraphs: about 65 characters.

## Layout and spacing

- Mobile first. Design at 360px, then scale up.
- Content width max about 1080px, centered.
- Section spacing: 96px+ desktop, 64px mobile.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Corner radius: 12px for small elements, 20px for cards.
- One clear column of content on mobile. No horizontal scrolling.

## Components

- **Primary button:** `accent` background, white bold text, pill shape.
  Label: `Contact me`.
- **Secondary button / link:** transparent with 1px `border`, `text` color.
  Used for `View project`, `Download resume`.
- **Tag:** pill with 1px `border`, mono font, small (for example `.NET`,
  `Next.js`, `PostgreSQL`).
- **Project card:** `surface` background, 1px `border`, 20px radius.
  Contents in order: title, one-line problem, what I built, tag row, links.
  Subtle border highlight on hover.
- **Section heading:** small uppercase accent label above a large heading.
- **Skills:** grouped tag lists. No progress bars or percentage ratings.

## Hero

- Name large, role as a single line, location and availability under it
  (for example "Bangkok, Thailand. Open to remote and onsite roles").
- One primary button (`Contact me`) and one secondary (`View projects`).
- Optional small portrait or avatar. Keep it simple, no heavy illustration.

## Imagery

- Real project screenshots only, with permission. Use them inside a simple
  frame with a subtle border. Compress and export as WebP or AVIF.
- No stock photos, no floating tech logos, no gradient blobs.
- Do not show client screenshots from past employers without permission.

## Motion

- Subtle only: fade and small upward slide on scroll, 150-250ms hover states.
- No parallax, no looping animation, no autoplay media.
- Respect `prefers-reduced-motion` and disable non-essential motion.

## Content tone

- Plain, specific, and confident. Say what I built and what it does.
- Prefer "I built a system that does X" over "Responsible for X".
- No buzzwords, no exaggeration, no invented numbers.

## Checklist before shipping a change

- [ ] Uses tokens, not raw hex values
- [ ] Looks right at 360px, tablet, and desktop, in dark and light themes
- [ ] Contrast passes AA
- [ ] Keyboard navigation and focus states work
- [ ] Motion is subtle and respects reduced-motion
- [ ] No invented facts or client details
