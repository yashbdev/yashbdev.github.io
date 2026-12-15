# Phase 05 — Safe production deployment

15 December 2026 · Branch `migration/nextjs` · Source commit for the build: `bd25f52` (Phase 04 source `a471e8f` plus docs)

**Status: DEPLOYED and verified live.** `https://yashbdev.github.io/` serves the Next.js static export. Deployed `main` commit `4f3e4caa45f80335f921138be6adca012551604c` (fast-forward from `52e162f`, no force-push). The Pages build finished with status `built` for that commit. No rollback was needed. The Worker, API credentials, and backend configuration were not changed. No further email was sent. Search Console checks are pending.

## Pre-deployment checks (done)

| Item | Result |
| --- | --- |
| Branch and tree | `migration/nextjs`, clean working tree |
| Remotes | `origin` = `yashbdev/yashbdev.github.io` (`main` = `52e162f`, equal to local `main`); `legacy` = `yashbdev/yash-bhardwaj-portfolio` (not used) |
| Read access | OK (`git ls-remote`) |
| Push access | Added afterwards: GitHub CLI authenticated as `yashbdev` (scopes `repo`, `workflow`); repository permissions admin/push; `main` is unprotected. |
| Pages configuration (re-read via API) | `build_type: legacy`, source branch `main` path `/`, HTTPS enforced, no custom domain, `custom_404: false` (the root `404.html` is served by default) |
| Pages publishing | The live site is branch-based (the `pages-build-deployment` workflow is the only workflow; `main` has no workflow files). Live `index.html`, `sw.js`, manifest, sitemap, robots, CSS, JS, an APEX page and the résumé PDF are byte-identical to `main`, so Pages publishes `main` at its root. The Pages settings page itself could not be read without authentication. |
| Recovery point | `../recovery-phase-05/`: `production-html-main-52e162f.bundle` (verified), `production-html-main-52e162f.tar.gz`, `SHA256SUMS`. Local tag `recovery/production-html-52e162f` points at `52e162f`. Bundle SHA-256 `48822179…c0694`, archive `0d21e25e…bfe`. |
| Final export | `npm ci` (0 vulnerabilities), `npm run build`, `npm run typecheck` pass. 176 files; `.nojekyll` and `404.html` present. Artifact checksum (sorted per-file SHA-256 list): `ff328249f24fd188fad94c77b163933f8c905040105ad1df578cd524a4a9f380`. |
| Deploy commit | `4f3e4caa45f80335f921138be6adca012551604c`, local ref `deploy/pages-nextjs`. Parent is `origin/main` `52e162f`, so the push is a **fast-forward** with no force. Its tree is exactly the 176 files of `out/`. |
| Prepared rollback | `1daa4fc6d75bd0fc41c8d30bb5af87387555725e`, local ref `rollback/pages-html`. It sits on the deploy commit. Its tree is `52e162f` with `sw.js` replaced by the safe worker (`yb-portfolio-v46`, cleanup limited to this portfolio's caches). Rehearsed in Phase 04. |

## Deployment actions

1. `git push origin migration/nextjs` — new remote branch, verified equal to local (`4c56fb7`).
2. Pushed the tag `recovery/production-html-52e162f` and branch `rollback/pages-html` (`1daa4fc`) so that the recovery and rollback points exist remotely.
3. Reconfirmed `origin/main` was still `52e162f` and equal to the deploy commit's parent, then `git push origin deploy/pages-nextjs:main` → `52e162f..4f3e4ca` (fast-forward).
4. Waited for `pages-build-deployment`: `built`, commit `4f3e4ca`.

## Notes for the deployment

- The deploy tree contains only the static export. Files that exist on `main` today but are not part of the site (`api/`, `lib/`, `server.mjs`, `wrangler.jsonc`, `vercel.json`, `package.json`, `.env.example`, `.vercelignore`) are removed from the tip of `main`, and stay in history. The source lives on `migration/nextjs`. The production Cloudflare Worker is deployed separately and is not touched.
- Search Console: **pending** (no account access).

## Live verification results (against `https://yashbdev.github.io/`)

| Area | Result |
| --- | --- |
| **File parity** | **176/176** files of the local export fetched live are byte-identical (SHA-256), HTTP 200, with correct MIME types (css, js, mjs, json, webmanifest, svg, png, jpg, webp, woff2, ttf, pdf, ico, xml, txt). `.nojekyll` is served, so `_next/` works. Covers CSS, JS, images, fonts and PDF assets. |
| Homepage and six case studies | All 7 URLs HTTP 200. Chrome and WebKit × 1440/820/390 px × 7 routes (42 page loads, fully scrolled): **0** page or console errors, horizontal overflow, broken images, or same-origin 4xx. Fonts loaded. |
| Redirects | `/projects/therapy` and `/projects/apex-agency` return **301** to the slash form. |
| Custom 404 | `/no-such-page/`, `/projects/nope/`, `/a/b/c/`: HTTP 404 serving the generated Next.js 404 page (same 6,992-byte document at every depth). |
| SEO | All 7 pages: title, description, canonical (self-referencing, correct), `og:image`, `twitter:card`, 2 JSON-LD blocks. `sitemap.xml` lists 7 URLs and all return 200. `robots.txt` allows `/`, disallows `/api/` and `/lib/`, and names the sitemap. Google verification file serves its original content. |
| Galaxy, stars | Nebula, far and near star layers and the shooting-star element are present, with 45 active animations driving them (Chrome and WebKit). |
| Robot and FAQ | Robot stage animating (58–59 animated nodes, still moving after pointer movement); shooting-star target exists. FAQ clicks on tabs 3, 1, 4 each select the matching tab and panel (Chrome and WebKit). Mobile touch was verified in Phase 04. |
| Chatbot | On load and idle there are **0** requests to the chat Worker, EmailJS API, or Gemini. The only third-party call is the EmailJS SDK script from the CDN. The Worker answers the CORS preflight with 204 for the production origin. Offline, the chat returns its unavailable message with no network call. **No live chat POST was made in Phase 05**; live Gemini replies from this origin were verified in Phase 04. |
| Contact form | Form, honeypot, fields and SDK present; the configured service/template/public key are unchanged. **No email was sent.** Offline submit shows "You're offline…" with 0 EmailJS requests. |
| Google Maps | Embed frame loads (51 images) in Chrome and WebKit. |
| Résumé | The preview modal renders a canvas page. The Download button produces `Yash-Bhardwaj-Resume-2026.pdf` with SHA-256 `d4cc75cb…` (expected). |
| PWA, fresh profile (Chrome) | Service worker active at `/sw.js`; caches `yb-portfolio-next-v45-core` and `-assets` created; all 7 routes load offline with 0 broken images (after scrolling). Manifest unchanged (`Yash Bhardwaj \| Design Portfolio`, standalone, scope `./`, 4 icons). An unrelated cache and an unrelated `localStorage` key survived. |
| PWA, returning visitor upgrade | **Not repeated live.** The old v43 state cannot be recreated against the live origin. It passed in the Phase 04 same-origin rehearsal (v43 to v45, stored data preserved). The deployed `sw.js` matches the one tested. |

## Rollback status

Not invoked. Nothing critical failed. The prepared rollback is `rollback/pages-html` (`1daa4fc`, on the remote). To roll back, run `git push origin rollback/pages-html:main`. That is a fast-forward and restores the legacy HTML with the safe v46 worker. The legacy v43 worker would otherwise delete unrelated caches, which is why the safe worker is used. The recovery bundle and archive are in `../recovery-phase-05/`.

## Remaining limitations

1. **Google Search Console**: pending (no account access). Verification file serves correctly; submit the sitemap and request indexing.
2. **Firefox** and **physical Android/iOS** devices: untested. Safari was approximated with Playwright WebKit.
3. Returning-visitor upgrade not exercised against the live origin (see above). Install prompt and open-tab HTML/chunk pairing during an upgrade were not exercised.
4. Live chat POST and live email were deliberately not repeated. Both were verified on this exact client code before deployment.
5. The deployed tip of `main` no longer contains `api/`, `lib/`, `server.mjs`, `wrangler.jsonc`, `vercel.json`, `package.json`, `.env.example`, `.vercelignore`. They remain in history and on `migration/nextjs`. The production Worker was not touched.
6. Pages caches responses at the CDN (`max-age=600`). Returning visitors may see the previous HTML for a few minutes; the service worker update then takes over.
