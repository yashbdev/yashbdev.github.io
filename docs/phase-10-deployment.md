# Phase 10 — VIONIX and CHRONOVILLE case studies, deployed

28 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Source | `feature/3d-creative-archive` at `7de3255` |
| Release on `main` | `e88641331cb2f9e25786c3e2a4955b08a32faaec` (fast-forward from `70f4260`) |
| Service worker | `yb-portfolio-next-v55` |
| Recovery | tag `recovery/production-70f4260`; bundle and archive in `../recovery-phase-10/` |
| Rollback | `git push origin rollback/pages-v56:main` (restores `70f4260`, worker v56) |

## Changes
Featured Projects section on the AI-Assisted Development page; case studies for VIONIX and CHRONOVILLE;
both set to `index, follow` and added to `sitemap.xml`; new precache entries. CHRONOVILLE's
`localhost:5173` link is compiled in only by `next dev` or `CHRONOVILLE_LOCAL=1`; production shows
"Live Demo — Coming Soon" until `url` is set in `content/dev-projects.ts`.

## Verified live
255/255 files identical to the build; no `localhost:5173` anywhere in the output; Chrome at 1440, 820 and
390 px: both cards, case studies, images, back navigation, no overflow, console errors or external
requests; other category pages, projects and the résumé PDF return 200; upgrade from v53 and offline
reload rehearsed locally.

## Not verified
Safari, Firefox, physical devices; per-feature completion of CHRONOVILLE and the real-device state of
VIONIX (the pages say so). Search engines have not yet crawled the new pages.
