# Phase 12 — Portfolio improvements, deployed

28 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Source | `feature/3d-creative-archive` at `0d44768` |
| Release on `main` | `7dd612c0aef52b4365c83fc8a8a28415a6294f00` (fast-forward from `c919324`) |
| Service worker | `yb-portfolio-next-v61` |
| Recovery | tag `recovery/production-c919324`; bundle and archive in `../recovery-phase-12/` |
| Rollback | `git push origin rollback/pages-v62:main` (restores `c919324`, worker v62; a fast-forward from this release) |

## Changed
Lighter images, accessibility fixes, page metadata and sitemap, case study additions, and a video player
that appears only when real clips are added (see `adding-videos.md`). MotoPacker is spelled one way.
EmailJS is pinned to 5.0.3. Offline chatbot answers about VIONIX and CHRONOVILLE always state their
status. The résumé PDF, `interactions/robot.mjs` and `robot-stage.*` are unchanged.

## Verified live
282/282 files identical to the build; 20 pages at 1440, 820 and 390 px load with no page errors, overflow
or broken images; robot and chat bubble clear of text at six sizes; phone archive cards open with one tap;
contact form and chat with mocked services. Upgrade v59 to v61, rollback to v62 and offline use were
rehearsed locally.

## Not verified
Firefox, the Safari app, physical devices, real email delivery.

## Chat Worker
`yash-portfolio-chat` was redeployed the same day as version `6aef4931-fb00-4cd5-aa33-e3c9dc01979a`, from
`0a6f4b8`. Only wording changed: the MotoPacker spelling and the updated backup answers. Key, model,
allowed origin, security checks and rate limits are the same as before.

Rollback: `npx wrangler rollback 923d51ed-32cf-4f8e-a5b5-0c4f81aee540`
