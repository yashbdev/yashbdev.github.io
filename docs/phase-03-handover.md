# Phase 03 handover for Claude Code

15 December 2026

**Phases 01–03 are complete. Wait for explicit user approval before starting Phase 04. Phase 05 deployment requires separate explicit approval after release acceptance.** Keep the production website, Cloudflare Worker, backend configuration, credentials, and main branch untouched during verification. Sending a real contact email requires explicit approval.

## Git and recovery

| Item | Reference |
| --- | --- |
| Migration worktree | `/Users/yashbhardwaj/Documents/YASH/AI-Development/portfolio-landing-nextjs` |
| Working branch | `migration/nextjs` |
| Latest Phase 03 implementation commit | `34d930d3cc3100ae15735869e929061b6dc28539` |
| Phase 02 static migration commit | `d774250cb68617d0f8d7d6c371d0e2ecb9211b5d` |
| Legacy baseline and main | `52e162f6c88cdfe182e43e0308407fad6bc2de0b` |
| Original worktree | Sibling `portfolio-landing/`. It contains the original local configuration and 136 preserved, pre-existing executable-bit changes. |
| Phase 01 source recovery | Owner-only, checksum-verified, restore-tested archive in the workspace sibling directory `.portfolio-landing-backup-phase01-2026-12-15.CpLkDn/`. It contains private local configuration and stays local. |
| Branch tip | The commit adding this handover follows the Phase 03 implementation commit and contains only documentation. Run `git log -1 --format='%H %s'` for its ID. |

The workspace moved from Desktop to Documents and the local worktree links were repaired. Confirm `git branch --show-current` returns `migration/nextjs` before editing. The Phase 01 archive covers source recovery. Recording the exact deployed Pages artifact and rehearsing browser rollback are release gates.

## Completed changes

- Seven pages now export through the Next.js App Router. The React homepage and the statically rendered case studies preserve the original design, fonts, gradients, CSS selectors, content, route and asset URLs, and SEO metadata.
- Phase 03 replaced the script injector with a client component that mounts shared interaction controllers after hydration. A route owns its event listeners, timers, animation frames, Web Animations, observers, cancellable requests, and generated DOM. Cleanup closes dialogs and releases viewport locks, PDF.js tasks, and Blob download URLs.
- The controllers preserve FAQ hover and keyboard navigation, forward and reverse robot motion, cursor gaze and expressions, stars and shooting stars, chat, contact, Maps, résumé, case-study controls, and PWA behavior. Classic script URLs still mount the shared controllers for legacy HTML. Native page navigation and gallery scroll restoration remain in place.
- The export generates `/sw.js` with the candidate `yb-portfolio-next-v45` cache generation and precaches build chunks and route data. The manifest, root worker scope, and browser-stored values are preserved. Cleanup targets portfolio cache generations.
- Phase 03 left dependencies, the lockfile, the seven original CSS files, tracked assets, résumé bytes, API adapters, and the Cloudflare Worker configuration intact. No repository push or deployment occurred.

### Phase 03 files

The implementation commit changed 27 files. This handover is the only subsequent file.

| Area | Paths |
| --- | --- |
| App Router | `app/(home)/page.tsx`, `app/projects/[slug]/page.tsx` |
| React lifecycle and resources | Added `components/portfolio-interactions.tsx`, removed `components/legacy-scripts.tsx`, updated `content/page-heads.json` and `content/page-heads.ts` |
| Controllers | `interactions/assistant.mjs`, `interactions/case-study.mjs`, `interactions/faq.mjs`, `interactions/home.mjs`, `interactions/legacy-entry.mjs`, `interactions/mount.mjs`, `interactions/pwa.mjs`, `interactions/resume.mjs`, `interactions/robot.mjs`, `interactions/scope.mjs` |
| Compatibility entry URLs | `assistant.js`, `faq-navigator.js`, `projects/case-study.js`, `pwa.js`, `resume-modal.js`, `robot-stage.js`, `script.js` |
| Export, test, and report | `scripts/static-files.mjs`, `sw.js`, `tests/interaction-scope.test.mjs`, `docs/phase-03-interactive-parity.md` |

See the [Phase 02 implementation](phase-02-implementation.md) and [Phase 03 verification report](phase-03-interactive-parity.md).

## Local verification and actual results

Verified with Node.js 26.15.0, npm 11.21.3, Next.js 16.5.1, React and React DOM 19.3.1, and TypeScript 7.0.2. Use `.node-version` and the checked-in lockfile. The app declares stable React packages and uses the runtime bundled by the stable App Router.

```sh
git status --short --branch
git log -3 --oneline
npm ci
NEXT_TELEMETRY_DISABLED=1 npm run build
npm run typecheck
node --test tests/interaction-scope.test.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

The static candidate runs at `http://127.0.0.1:4173/`. `npm start` serves the legacy Node entry point. Use the archive or legacy commit on a separate loopback port for baseline comparisons.

| Area | Actual result |
| --- | --- |
| Build and lifecycle | Build, typecheck, and scope unit test passed on the Phase 03 implementation in the migration worktree. Headless Chrome page comparisons logged no hydration or uncaught script errors. Repeated mount and dispose removed owned UI and listeners with FAQ and PDF work pending. |
| Visual | Measured heading text, geometry, fonts, colors, and gradients matched in all 21 comparisons at widths of 1440, 900, and 390 pixels. Full-page runs were 20/21 and 18/21 pixel-identical. Both original discrepancies disappeared in repeat captures. The mobile Logo & Brand Identity Zoom-control difference also reproduced between two copies of the same legacy site. Capture-level variability remains. |
| Interactions | Headless Chrome verified FAQ hover and keyboard, robot motion in both directions, cursor gaze, field-focus expression, stars and a shooting-star animation, gallery back navigation and restored scroll, and the therapy lightbox and zoom. Legacy entry URLs worked. The existing video-editing case study has no live video entries or populated before/after pair. |
| Résumé | The actual PDF.js canvas preview rendered and the browser download matched the source bytes. Expected SHA-256 is `d4cc75cb4571c6ea128ed52be1370fc01f27227ee4cd3550310639261ef1f650`. Keep the two PDF.js modules at `/assets/pdfjs/pdf.min.mjs` and `/assets/pdfjs/pdf.worker.min.mjs`. |
| PWA | All seven pages loaded online and offline. A local v44 registration upgraded to v45, kept an unrelated cache, passed Chrome's installability check, and opened a case study offline after update. |
| Export | All 88 Phase 03 core precache targets resolved. All 95 tracked assets and seven stylesheets matched legacy bytes. Metadata, canonical links, stylesheet order, and JSON-LD matched Phase 02. The artifact scan found no backend paths, private configuration, or Gemini secret identifier. |

The scope test is checked in. The browser comparison and integration-smoke harnesses were temporary local scripts. Reproduce the browser evidence when Phase 04 is approved.

### API and service evidence

| Integration | Existing contract, real checks, and remaining work |
| --- | --- |
| Cloudflare Worker and Gemini | The public chat endpoint is `https://yash-portfolio-chat.yash-bhardwaj-portfolio.workers.dev/api/chat`. Its allowed origin is `https://yashbdev.github.io`. Localhost targets `/api/chat`. A default Python preflight received Cloudflare edge HTTP 403/error 1010. A descriptive audit client received HTTP 204 for the production origin, with that allow-origin, `POST, OPTIONS`, `Content-Type`, and exposed `Retry-After`. A different-origin control received the Worker's JSON HTTP 403 `ORIGIN_NOT_ALLOWED`. These were real OPTIONS requests. No production chat POST or live Gemini generation was exercised. |
| Chat UI | A local HTTP fixture exercised a reply, suggested follow-up, history, HTTP 429, the stored retry deadline, and the browser knowledge fallback. The existing Worker, Durable Object, Gemini credential binding, and `portfolio-knowledge.json` are preserved. |
| EmailJS | The actual CDN SDK returned HTTP 200. An SDK fixture verified the contact payload, success UI, and stored contact state. No real email was sent. An actual delivery test still needs the user's permission. |
| Google Maps | The existing embed document returned HTTP 200. A local browser with external rendering blocked verified offline and reconnect UI. The live interactive map still needs browser verification. |
| Browser and device scope | Phase 03 ran in headless Chrome. Firefox, Safari, and physical-device PWA installation remain unverified. No production PWA cutover or rollback has been exercised. |

Preserve `sessionStorage` keys `yb_portfolio_scroll`, `yb_return_from_case_study`, `yb_contact_last_sent_at`, `yb_contact_last_sig`, `yb_ai_welcome_dismissed`, and `yb-chat-retry-until` with their existing value formats. Chat history stays in memory. The legacy PWA removes the obsolete `yb_pwa_install_dismissed` key at initialization. Preserve unrelated storage and caches. Keep private credentials in their existing secret stores and outside the static artifact.

## Phase 04 acceptance after approval

Record pass, fail, or blocked for each item with candidate commit, browser or device, test method, and evidence. Distinguish fixtures, read-only HTTP checks, and real service transactions. Resolve migration regressions before release. Record the specific gap for any real check that lacks authorization or access, and obtain the user's disposition before release.

1. **Reproducible candidate.** Install from the lockfile, build, typecheck, and run the scope test. Serve only `out/` on a plain static host. Verify correct MIME types, downloadable assets, the generated chunks and route payloads, and that every core precache entry resolves. Scan for backend source, credential values, environment files, private configuration, and repository metadata. Record the artifact checksum and exact commit.
2. **URLs and SEO.** Test direct load, refresh, slash handling, hash links, and back navigation for `/`, `/projects/apex-agency/`, `/projects/design-development/`, `/projects/fyle-my-style/`, `/projects/logo-design/`, `/projects/therapy/`, and `/projects/video-editing/`. Check the 404 result, canonical URLs, titles, social metadata, JSON-LD, sitemap, robots policy, Google verification file, and original content. Verify indexing and Search Console status if authorized access is available.
3. **Visual and behavioral parity.** Compare desktop, tablet, and mobile in Chromium, Firefox, and Safari. Use physical Android and iOS devices for touch and supported install behavior. Verify original typography, gradients, layout, responsive breakpoints, and all assets. Document capture variance using same-source controls. Test FAQ hover, touch, keyboard and focus, forward and reverse robot motion, gaze, expressions, galaxy, stars and reduced motion, case-study controls for the available content, returning gallery scroll, and résumé preview, fallback, and byte-identical download. The release candidate must have no unexplained visual, functional, or hydration regression.
4. **Real integrations and stored data.** Verify chat success, history, cooldown, errors, and offline fallback. Confirm a real Gemini reply from the existing production origin through an authorized test, with production backend configuration preserved. Verify contact validation, cooldown, duplicate protection, and success/error UI. Send a controlled email only after explicit approval. Verify live Maps interaction and reconnect, plus established browser storage values in returning sessions.
5. **PWA and rehearsal.** Verify installation where supported, manifest identity, cold and warm profiles, seven offline routes, and preservation of unrelated caches and existing browser data. Exercise an upgrade from the deployed legacy worker generation v43 alongside the local v44-to-v45 regression check. Check open tabs and HTML/chunk cache pairing. Rehearse legacy artifact restoration and rollback-worker takeover on fresh and upgraded profiles without changing production.

## Phase 05 acceptance and release gate

1. **Capture production before cutover.** Confirm the actual GitHub Pages publishing source, deployed identifier, public origin, and access permissions. Save an immutable, checksummed copy of the complete current production artifact, including the worker, manifest, static assets, and offline dependencies. Record the exact republishing procedure. Prepare a rollback worker with a distinct cache generation and verify recovery from candidate caches in the rehearsal.
2. **Require explicit deployment approval.** Proceed only after the Phase 04 gates pass and the user approves deployment of the identified commit and artifact. Publish only the verified `out/` build to the existing GitHub Pages origin. Keep `https://yashbdev.github.io/`, public paths, backend settings, credentials, and zero-additional-hosting-cost arrangement intact.
3. **Smoke-test the live cutover.** Check all seven routes and slash handling, public files, SEO and verification endpoints, résumé checksum and preview, chat, Maps, and contact behavior within the approved test scope. Verify fresh and returning PWA profiles, offline reloads, worker takeover, generated chunks, and preservation of browser data. Record the deployed identifier and actual results.
4. **Rollback on failed acceptance.** Republish the saved legacy artifact with the prepared rollback worker. Confirm that worker control, all seven URLs, and previous online/offline behavior recover. Record the regression and recovery outcome. Require renewed validation and explicit deployment approval for another attempt.
