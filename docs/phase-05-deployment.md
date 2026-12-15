# Phase 05 — Safe production deployment

15 December 2026 · Branch `migration/nextjs` · Source commit for the build: `bd25f52` (Phase 04 source `a471e8f` plus docs)

**Status: prepared, NOT deployed.** The deployment is blocked at the authentication step: this machine has no GitHub push credentials (no `gh`, no SSH keys, no stored token, no keychain entry for github.com; `git push --dry-run` fails with "could not read Username"). Nothing was pushed. The live site is unchanged. No live verification has been run, so no live results are claimed.

## Pre-deployment checks (done)

| Item | Result |
| --- | --- |
| Branch and tree | `migration/nextjs`, clean working tree |
| Remotes | `origin` = `yashbdev/yashbdev.github.io` (`main` = `52e162f`, equal to local `main`); `legacy` = `yashbdev/yash-bhardwaj-portfolio` (not used) |
| Read access | OK (`git ls-remote`) |
| **Push access** | **Not available** (see above) |
| Pages publishing | The live site is branch-based (the `pages-build-deployment` workflow is the only workflow; `main` has no workflow files). Live `index.html`, `sw.js`, manifest, sitemap, robots, CSS, JS, an APEX page and the résumé PDF are byte-identical to `main`, so Pages publishes `main` at its root. The Pages settings page itself could not be read without authentication. |
| Recovery point | `../recovery-phase-05/`: `production-html-main-52e162f.bundle` (verified), `production-html-main-52e162f.tar.gz`, `SHA256SUMS`. Local tag `recovery/production-html-52e162f` points at `52e162f`. Bundle SHA-256 `48822179…c0694`, archive `0d21e25e…bfe`. |
| Final export | `npm ci` (0 vulnerabilities), `npm run build`, `npm run typecheck` pass. 176 files; `.nojekyll` and `404.html` present. Artifact checksum (sorted per-file SHA-256 list): `ff328249f24fd188fad94c77b163933f8c905040105ad1df578cd524a4a9f380`. |
| Deploy commit | `4f3e4caa45f80335f921138be6adca012551604c`, local ref `deploy/pages-nextjs`. Parent is `origin/main` `52e162f`, so the push is a **fast-forward** with no force. Its tree is exactly the 176 files of `out/`. |
| Prepared rollback | `1daa4fc6d75bd0fc41c8d30bb5af87387555725e`, local ref `rollback/pages-html`. It sits on the deploy commit. Its tree is `52e162f` with `sw.js` replaced by the safe worker (`yb-portfolio-v46`, cleanup limited to this portfolio's caches). Rehearsed in Phase 04. |

## Commands to run once authenticated

```
git push origin migration/nextjs                 # preserves the source (new branch)
git push origin deploy/pages-nextjs:main         # deploy: fast-forward
# rollback, only if a critical issue occurs:
git push origin rollback/pages-html:main         # fast-forward, restores the HTML site
```

## Notes for the deployment

- The deploy tree contains only the static export. Files that exist on `main` today but are not part of the site (`api/`, `lib/`, `server.mjs`, `wrangler.jsonc`, `vercel.json`, `package.json`, `.env.example`, `.vercelignore`) are removed from the tip of `main`, and stay in history. The source lives on `migration/nextjs`. The production Cloudflare Worker is deployed separately and is not touched.
- Search Console: **pending** (no account access).

## Live verification, rollback status, remaining limitations

Pending the push. To be recorded here after deployment.
