# gregoverton.com

[![CI](https://github.com/The-Greg-O/greg-overton-site/actions/workflows/ci.yml/badge.svg)](https://github.com/The-Greg-O/greg-overton-site/actions/workflows/ci.yml)

Personal portfolio and project showcase for [gregoverton.com](https://gregoverton.com).

This repository is intentionally public: the site is both a portfolio and a small engineering work
sample. It emphasizes clean content modeling, strict TypeScript, accessible static rendering,
production metadata, and repeatable quality gates.

## Design and content

The dark portfolio pairs a faint carbon weave with solid offset shadows. Green marks current work.
Each project category has a distinct outline and a text label. The project filters are keyboard
accessible, and the footer ticker can be paused. It stays still when reduced motion is enabled.

Below the `md` breakpoint, the header fits in one row and the ticker follows the footer. Scrolling
down hides the header. Scrolling up, focusing a link or navigating to a section brings it back.
The header stays visible near the top and while a link has focus. Reduced motion disables the
slide transition.

- Edit roles and education in `src/data/roles.ts`. The first colon in each current highlight
  separates its module heading from the body.
- Edit projects and their category colors in `src/data/projects.ts`. The All view groups projects
  under category headings in `projectThemes` order. Below the `md` breakpoint, each heading
  toggles its project list. Selecting a category shows its cards directly. Returning to All
  collapses every group on phones. Larger screens always show the cards in each visible group.
- Edit the project photo strip and Contact portrait in `src/data/photos.ts`. Keep the original
  image dimensions and adjust the crop with `position`.
- Edit profile details, navigation, labels, and ticker phrases in `src/lib/constants.ts`.
- The page self-hosts Barlow Condensed ExtraBold, IBM Plex Sans, and JetBrains Mono with
  `next/font`. The Open Graph image and icons reuse the local Barlow file. Its
  [SIL Open Font License](src/lib/fonts/OFL.txt) accompanies the font.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) in strict mode
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) plus scoped global CSS utilities
- **Testing**: [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 10+

### Installation

```bash
git clone https://github.com/The-Greg-O/greg-overton-site.git
cd greg-overton-site
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command              | Description                                      |
| -------------------- | ------------------------------------------------ |
| `pnpm dev`           | Start the development server with Turbopack      |
| `pnpm build`         | Build the production app                         |
| `pnpm start`         | Start the production server                      |
| `pnpm lint`          | Run ESLint with zero warnings allowed            |
| `pnpm lint:fix`      | Run ESLint with auto-fix                         |
| `pnpm format`        | Format files with Prettier                       |
| `pnpm format:check`  | Check Prettier formatting                        |
| `pnpm typecheck`     | Run TypeScript without emitting output           |
| `pnpm test`          | Run Vitest unit tests                            |
| `pnpm test:ui`       | Run Vitest with the interactive UI               |
| `pnpm test:coverage` | Run Vitest with coverage reporting               |
| `pnpm test:e2e`      | Run Playwright tests against a production server |
| `pnpm test:e2e:ui`   | Run Playwright with the interactive UI           |

For the Chromium suite, install the browser once and run the production tests.

```bash
pnpm exec playwright install chromium
pnpm test:e2e --project=chromium
```

Playwright builds and starts the site on port 3000 when no server is running there.
Set `PORT` to use another port. With mise, prefix commands with
`mise x pnpm@10.17.1 node@24 --` to use the same tools for pnpm and Git hooks.

## Project Structure

| Directory         | Contents                                                  |
| ----------------- | --------------------------------------------------------- |
| `src/app/`        | Pages, theme, metadata routes, and generated images       |
| `src/components/` | Page sections and interactive controls                    |
| `src/data/`       | Roles, project themes, and photos                         |
| `src/lib/`        | Constants, fonts, image helpers, and pure reducers        |
| `tests/unit/`     | Vitest tests for reducers, components, and metadata       |
| `tests/e2e/`      | Playwright navigation, keyboard, layout, and route checks |

## Code Quality

This project enforces:

- Strict TypeScript with additional safety checks
- ESLint, including accessibility rules
- Prettier with Tailwind class sorting
- Vitest unit tests
- Playwright browser smoke tests
- GitHub Actions CI for typecheck, lint, formatting, tests, and production build
- Husky + lint-staged + commitlint for local commit hygiene

Published image assets are stripped of EXIF metadata before being committed.

## Repository Setup

### Branch Protection

After pushing to GitHub, configure branch protection:

```bash
./scripts/setup-github.sh
```

The script requires the GitHub CLI and applies protection for `main`, including pull requests,
code-owner review, linear history, blocked force pushes, and required `Code Quality` and `E2E Tests`
checks.

### Environment Variables

All environment variables are optional. Copy the template only if you need to override defaults:

```bash
cp .env.example .env.local
```

`NEXT_PUBLIC_SITE_URL` controls the canonical URL used in metadata and sitemap generation.

## License

MIT
