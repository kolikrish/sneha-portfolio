# Project Guide

## Application flow

`src/main.tsx` loads global styles and mounts `src/app/App.tsx`. The app shell owns route selection, navigation, menu state, preloader visibility, and shared UI. Route definitions live in `src/app/routes/routes.ts`; route views live in `src/pages/`.

The home view is assembled from focused components in `src/sections/`. Shared interface pieces are grouped by role in `src/components/`: `layout/` contains site navigation and footer, `controls/` contains the music control, `animations/` contains the preloader and cursor effects, and `ui/` contains reusable interface elements.

## Where changes belong

- Route page content: `src/pages/<page>/`.
- Home page sections: `src/sections/<section>/`, with component SCSS beside its TSX.
- Shared navigation and footer: `src/components/layout/`.
- Reusable controls, effects, and UI: their matching `src/components/` folders.
- Global tokens and styling: `src/styles/`.
- Helpers and declarations: `src/lib/` and `src/types/`.
- Imported build-processed files such as audio: `src/assets/`.
- Stable public URLs such as images and fonts: `public/assets/`.

The `@/` import alias points to `src/`, as configured in `vite.config.ts` and `tsconfig.app.json`.

## Navigation, preloader, and music

Navigation uses the History API and route helpers, so changing portfolio views does not reload the app. The startup script in `index.html` decides whether the home page should show its initial preloader. `src/components/animations/Preloader.tsx` plays its visual sequence and releases the startup cover. The music control is mounted in the app shell and remains present as routes change. A browser may require a user gesture before it allows audio playback.

## Configuration and commands

`vite.config.ts` configures Vite, React, Tailwind, and the source alias. TypeScript settings live in `tsconfig*.json`; lint rules live in `.oxlintrc.json`. Use `npm run dev`, `npm run build`, `npm run preview`, and `npm run lint` for the workflows listed in the README.

## Moving files safely

When moving a source file, update its imports to the `@/` alias or correct relative path. When moving a public asset, update every root-relative URL reference. Run `npm run build` after structural changes to catch broken imports and missing bundled files.
