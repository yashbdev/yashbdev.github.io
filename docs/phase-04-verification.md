# Phase 04 — Release verification

15 December 2026 · Branch `migration/nextjs` · Baseline `af939ab` (Phase 03 source `34d930d`) plus the follow-up fixes committed on top (see [Source changes](#source-changes))

**Verdict: ready for Phase 05 once you confirm the test email arrived in your inbox.** The one confirmed layout difference is fixed, the real Gemini and EmailJS paths work, and the rollback rehearsal passes with a safer worker. Firefox and physical devices remain untested (accepted). Nothing was pushed, deployed, or merged; `main` and the production Worker were not modified. Phase 05 has not started.

## Method and tooling

- Node 26.15.0, npm 11. Playwright 1.x in a scratchpad directory outside the repo. Nothing was added to the repo's dependencies.
- Browsers: Google Chrome (stable, headless) and Playwright WebKit 27.2. **Firefox failed to launch in this sandbox** (profile-folder error), so Firefox is untested.
- Candidate: `out/` served by a plain static host (Python `http.server` for MIME/URL checks; a small Node static server for browser tests, because Python's server reset connections under parallel load, producing false `ERR_CONNECTION_RESET` failures).
- Baseline: `git archive main` served as a separate origin.
- Evidence types: **[F]** fixture or stub, **[R]** read-only real request, **[S]** real service transaction. Real service transactions were run only as listed in section 4 (2 Gemini requests, 1 EmailJS email).

## Results

### 1. Reproducible candidate

| Check | Result | Type |
| --- | --- | --- |
| `npm ci` (0 vulnerabilities), `npm run build`, `npm run typecheck`, `node --test tests/interaction-scope.test.mjs` | **Pass** (9 static pages, 1/1 test) | — |
| Working tree after build | Clean (`out/` is ignored) | — |
| 7 routes, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `sw.js`, favicon, Google verification file, PDF.js modules | **Pass**, HTTP 200 with correct MIME types | [R] |
| `/projects/therapy` without slash | 301 to slash form. This is the host's behavior. Confirm GitHub Pages does the same. | [R] |
| Unknown path | HTTP 404 with the generated 404 page | [R] |
| Core precache | **Pass**: 88/88 entries resolve | [R] |
| Artifact scan | **Pass**: no `GEMINI_API_KEY`, `AIza…` key, private key, `wrangler`, env file or dotfile in `out/` other than the intentionally empty `.nojekyll`. The two `.env` matches are bundled `process.env` shims in React/Next chunks. | — |
| Résumé SHA-256 | **Pass**: `d4cc75cb…f650`, matches the expected value | — |
| Artifact checksum | SHA-256 of the sorted per-file SHA-256 list for `out/`: `b46bd5e75e29e2f59b7e6dd715e47948742f5a86f898a3b5594bd3c403cafb66`. Build ID changes the value on every rebuild, so record it again for the final release build. | — |
| `sitemap.xml`, `robots.txt` vs `main` | **Identical** | — |

### 2. URLs and SEO

All 7 pages: **Pass** for title, description, canonical (`https://yashbdev.github.io/...`), `og:title`, `og:image`, `twitter:card`, and two JSON-LD blocks. Sitemap has 7 URLs. `robots.txt` allows `/` and disallows `/api/` and `/lib/`. The verification file serves its original content. Hash link `/#contact` scrolled to the contact section (Chrome, WebKit). Homepage → case study → Back restored the scroll position (804 → 804, both browsers). Search Console and indexing were **not checked** (no authorized access).

### 3. Visual and behavioral parity

- **Layout sweep**: 7 pages × 3 viewports (1440, 820, 390) × Chrome and WebKit. **Pass**: 0 horizontal overflow, 0 broken images, 0 page errors or hydration errors. The only console errors were third-party failures excluded by the filter.
- **Candidate vs legacy**: after scrolling the full page, document heights were identical in all 8 homepage and case-study comparisons per browser (16 total). Pixel results: 6/8 WebKit and 4/8 Chrome pairs were byte-identical. A control comparing two copies of the legacy site also differed in 1/8 WebKit and 5/8 Chrome comparisons. This is the capture variance already documented in Phase 03. Computed fonts and colors and element geometry matched, apart from the point below.
- **Lazy-image layout difference: fixed.** Cause: the wireframe `<img loading="lazy">` on APEX, FyleMyStyle and THERAPY had no intrinsic size, so the page was 651 px shorter at 1440 px until the image loaded. Fix: `width="1024" height="576"` (the files' real size; CSS already sets `width:100%; height:auto`, so rendering is unchanged). Verification in Chrome, 3 pages × 3 viewports × 4 fresh loads each, **before any scroll**: document height was constant across all 4 loads (e.g. APEX 5826 / 4833 / 5659 px at 1440 / 820 / 390) and the reserved image box was 651 / 438 / 196 px. The images remained unloaded until scrolled (`complete=false`), so lazy loading is preserved.
- **Interactions** [F]: robot and star elements present; reduced-motion load has 0 errors. Hover, keyboard, robot motion and gaze were verified in Phase 03 and not repeated.
- **Mobile FAQ touch: pass.** Real `tap()` on Pixel 7 emulation (Chrome) and iPhone 14 emulation (WebKit), candidate and legacy: tapping tabs 2, 4, 1 and the Next button moved the selected tab and active panel each time (`faq-tab-N > faq-panel-N`), 0 page errors, identical to legacy. The earlier "inconclusive" result was a harness fault.

### 4. Integrations and stored data

| Item | Result | Type |
| --- | --- | --- |
| **Production site Worker, real Gemini** (request 1 of 2): POST to the existing endpoint with `Origin: https://yashbdev.github.io` | **Pass**: HTTP 200, `mode: "gemini"`, `model: "gemini-3.5-flash-lite"`, correct CORS header, relevant reply | [S] tests the existing Worker, not the candidate |
| **Next.js candidate chat UI against the production Worker** (request 2 of 2): candidate `out/` served locally under the intercepted origin `https://yashbdev.github.io`, so the browser sent the real allowed Origin | **Pass**: exactly 1 POST, HTTP 200, `mode: "gemini"`; the reply, suggestion chips and links rendered in the panel | [S] tests the candidate's client code. Nothing was deployed. |
| **Real EmailJS email** through the candidate contact form (same intercepted origin) | **Provider returned HTTP 200 `OK`** from `api.emailjs.com/api/v1.0/email/send`; success card shown; `yb_contact_last_sent_at`/`yb_contact_last_sig` stored. Sender was `release-test@example.invalid`, subject name "Release Verification Test". **Inbox delivery is not yet confirmed by you.** | [S] |
| Chat reply, history sent with the second message, HTTP 429 → `yb-chat-retry-until` stored, cooldown blocks further network calls | **Pass**, Chrome and WebKit | [F] stubbed `/api/chat` |
| Chat offline fallback (service worker active, network off) | **Pass**, identical output to legacy for 3 questions | [F] |
| Contact: empty validation, payload (`service_aim9atc`/`template_kvwzz3r`), success card, `yb_contact_last_sent_at`/`yb_contact_last_sig` stored, duplicate blocked, cooldown blocked, offline message | **Pass**, Chrome and WebKit | [F] EmailJS SDK stubbed; `api.emailjs.com` was aborted, with 0 attempts |
| Résumé modal canvas preview and download (SHA-256 match) | **Pass**, Chrome and WebKit | — |
| Google Maps embed | **Pass**: the live embed loaded in WebKit (map UI text present) and Chrome (frame loaded, 7 images). Live drag/zoom was not exercised. | [R] |
| `yb_portfolio_scroll` and an unrelated `localStorage` key survived the v43→v45 upgrade | **Pass** | — |

### 5. PWA

| Check | Result |
| --- | --- |
| Upgrade from legacy `yb-portfolio-v43` to candidate `yb-portfolio-next-v45` (same origin, persistent Chrome profile) | **Pass**: v45 caches created, v43 caches deleted, unrelated cache and storage kept |
| All 7 routes offline after the upgrade; fresh profile cold → warm → offline | **Pass** (images load, no failures) |
| Manifest | **Pass**: byte-identical to legacy (`Yash Bhardwaj \| Design Portfolio`, scope `./`, standalone, 4 icons) |
| Offline contact | **Pass**: shows the offline message |
| Rollback rehearsal with the **old** legacy worker | Pass with caveat: the legacy worker deleted an unrelated cache. This predates the migration. | 
| **Safer rollback worker** (`scripts/build-rollback-sw.mjs` → `docs/rollback/sw.js`): `main`'s worker with cache version `yb-portfolio-v46` and cleanup limited to `^yb-portfolio-(next-)?v\d+-(core\|assets)$` | **Pass**: persistent Chrome profile on one origin, candidate first, then switched to the legacy artifact plus this worker. `yb-portfolio-next-v45-*` caches were removed and `yb-portfolio-v46-*` created. The unrelated caches `unrelated-app-cache` and `other-site-v3` and the `unrelated_key` and `yb_portfolio_scroll` storage keys all **survived**. All 7 routes loaded offline. A homepage `<img>` with an empty `src` is a placeholder, not a broken asset. Only Chrome was rehearsed. |
| Open-tab HTML/chunk pairing, install prompt, physical devices | **Not tested** |

### 6. GitHub Pages static export

| Check | Result |
| --- | --- |
| `next.config.ts`: `output: "export"`, `trailingSlash: true`, `images.unoptimized`, no `basePath`/`assetPrefix` | Correct for the root-hosted user site `yashbdev.github.io` |
| Asset paths | **Pass**: every `href`/`src` in all 7 routes and `404.html` resolves inside `out/`. Pages use relative paths, `404.html` uses absolute `/_next/...` paths, so nested unknown URLs still style correctly. |
| Trailing slash | The static host test returned 301 to the slash form. Production GitHub Pages does the same today for `/projects/therapy` (301 → `/projects/therapy/`), and returns 404 for an unknown path. The candidate's `404.html` is generated and served for unknown paths on the static host, including a nested one (`/no/such/page/`: 404, 0 errors, Chrome and WebKit). **Not verifiable until deployed:** that Pages serves our `404.html`. |
| **Found and fixed: `.nojekyll`.** The export contains `_next/`, `_not-found/` and `__next.*` files. Jekyll-based Pages builds skip underscore-prefixed names, which would 404 every JavaScript chunk. `finalize` now writes an empty `out/.nojekyll`. It is harmless under Actions deployment. | Fixed |
| Pages source setting (Actions vs branch) | **Not checked**: the GitHub CLI is not installed here and no repo-admin access was used. Confirm this before Phase 05. |

### Final regression on the rebuilt artifact

8 URLs (7 routes + nested 404) × 1440 and 390 px × Chrome and WebKit, scrolled fully: **0 problems** (no page or console errors, no horizontal overflow, no broken images, expected 200/404 statuses). Core precache 88/88 entries resolve. `npm run build`, `npm run typecheck` and the interaction-scope test pass. Résumé SHA-256 still `d4cc75cb…`. Final artifact: 176 files, checksum `cc5e8a32d544071c5b1a1147f215efc6035df577c0c32360bb880f00098206c2` (build ID changes it on every rebuild; record it again for the release build).

## Source changes

1. `projects/case-study-render.mjs`: `width="1024" height="576"` on the wireframe image.
2. `scripts/static-files.mjs`: writes `out/.nojekyll`.
3. `scripts/build-rollback-sw.mjs` and `docs/rollback/sw.js`: the rollback worker. It is not shipped in `out/`. To use it, deploy the legacy artifact with this file as `sw.js`.

## Remaining gaps and limitations

1. **Inbox confirmation** of the EmailJS test message (subject/name "Release Verification Test"). The provider accepted it; delivery is yours to confirm.
2. **Firefox** (launch failure in this sandbox) and **physical Android/iOS** install and touch: untested, accepted for now. Safari was approximated by Playwright WebKit.
3. **Google Search Console / indexing**: after deployment.
4. **Pages source setting and Pages serving our `404.html`**: check at deployment. Record the deployed artifact identifier then (Phase 05 gate).
5. Live Google Maps drag/zoom, install prompt, and open-tab HTML/chunk pairing during an upgrade: not exercised.
6. The Gemini and EmailJS evidence comes from the existing production services reached through an intercepted origin. The deployed candidate itself has not yet made those calls.

## Deployment readiness

All acceptance gates are closed or explicitly accepted, apart from your inbox confirmation. No known migration regression remains. I will not start Phase 05, push, or deploy without your explicit approval.
