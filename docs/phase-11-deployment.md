# Phase 11 — Critical fixes, deployed

28 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Source | `feature/3d-creative-archive` at `ec8869d` |
| Release on `main` | `c919324befd863761e9c9baf480ee6a703bb5d38` (fast-forward from `e886413`) |
| Service worker | `yb-portfolio-next-v59` |
| Recovery | tag `recovery/production-e886413`; bundle and archive in `../recovery-phase-11/` |
| Rollback | `git push origin rollback/pages-v60:main` (restores `e886413`, worker v60; a fast-forward from this release) |

Changes are listed in `critical-fixes-verification.md`. The résumé PDF, `interactions/robot.mjs` and
`robot-stage.*` are identical to the previous release.

## Verified live
245/245 files identical to the build; 20 pages at 1440, 820 and 390 px load with no page errors, overflow
or broken images; robot and chat bubble clear of text at six sizes; phone archive cards open with one tap;
contact form and chat with mocked services. One missed tap and one overlap appeared in the first live run
and did not recur in repeats (6 taps, 2 overlap runs). Upgrade v55 to v59, rollback to v60 and offline
use were rehearsed locally.

## Not verified
Safari, Firefox, physical devices, real email delivery. The Cloudflare Worker was not redeployed, so live
Gemini answers still use the older knowledge.
