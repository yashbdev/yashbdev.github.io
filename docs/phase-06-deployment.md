# Phase 06 — 3D Creative Archive and UI/UX case studies, deployed

16 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Source | `feature/3d-creative-archive` at `3d222dc` |
| Release on `main` | `82372141852b0c4c5ee13e8bf15ac8f1805fa7af` (fast-forward from `4f3e4ca`) |
| Service worker | `yb-portfolio-next-v47` |
| Recovery | tag `recovery/production-4f3e4ca`; bundle and archive in `../recovery-phase-06/` |
| Rollback | `git push origin rollback/pages-v48:main` (restores the `4f3e4ca` site, worker v48) |

## Verified live
238/238 files identical to the build. Chrome at 1440, 820 and 390 px: archive hover/tap, category
transition and back navigation, nine UI/UX pages and their images, no broken images, overflow or page
errors. Offline reload of archive and project pages. Chat Worker preflight 204. `sitemap.xml` and
`robots.txt` unchanged.

## Not verified
Safari (macOS and iOS): automated captures draw the archive box flat, but those capture methods also
mis-draw a simple 3D test page, so a manual check is needed. Firefox and physical devices untested.
No live chat message or email was sent.

## Still to do
Graphic Design, Video Editing and AI-Assisted Development pages; "To be added." and "Placeholder:"
copy; confirm the drafted role and learning bullets; new pages are `noindex` and not in the sitemap.
