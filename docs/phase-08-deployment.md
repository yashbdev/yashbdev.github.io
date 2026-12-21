# Phase 08 — contact email update, deployed

21 December 2026. Live at https://yashbdev.github.io/.

| Item | Value |
| --- | --- |
| Release on `main` | `c8cf2dd7c07d0f55a07182c6fd731caa051f318c` (fast-forward from `6872248`) |
| Service worker | `yb-portfolio-next-v51` |
| Recovery | tag `recovery/production-6872248`; bundle and archive in `../recovery-phase-08/` |
| Rollback | `git push origin rollback/pages-v52:main` (restores the old address) |

Verified live: 241/241 files identical to the build; no old address in deployed text files; all
mailto links and `portfolio-knowledge.json` use the new one. The contact form request was
intercepted, so no email was sent.

## Still needs the owner
- EmailJS dashboard: change "To Email" on `template_kvwzz3r`, then send one test.
- Cloudflare Worker: redeploy (`npx wrangler deploy`), since it bundles the knowledge file.
- Résumé PDF: still shows the old address; re-export from Figma under the same filename.
