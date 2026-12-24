# Sneha Yadav Portfolio

A single-page portfolio built with React, TypeScript, Vite, SCSS, and Tailwind CSS. It includes home, work, about, B-roll, and playground views with a persistent background music control.

## Getting started

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
npm install
npm run dev
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check and create `dist/` production files |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Structure

```text
.
├── docs/                         Project documentation
├── public/
│   ├── assets/{fonts,images/portfolio}/ Static public assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── app/                      App shell and route definitions
│   ├── assets/audio/             Imported audio tracks
│   ├── components/
│   │   ├── animations/           Preloader and cursor effects
│   │   ├── controls/              Persistent music control
│   │   ├── layout/                Header, menu, and footer
│   │   └── ui/                    Reusable interface elements
│   ├── lib/                       Shared helpers
│   ├── pages/                     Route views, grouped by page
│   ├── sections/                  Home page sections, grouped by purpose
│   ├── styles/                    Global styles and design tokens
│   ├── types/                     TypeScript declarations
│   └── main.tsx                   Browser entry point
├── index.html                     Metadata and preloader bootstrap
├── package.json                   Scripts and dependencies
└── vite.config.ts                 Vite, React, and Tailwind configuration
```

See [docs/PROJECT_GUIDE.md](docs/PROJECT_GUIDE.md) for details about ownership and how the pieces fit together. Public assets use root-relative URLs such as `/assets/images/portfolio/1.jpeg`; imported audio is processed by Vite.
