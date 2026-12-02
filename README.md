# Landing Keepsake — Vite + Pug + SCSS

> Lab 9 · Web Technologies · Taras Osypchuk

Live: https://tarasosypchuk.github.io/landing-keepsake-vite/

## Tech Stack

- **Vite** + **Vituum** — build tool and multi-page support
- **Pug** — HTML templating with mixins and data files
- **SCSS** — styles with abstracts, components, layout layers
- **PostCSS** + **Autoprefixer** — vendor prefixes via Browserslist
- **Sharp** — image optimization to WebP / AVIF
- **Stylelint** + **Prettier** — code quality
- **Husky** + **lint-staged** — pre-commit hooks
- **Commitlint** — conventional commit messages
- **GitHub Actions** — CI/CD deploy to GitHub Pages

## Image Optimization (before / after)

Images converted from JPEG/PNG originals to WebP and AVIF using `npm run images`.

| File       | Original (JPEG ~900×700) | WebP 400px | AVIF 400px | Saving vs original |
| ---------- | ------------------------ | ---------- | ---------- | ------------------ |
| work-01    | ~180 kB                  | 19.0 kB    | 17.7 kB    | **−90%**           |
| work-04    | ~180 kB                  | 23.6 kB    | 21.5 kB    | **−88%**           |
| work-07    | ~180 kB                  | 20.0 kB    | 18.6 kB    | **−89%**           |
| journal-01 | ~120 kB                  | 6.5 kB     | 7.5 kB     | **−94%**           |
| journal-02 | ~120 kB                  | 8.6 kB     | 8.4 kB     | **−93%**           |

CSS bundle: **18.1 kB** → gzip **3.68 kB** (−80%)

## CSS Bundle (before / after minification)

| Metric      | Value   |
| ----------- | ------- |
| Raw CSS     | 18.1 kB |
| Gzipped     | 3.68 kB |
| Compression | −80%    |

## Technical Decisions

### 1. `$spacing` map + `space()` function

Instead of hardcoded pixel values scattered across components, all spacing is defined in one `$spacing` map (`xs` → `xxl`). The `space($key)` function throws `@error` for unknown keys, catching typos at build time rather than silently using `0`.

### 2. Adaptive CSS custom properties via `@each`

CSS custom properties (`--header-height`, `--section-padding`, `--container-padding`) are generated for each breakpoint using a single `@each` loop over a `$token-breakpoints` list. This keeps responsive tokens in one place and makes adding a new breakpoint a one-line change in the map.

### 3. WebP/AVIF with `<picture>` element

Every image is served in three formats: AVIF (best compression), WebP (wide support), and JPEG/PNG fallback. The `+picture()` Pug mixin handles the `<picture><source><img>` pattern automatically. First images use `fetchpriority="high"`, others use `loading="lazy"` for LCP optimization.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run images     # optimize images (images-src/ → src/assets/images/)
npm run lint       # stylelint + prettier check
npm run format     # auto-format all files
```

## Commits

Follows [Conventional Commits](https://www.conventionalcommits.org/) enforced by commitlint + husky.
