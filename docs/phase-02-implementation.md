# Phase 02 Next.js migration and verification

15 December 2026

## Scope and environment

The migration lives in the `portfolio-landing-nextjs` worktree on `migration/nextjs`, based on legacy commit `52e162f6c88cdfe182e43e0308407fad6bc2de0b`. The original working tree remains on `main` with its pre-existing executable-bit changes and local configuration. The project source, API configuration, and secrets available to the existing deployments are preserved. No branch was pushed, no production service was changed, and no site was deployed.

| Tool | Version verified |
| --- | --- |
| Node.js | 26.15.0, installed on the workstation and recorded in `.node-version` |
| npm | 11.21.3 |
| Next.js | 16.5.1, stable |
| React and React DOM | 19.3.1, stable |
| TypeScript | 7.0.2, stable |

The npm registry’s `latest` versions for all four packages matched the installed versions. Next.js declares Node.js 20.9.0 or newer and accepts React and React DOM 19.3.1. The project uses Next.js’s default TypeScript CLI integration, which supports TypeScript 7’s CLI. The App Router contains the built-in React runtime documented by Next.js. The application declares stable React packages and uses no experimental Next.js configuration. [Next.js registry](https://registry.npmjs.org/next/latest), [React registry](https://registry.npmjs.org/react/latest), [React DOM registry](https://registry.npmjs.org/react-dom/latest), [TypeScript registry](https://registry.npmjs.org/typescript/latest), [Next.js App Router dependency notes](https://nextjs.org/docs/app/getting-started/installation#manual-installation).

## Implemented

| Area | Implementation |
| --- | --- |
| Homepage | A TypeScript App Router page and React markup preserve the original page structure, text, classes, IDs, inline SVGs, fonts, gradients, and stylesheet order. |
| Case studies | One statically generated route exports six case-study pages. The existing renderer now runs at build time from the original case-study data. The rendered HTML includes the full case-study content and dialogs. The existing interaction code binds to the exported DOM after hydration. The legacy server can still use the same renderer in the browser. The original gold document theme and entry class are emitted in the HTML where applicable. |
| Interactive features | The export loads the original home scripts in order after hydration. FAQ, robot and galaxy behavior, chatbot, contact form, Maps, résumé, and PWA code retain their existing interfaces. Native links retain full-page navigation and the existing session scroll-restoration behavior. |
| SEO and assets | All page metadata, canonical URLs, social tags, schema, verification file, sitemap, and robots policy are present in the export. Navigation and resource URLs retain their existing paths. The build stages allowlisted files and tracked assets, including the original PDF and both PDF.js modules. |
| Hosting and PWA | `output: "export"` and `trailingSlash: true` produce the site in `out/`. The generated candidate worker keeps the manifest and worker URL, adds Next.js chunks and route payloads to its precache, and limits cache cleanup to portfolio cache generations. Pages can serve the generated files without a Next.js server or a new hosting service. |
| Backend and private data | The existing Worker URL, Cloudflare configuration, chat code and knowledge, API adapter, EmailJS browser configuration, and Google Maps embed are preserved. The build needs no Gemini credentials. The static artifact excludes Worker/server code, local environment files, and other private configuration. |

### Exported pages

| URL path | Static file |
| --- | --- |
| `/` | `out/index.html` |
| `/projects/apex-agency/` | `out/projects/apex-agency/index.html` |
| `/projects/design-development/` | `out/projects/design-development/index.html` |
| `/projects/fyle-my-style/` | `out/projects/fyle-my-style/index.html` |
| `/projects/logo-design/` | `out/projects/logo-design/index.html` |
| `/projects/therapy/` | `out/projects/therapy/index.html` |
| `/projects/video-editing/` | `out/projects/video-editing/index.html` |

## Verification

- A clean installation from the checked-in lockfile, `npm run build`, and `npm run typecheck` passed with Node.js 26.15.0 and npm 11.21.3. The locked dependency tree resolved without peer-dependency conflicts.
- Local HTTP and headless Chrome checks covered all seven canonical paths, the six slash redirects, and an offline reload of each route after the service worker took control. All 77 core precache URLs resolve to files or route indexes in the export.
- Automated checks compared heading text, layout geometry, font family and size, color, and gradients at viewport widths of 1440, 900, and 390 pixels. All 21 page and viewport combinations matched after image loading settled. Visual comparisons use reduced motion and controlled external services to make the captures reproducible.
- Full-page captures were pixel-identical in 19 of 21 comparisons. The desktop homepage differed by a single color-channel level within part of the lower page. The mobile Logo & Brand Identity comparison differed in 588 pixels around the Zoom controls. Both comparisons passed the layout and style checks. The captured output therefore has two small pixel differences despite matching measured styles and geometry.
- The seven pages matched their legacy titles, metadata, canonical links, icons, manifest links, CSS order, and parsed JSON-LD. All 95 tracked assets, seven CSS files, six other public static files, and eight existing browser scripts and data files compared byte for byte. The résumé SHA-256 is `d4cc75cb4571c6ea128ed52be1370fc01f27227ee4cd3550310639261ef1f650`.
- Browser smoke checks passed for FAQ activation, robot movement in both scroll directions, galaxy star generation, PDF.js canvas preview, case-study lightbox and zoom, chatbot request and reply rendering with a local fixture, and contact success and session storage with a local EmailJS fixture.
- The artifact scan found no backend source paths, local environment files, Wrangler state, or Gemini secret identifier. The existing Cloudflare, Gemini, and EmailJS services were left untouched.

## Local commands

Run from the `migration/nextjs` worktree using Node.js 26.15.0.

```sh
npm ci
npm run build
npm run typecheck
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4173/` for the static candidate. `npm start` still starts the existing legacy Node server. Localhost chat uses the original `/api/chat` adapter path. A plain static server provides the browser fallback unless a local chat adapter or fixture is running.

## Approval boundary

The local browser used service fixtures and blocked production third-party requests. The Phase 01 Cloudflare preflight discrepancy remains a production-origin acceptance check. Live Gemini replies, actual EmailJS delivery, live Maps rendering, installation on physical devices, and a production service-worker upgrade and rollback remain unverified. Browser tests used headless Chrome. Cross-browser and device acceptance remain for the approved subsequent phases.

Phase 03 and all deployment work are paused pending approval.
