# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Standards

This is a public portfolio repository. Code, commits, assets, and documentation are professional
work samples and should be treated that way:

- **Code quality**: Modern React, strict TypeScript, accessibility, performance
- **Git hygiene**: Atomic commits with clear conventional commit messages
- **Architecture**: Small, intentional modules that match the existing structure
- **Testing**: Behavior-focused coverage for utilities, metadata, and page-level smoke paths
- **Privacy**: Strip EXIF metadata from public image assets before committing

## Commands

Use Node 22+ and pnpm 10+. With mise, prefix pnpm and Git commands with
`mise x pnpm@10.17.1 node@24 --` so the same pnpm is available inside Husky.

| Task              | Commands                                                                         |
| ----------------- | -------------------------------------------------------------------------------- |
| Local development | `pnpm dev`                                                                       |
| Production        | `pnpm build`, then `pnpm start`                                                  |
| Static checks     | `pnpm typecheck`, `pnpm lint`, `pnpm format:check`                               |
| Automatic fixes   | `pnpm lint:fix`, `pnpm format`                                                   |
| Unit tests        | `pnpm test --run` or `pnpm test` for watch mode                                  |
| Chromium          | `pnpm exec playwright install chromium`, then `pnpm test:e2e --project=chromium` |
| All browsers      | `pnpm test:e2e` or `pnpm test:e2e:ui`                                            |

## Architecture

This is a Next.js 16 App Router portfolio site using React 19, TypeScript strict mode, Tailwind CSS,
and static content modules.

### Path Alias

`@/*` maps to `./src/*`. Use it for imports from `src`.

### Source Structure

- `src/app/` - App Router entrypoints, metadata routes, icons, and 404 page
- `src/components/` - Presentation components and page sections
- `src/data/` - Role and project content models
- `src/lib/` - Site constants, font setup, and shared utilities

### Testing Structure

- `tests/unit/` - Vitest unit tests (jsdom environment, uses `@testing-library/react`)
- `tests/e2e/` - Playwright smoke tests (runs against the production server on `localhost:3000`)
- `tests/setup.ts` - Vitest setup for jest-dom matchers and cleanup

### Styling

The site is dark only. Tailwind maps the CSS variables in `src/app/globals.css` to utility
classes. Use `frame` for bordered panels with a hard shadow and `lit` for a soft glow. Keep
past roles neutral and the current role green. Project colors belong in `themeColors` in
`src/data/projects.ts`. Reserve the three-color gradient for the name and ticker rules.

Use Barlow Condensed ExtraBold for headings, IBM Plex Sans for body copy and JetBrains Mono
for labels and dates. Keep the license with the local Barlow font. The generated images use
the same font file.

Use the responsive `inset`, `gutter` and `section` spacing tokens for card padding and gaps.
Keep body copy at least 15px and preserve mobile type sizes when adjusting the desktop layout.
Keep the mobile header height in sync with `--header-height`. Scroll padding and section tracking
use the full header height even when the header slides out of view. Keep the ticker in normal
flow below `md`.

Photo sources, dimensions, captions and crop positions live in `src/data/photos.ts`. Use square
corners and neutral frames for photos. Only the hero caricature is preloaded.

### Metadata

- `src/lib/constants.ts` is the source of truth for canonical URL, author metadata, and update date.
- `src/app/layout.tsx` owns page metadata.
- `src/app/sitemap.ts` publishes the sitemap advertised by `src/app/robots.ts`.
- `src/app/opengraph-image.tsx`, `icon.tsx`, and `apple-icon.tsx` generate static PNGs at build time.
- `src/app/llms.txt/route.ts` and the JSON-LD graph share the page’s content models.

## Code Conventions

- Use `type` imports: `import { type Foo } from 'bar'` (enforced by ESLint).
- Prefix intentionally unused variables with `_`: `_unusedVar`.
- Add `'use client'` only for components that need client-side behavior.
- Keep copy and dates in `src/data/` or `src/lib/constants.ts`. Preserve the label and colon in each current role highlight.
- Use native disclosures for past roles. Model other interaction with typed states, events, and pure reducers. Test transitions independently.
- Keep source and tests free of code comments. Use descriptive names and small functions.
- Avoid dead scaffold files; if a type or helper has no consumer, remove it.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint.

### File Length

- **Components**: ~150 lines max. Extract subcomponents or hooks when exceeding this.
- **Utilities/hooks**: ~100 lines max. Split into focused modules.
- **Test files**: No strict limit, but group related tests and consider splitting by feature.

These are guidelines, not rules. A 200-line component with clear structure is better than three tangled 60-line files.

## Pre-commit Hooks

Husky runs lint-staged on commit:

- TypeScript files: ESLint fix + Prettier
- JSON, Markdown, and YAML files: Prettier

Commit messages are validated with commitlint.
