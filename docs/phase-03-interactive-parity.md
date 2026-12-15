# Phase 03 interactive parity and verification

15 December 2026

## Scope

This work continues from `d774250` on `migration/nextjs`. It keeps Next.js 16.5.1, React and React DOM 19.3.1, TypeScript 7.0.2, Node.js 26.15.0, and the static GitHub Pages artifact. The dependency and lock files stayed identical. All seven routes retain their prior URLs and statically rendered markup. The live site, main branch, Cloudflare Worker, Wrangler configuration, Gemini binding, local credentials, and alternative API adapters stayed as they were. No code was pushed or deployed, no production chat POST was sent, and no real contact email was sent.

## Implementation

- The App Router now mounts the seven interaction controllers through a client component after hydration. The controllers share one lifetime per route. Cleanup aborts event listeners and cancellable requests, cancels pending timed and frame callbacks and Web Animations, disconnects observers, closes dialogs, and removes generated DOM and viewport locks.
- Each controller preserves the existing behavior and uses the original markup and CSS selectors. The FAQ keeps delayed hover, keyboard navigation, and animated panel changes. The robot keeps forward and reverse scroll, pointer gaze, expressions, galaxy and shooting stars, and visibility and reduced-motion handling. Chat keeps the configured Worker URL, session cooldown, history, actions, and static knowledge fallback. EmailJS retains its original browser settings and payload. Google Maps retains the original iframe and offline fallback.
- PDF.js still loads from the same asset URLs. Preview and download share the PDF bytes, and the viewer releases PDF.js tasks and revokes download URLs. Case-study controls bind to the existing statically rendered content and preserve native navigation, scroll restoration, lightboxes, zoom, and the data-driven video and comparison controls.
- Existing classic script URLs load the shared controllers for legacy HTML visitors. The exported service worker uses portfolio cache generation v45, precaches Next.js chunks and compatibility modules, and leaves unrelated Cache Storage entries alone. The manifest, registration URL and scope, browser storage keys, and stored value formats were preserved.

## Verification

| Check | Result and test boundary |
| --- | --- |
| Build and lifecycle | `npm run build`, `npm run typecheck`, and `node --test tests/interaction-scope.test.mjs` passed. The production export loaded in headless Chrome without logged hydration or uncaught script errors in the page comparison. Repeated mount and dispose checked pending FAQ and PDF work, a single active marquee, robot, chatbot, and map, and removal of owned DOM and event listeners. |
| FAQ, robot and galaxy | Local browser checks covered hover and keyboard navigation, forward and reverse movement, cursor-driven eye motion, field-focus expression, star field, and a running shooting-star animation. |
| Chatbot | Local HTTP fixtures exercised a successful reply, a suggested follow-up, history, HTTP 429, the saved retry deadline, and the browser's knowledge fallback. The real public Worker was tested with read-only preflights as recorded below. A live Gemini reply was outside these tests. |
| Contact and Maps | A local SDK fixture received the contact payload and verified success and session storage. Only the live EmailJS SDK asset was fetched. The Maps iframe's offline and reconnection UI was tested locally with external rendering blocked. The unchanged Google Maps embed document returned HTTP 200 in a separate read-only request. |
| Résumé and projects | Chrome displayed actual PDF.js canvas output, and the downloaded PDF matched the source file byte for byte. Gallery navigation restored scroll position on return. The therapy lightbox and zoom controls worked. The existing video editing case study has no video entries or before/after pair to play with live content. |
| PWA and static files | All seven pages loaded from a local static server and reloaded offline. An existing local v44 registration updated to v45, kept an unrelated cache, passed Chrome’s installability check, and loaded a case study offline after the update. All 88 core precache targets resolved. All 95 tracked assets and seven original stylesheets matched the legacy bytes. Metadata, canonicals, stylesheet order, and JSON-LD matched Phase 02. The artifact audit found no backend source paths, local configuration, or Gemini secret identifier. |

### Screenshot investigation

All seven pages matched measured heading text, geometry, fonts, gradients, and colors at 1440, 900, and 390 pixels. Full-page capture results varied between runs. One run matched 20 of 21 pairs pixel for pixel, including both Phase 02 differences. The repeated full pass matched 18 of 21 pairs exactly. The residual differences in that pass were a maximum channel delta of 1 on the desktop homepage, 2 on the mobile homepage, and 3 on eight FyleMyStyle mobile pixels.

A targeted rerun matched both homepage widths exactly. The mobile Logo & Brand Identity discrepancy also reproduced when both loopback origins served the same legacy HTML, styles and scripts. That control differed in 595 pixels, including the original Zoom control region. The migrated version also produced an exact mobile Logo capture in the full comparison. With matching geometry, original CSS bytes, and the same discrepancy reproduced on the legacy control, the evidence supports Chrome raster variability. No production CSS or artwork change was needed. Exact pixel equality across every capture remains unverified.

### Cloudflare preflight

| Actual read-only request | Observed response |
| --- | --- |
| Python default client and production origin | HTTP 403, plain text `error code: 1010`, with no allow-origin header |
| Descriptive audit user agent and production origin | HTTP 204, `Access-Control-Allow-Origin: https://yashbdev.github.io`, `POST, OPTIONS`, `Content-Type`, and exposed `Retry-After` |
| Descriptive audit user agent and a different origin | HTTP 403, Worker JSON `ORIGIN_NOT_ALLOWED`, with no allow-origin header |

This reproduced the earlier 403 as the Cloudflare-managed Browser Integrity Check acting on the default Python client. The request that reached the Worker accepted the production origin, and the control showed that the Worker still rejects a different origin. No Worker change was needed. [Cloudflare error 1010](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/), [workers.dev Browser Integrity Check](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#browser-integrity-check-on-workersdev).

## Modified files

| Area | Files |
| --- | --- |
| App Router and resources | `app/(home)/page.tsx`, `app/projects/[slug]/page.tsx`, `components/portfolio-interactions.tsx`, removed `components/legacy-scripts.tsx`, `content/page-heads.json`, `content/page-heads.ts` |
| Runtime controllers | `interactions/assistant.mjs`, `case-study.mjs`, `faq.mjs`, `home.mjs`, `legacy-entry.mjs`, `mount.mjs`, `pwa.mjs`, `resume.mjs`, `robot.mjs`, `scope.mjs` |
| Existing script URLs | `assistant.js`, `faq-navigator.js`, `projects/case-study.js`, `pwa.js`, `resume-modal.js`, `robot-stage.js`, `script.js` |
| Export and test | `scripts/static-files.mjs`, `sw.js`, `tests/interaction-scope.test.mjs`, this report |

## Remaining verification

A real Gemini reply and EmailJS delivery, interactive live Maps rendering, physical-device installation, and supported-browser verification outside this Chrome run remain unverified. No production PWA cutover or rollback was exercised. Phase 04 and deployment await approval.
