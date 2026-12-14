# Dean Paolo Bautista | Developer Portfolio

A single-page portfolio with a neo-brutalist look: hard ink borders, offset shadows and a cream, peach and lavender palette. It's built with React and Tailwind CSS v4, and every piece of content lives in one data file.

**Live site:** https://dean-dev-portfolio-cozy.vercel.app/

![Portfolio preview](https://github.com/user-attachments/assets/402c7d38-f738-4d16-acca-c3e195d6bdf2)

## Features

- **Interactive ID badge** in the hero: drag the lanyard and it swings on spring physics, tap or press Enter to flip it and see contact links
- **Page-load animation:** staggered hero entrance, with the strap and badge dropping together and swinging on landing
- **Six sections:** About, Experience, Capstone, Projects, Tech Stack and Contact
- **Project detail pages** at `/projects/:slug`, whose layout adapts to how many screenshots a project has
- **Screenshot lightbox:** any screenshot with an image can be expanded to full size
- **Back button** that returns to the exact scroll position you left on the home page
- **Live local time** (Manila) on the badge, updating every 15 seconds
- **Gmail compose link** that opens with the recipient and subject already filled in
- **Fixed side rail** with GitHub, LinkedIn, resume and email links
- **Scroll-reveal animations** on sections and cards
- **Accessible by default:** keyboard-operable badge and modals, visible focus states, labelled regions, and `prefers-reduced-motion` respected everywhere
- **Responsive** from phones to wide desktops

## Tech Stack

| Area | Tools |
|---|---|
| UI | React, React Router |
| Styling | Tailwind CSS v4 (theme tokens in CSS, no config file) |
| Build | Vite |
| Fonts | DM Serif Display, Inter, JetBrains Mono (Google Fonts) |
| Hosting | Vercel |

## Getting Started

**Requirements:** Node.js 20 or newer.

```bash
git clone https://github.com/DeanBautista/dev-portfolio.git
cd dev-portfolio/client
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

The code is organized by layer: pages compose sections, sections compose components, and all text content comes from the data layer.

```
client/
├── public/
│   ├── images/                  # screenshots and logos
│   ├── favicon.svg
│   └── Dean-Bautista-CV.pdf     # resume linked from the site
├── src/
│   ├── components/
│   │   ├── badge/               # LanyardBadge, BadgeFront, BadgeBack, BadgeTop, BadgeInfo, Barcode
│   │   ├── layout/              # Navbar, SideRail, DetailNav
│   │   ├── project-detail/      # DetailHero, ShotFrame, Highlights, ProjectBand, DetailFooter
│   │   ├── projects/            # FeaturedProject, ProjectCard
│   │   ├── sections/            # Hero, About, Experience, Capstone, Projects, TechStack, Contact
│   │   ├── stack/               # StackColumn
│   │   └── ui/                  # reusable pieces: Box, Button, Icon, Reveal, Screenshot, TagList, ...
│   ├── data/
│   │   └── portfolio.js         # all site content
│   ├── hooks/                   # useBadgePhysics, useLocalTime, useReveal, useScrollToHash
│   ├── pages/                   # Home, ProjectDetail
│   ├── styles/
│   │   ├── index.css            # Tailwind import, theme tokens, base styles
│   │   └── animations.css       # keyframes and animate-* utilities
│   ├── App.jsx                  # routes
│   └── main.jsx
├── index.html
└── vercel.json                  # rewrites so deep links work
```

## Editing Content

Nearly everything on the site is edited in `src/data/portfolio.js`. You shouldn't need to touch a component to change text, links or images.

| Export | Controls |
|---|---|
| `navLinks`, `services`, `badgeDetails` | Navbar, hero list, badge front |
| `about`, `education` | About section |
| `experience` | Internship card, stats and screenshot gallery |
| `capstone` | Capstone card |
| `featured`, `projects` | Featured project and project cards |
| `projectDetails` | Content for each detail page |
| `stack` | Tech stack columns and skill levels |
| `links`, `contact`, `contactLinks`, `socialLinks` | Every external link and the contact section |

**Bold highlights:** in any `impact` list, wrap text in `**double asterisks**` to get the highlighted phrase.

### Add a project

1. Add an entry to `projects` with a unique `slug`, and set `links.details` to `/projects/<slug>`.
2. Add a matching key to `projectDetails` with `lead`, `highlights` and `images`.
3. Put the screenshots in `public/images/` and reference them as `/images/<file>`.

The `slug`, the `details` link and the `projectDetails` key must all match exactly, with no `.html` ending. A mismatch redirects to the home page.

### Detail page layouts

The layout is chosen by the number of entries in a project's `images` (the first is always the hero):

| Images | Layout |
|---|---|
| 1 | Hero image, highlights in a row |
| 2 | Second image beside stacked highlights |
| 3 | Two images side by side, highlights in a row |
| 4+ | Highlights, then a sideways-scrolling screenshot strip |

A project without a `links` object (like the capstone) shows its private-repo note instead of the Live and Code buttons.

## Design System

Theme tokens are defined in `src/styles/index.css` under `@theme`, so they work as Tailwind utilities (`bg-card`, `text-muted`, `border-ink`).

| Token | Value | Use |
|---|---|---|
| `bg` | `#F7F4EE` | Page background |
| `card` | `#FFFDF8` | Cards and alternate sections |
| `ink` | `#2B2D42` | Text, borders, hard shadows |
| `muted` | `#4F5068` | Secondary text |
| `peach` | `#FFB5A7` | Accent, highlights |
| `lav` | `#CDB4DB` | Accent panels |
| `sky` | `#A2D2FF` | Accent, featured panel |
| `mint` | `#BDE0C4` | Accent, status |

**Fonts:** DM Serif Display for headings (single weight), Inter for body text and JetBrains Mono for labels and metadata.

**Animations** live in `src/styles/animations.css`. It is imported from `index.css`, so Tailwind generates the `animate-*` classes. Do not import it separately in `main.jsx`.

## Deployment

The site is deployed on Vercel.

1. Import the repository in Vercel.
2. Set the **Root Directory** to `client`.
3. Use the default Vite settings (build command `npm run build`, output `dist`).

`vercel.json` rewrites every path to `index.html`, which lets `/projects/job-tracker` work on refresh and when shared. Any other static host needs the same single-page-app fallback rule.

## Assets Checklist

Before publishing, make sure these exist in `public/`:

- `Dean-Bautista-CV.pdf`
- `favicon.svg`
- every image referenced in `portfolio.js` under `images/`

## Contact

**Dean Paolo Bautista**, Full Stack Developer

- GitHub: [@DeanBautista](https://github.com/DeanBautista)
- LinkedIn: [dean-paolo-bautista](https://www.linkedin.com/in/dean-paolo-bautista-6145083ba/)
- Email: deanpaolo.bautista@gmail.com

## License

© 2026 Dean Paolo Bautista. All rights reserved. The code is public for reference; please don't reuse the content, images or personal branding.