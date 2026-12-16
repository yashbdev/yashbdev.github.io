# Phase 07 — new Graphic Design, Video Editing and AI-Assisted Development pages, deployed

16 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Source | `feature/3d-creative-archive` at `bbf931c` |
| Release on `main` | `687224812831cd2a89595252e54334500db23fb5` (fast-forward from `8237214`) |
| Service worker | `yb-portfolio-next-v49` |
| Recovery | tag `recovery/production-8237214`; bundle and archive in `../recovery-phase-07/` |
| Rollback | `git push origin rollback/pages-v50:main` (restores the `8237214` site, worker v50) |

## Verified live
241/241 files identical to the build. Chrome at 1440, 820 and 390 px: archive to each of the four
category pages and back, all twelve project links and their return, images load, no overflow, console
errors or API calls while browsing. Chat Worker preflight 204. Upgrade from v47, offline reload of
visited pages and rollback were rehearsed locally before the push.

## Not verified
Safari (macOS and iOS), Firefox, physical devices. No live chat message or email was sent.

## Open
Category pages are still `noindex`. The development showcase image has visible code typos. The six
newer project pages still contain "To be added." text.
