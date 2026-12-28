# Critical fixes: before and after

28 December 2026. Measured locally, before release.

"Before" is the working tree at the start of this task, saved in `../recovery-critical-fixes/`.
"After" is a clean production build of the current working tree.

| Check | Before | After |
| --- | --- | --- |
| Main heading on Logo, Video Editing, Design & Development | "UNDEFINED" | Correct titles |
| Automated tests | 7 pass, but missed the bugs | 20 pass; 13 of them fail on the "before" copy |
| Production build / TypeScript / npm audit | Pass / 0 errors / 0 | Pass / 0 errors / 0 |
| Pages with problems, 20 pages at 3 widths | 3 pages with a broken heading | 0 of 60 loads |
| Phone archive cards: tappable strip at 390px | 12, 12, 12 and 36px | 50px each |
| Phone archive cards: name visible at rest | None | All four |
| Phone archive cards: one tap opens, Back returns | 3 of 4 | 4 of 4, at 390 and 360px |
| Robot over text, 390px phone | 5 of 26 scroll stops | 0 |
| Robot over text, 360px phone | 5 of 27 | 0 |
| Robot over text, 820px tablet | 5 of 22 | 0 |
| Robot over text, 1280px desktop | 1 of 26 | 0 |
| Chat bubble over text, 1280 / 1440 / 1920px | 10 / 7 / 4 stops | 0 / 0 / 0 |
| CHRONOVILLE phase counts in the build | On its page and in the chatbot | None |
| Smoothness while scrolling (headless Chrome) | 58 fps | 60 fps |
| Home page weight | 3.96 MB | 3.96 MB |
| Image files changed | | 0 |

## Offline chatbot answers

| Question | Before | After |
| --- | --- | --- |
| Tell me about Macro Tech Titan | "Exact per-project tools... haven't been confirmed yet" | Describes the project |
| How much experience in video editing? | Video project description | 5+ years, June 2021 to present, SachTech Solution Pvt. Ltd. |
| Can I contact Yash about a logo design project? | Logo project description | Email address |
| Does Yash do logo design? | Logo project description | Yes, with the skill and the case study |
| Is VIONIX released on the Play Store? | General description | Not publicly released, no download links |
| How many phases of CHRONOVILLE are complete? | "9 of 12" | Under Active Development, live demo Coming Soon |
| vionx app kya hai (typing mistake) | No answer | Describes VIONIX, in Hinglish |
| Where is Yash based? | No answer | Mohali, Punjab, India |

These answers are used when Gemini is unavailable. The live Gemini answers come from the Cloudflare Worker,
which has its own copy of the knowledge file and stays out of date until it is redeployed.

## Contact animation

An uncommitted edit to `interactions/robot.mjs` had changed the timing of the robot's flight into the
contact panel, which made it cross the contact heading. It was removed before release, so the file is
identical to the one already live. The overlap figures above were measured with the original timing.

## Still open

- The résumé PDF says "Sach Tech Private Limited" and has cut-off text. It needs a new export from Figma.
- Accessibility: five axe rule types still fail (label-content-name-mismatch, aria-allowed-role,
  aria-prohibited-attr, scrollable-region-focusable, html-has-lang on the 404 page).
- Not tested: Safari, Firefox, real phones, real email delivery, live Gemini answers with the new knowledge.
