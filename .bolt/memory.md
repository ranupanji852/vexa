# Project memory

## Product intent & audience

- Imported project: a game marketplace / top-up site (Vite + React + TypeScript) with pages for home, game top-up, account buying/selling, and blog.
- Audience: gamers (Indonesian-language UI implied by catalog-heavy game store content).
- Large JS bundle with catalog data is expected; bundle-size warnings are treated as routine, not errors.

## Brand personality & voice

- Not yet inferred; no explicit brand guidance provided.

## Visual design & UX direction

- Multi-page app connected via client-side routing (home, top-up, account marketplace, blog, etc.).
- No specific design system, colors, or typography identified yet.

## Decisions, constraints & rationale

- Stack: Vite 8 + React + TypeScript.
- Fixed an install-breaking issue: `esbuild` was pinned to an old version incompatible with Vite 8; version range in `package.json` was updated to a compatible one. Keep this constraint in mind for future dependency upgrades.
- Verified health via type-check (clean), production build (success, bundle-size warning only), and runtime error scan (clean).
- `node_modules` was absent on import; dependencies installed fresh — importing/rehydrating the project may require reinstalling again.

## Open questions & assumptions

- Assume app content and audience are Indonesian (pages labeled in Indonesian); confirm if localization is needed.
- Design system/branding (colors, typography, component library) not yet observed — may need exploration before visual changes.
- Backend/data source for catalog unknown (assumed static or mocked data bundled in the app).