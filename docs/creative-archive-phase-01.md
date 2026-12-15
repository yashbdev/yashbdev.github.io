# Interactive 3D Creative Archive — Phase 01: architecture planning

15 December 2026 · Branch `feature/3d-creative-archive` · Cut from `migration/nextjs` at `2e091f9` (clean tree, equal to the remote, deployed `main` = `4f3e4ca`). **Planning only. No UI code was written, nothing was pushed or deployed.**

## 1. Current state (what exists today)

**Stack.** Next.js 16 App Router, React 19, TypeScript, `output: "export"`, `trailingSlash`. The home page is a **server component** (`components/home-content.tsx`, 403 lines of JSX transcribed from the legacy `index.html`). Behavior is attached afterwards by imperative scripts: `PortfolioInteractions` (`"use client"`) calls `mountPortfolioInteractions('home')`, which mounts `pwa, home, resume, faq, assistant, robot` features inside one disposable scope (`interactions/scope.mjs`: abortable listeners, timers, frames, observers, animations).

**Styles.** Global legacy CSS (`styles.css`, 996 lines, `--u` unit scaling, `Orbitron/Lato/Poppins`, `--cyan: #00e5ff`) copied into `public/` by `scripts/static-files.mjs` and linked through `content/page-heads.json` (`precedence="portfolio"`). The glass border effect (`.glass`) is used widely; the new section must **not** use it.

**The section to replace** is `<section class="section projects">` (`home-content.tsx:59`, `index.html:267`): `h2#projects-title` ("Highlights from recent projects"), a `.project-grid.glass` of six `<figure>`s, each with a lazy image and an `<a class="project-trigger project-case-study-link">`, plus a `<dialog class="project-dialog">` that is effectively dead (it serves only `button.project-trigger`; every trigger is an `<a>` today).

| Existing tile | Image | Link | Archive category |
| --- | --- | --- | --- |
| Therapy | `highlight-therapy.webp` 49 KB | `projects/therapy/` | UI/UX |
| Apex Agency | `highlight-apex.png` 340 KB (a `.webp` 65 KB exists) | `projects/apex-agency/` | UI/UX |
| Fyle My Style | `highlight-fyle-my-style.webp` 84 KB | `projects/fyle-my-style/` | UI/UX |
| Logo & Brand Identity | `highlight-sketches.webp` 100 KB | `projects/logo-design/` | Graphic Design |
| Video Editing & Motion | `highlight-video-editing.webp` 174 KB | `projects/video-editing/` | Video Editing |
| Design & Development | `highlight-development-workspace.webp` 101 KB | `projects/design-development/` | AI-Assisted Development |

## 2. Couplings that the replacement must respect (found by inspection)

1. **`interactions/home.mjs:302` will crash if the dialog is removed.** `document.querySelector('.project-dialog')` is dereferenced unguarded (`projectDialog.showModal`), and `onDispose` calls `projectDialog?.close()`. A throw inside `mountHome` makes `mountPortfolioInteractions` dispose the **whole** scope, which would silently disable the chatbot, FAQ, robot, résumé and PWA code. This is the single highest risk. It requires one small, guarded edit to remove the dead dialog block. That edit is the only change to an "unrelated" interaction file.
2. **Scroll memory and return.** `.project-case-study-link` clicks save `window.scrollY` to `yb_portfolio_scroll`, set `yb_return_from_case_study`, play a 170 ms `is-navigating` fade, and `restoreGalleryScroll()` restores the position on return or `pageshow`. The archive's links to the six case studies should **keep the class `project-case-study-link`** so this existing, tested flow (and the stored key) is reused unchanged. Browser data must not be renamed.
3. **Chatbot targets `#projects-title`** (`assistant.mjs:39-40`, `portfolio-knowledge.json:172`, "Explore Yash's Work"). Keep an `h2#projects-title` heading in the new section, or the "scroll to projects" action breaks.
4. **SEO / sitemap.** The six case-study URLs, JSON-LD and sitemap stay as is. The home JSON-LD does not mention "Highlights". Category views must not become routes, so the sitemap is untouched.
5. **Floating chatbot:** `.ai-companion` is fixed, `right/bottom: max(18px, safe-area)`, `z-index: 50`. The launcher is a 2-D overlay at the bottom right.
6. **Service worker / PWA.** `sw.js` has a hand-maintained precache list and `scripts/static-files.mjs` has an allow-list of files copied to `public/`. Files that Next bundles itself (`_next/static/**/*.js|css`) are auto-added to the precache by `finalize`. New assets (WebP previews) must be added to the SW's asset precache. The cache version constant in `static-files.mjs` is `yb-portfolio-next-v45` and must be bumped (e.g. `next-v46`) for the release that ships the archive, and it never collides with the rollback worker's `yb-portfolio-v46` (different prefix).
7. **Static-export tests.** `tests/interaction-scope.test.mjs` plus my Playwright harness from Phases 04–05 are the regression net.

## 3. Reusable pieces

- **Tokens:** `--cyan #00e5ff`, `--page #111`, `--display/--body/--ui` fonts, `--u` scaling, the `max-width: 1100px` / `700px` breakpoints, `--motion-ease`.
- **Class vocabulary:** `.section`, `.section-title` (+ `.accent`), `.project-category/-name/-cta` caption typography.
- **Motion conventions:** `@media (prefers-reduced-motion: no-preference)` blocks, `(hover: hover) and (pointer: fine)` guards for hover effects, existing focus-visible outline rules.
- **Scope helper:** `createInteractionScope` for any imperative piece (rAF, pointer listeners).
- **Assets:** the six `highlight-*` images (convert `highlight-apex.png` to the existing 65 KB `.webp`), `assets/icon-*.svg` style for minimal icons.

## 4. Proposed architecture

**Decision: a React client island with CSS 3D. No new dependencies.**

```
components/creative-archive/
  creative-archive.tsx        "use client" island: state machine, refs, pointer parallax
  archive-box.tsx             box shell + lid + inner tray (presentational)
  archive-card.tsx            one card (button), accent via CSS custom property
  category-view.tsx           overlay panel (role="dialog", focus trap, Back)
  use-archive-motion.ts       hook: IntersectionObserver, reduced motion, parallax rAF
  creative-archive.module.css (or .css) all new styles, scoped; imports no existing glass
content/creative-archive.ts   editable placeholder content (typed), separate from logic
```

- `home-content.tsx` replaces only the `<section class="section projects">` body with `<CreativeArchive categories={archiveContent} />`; the heading `h2#projects-title` stays server-rendered. The island hydrates on its own, so the rest of the page stays server HTML.
- **Styling:** new CSS is imported by the component, so Next emits a hashed `_next/static` CSS chunk that `finalize` auto-precaches. Old `.project-grid` rules in `styles.css` are removed in a clean-up step once the replacement is verified (or left dead and flagged). Class-name scoping avoids touching other sections.
- **Content file** `content/creative-archive.ts` (typed `ArchiveCategory[]`): `id, number, title, subtitle, accent, icon, projects[{title, href?, image?, blurb}]`. Real projects link to the existing case studies; for categories without detail, placeholder text is marked `placeholder: true`. No invented clients, metrics or achievements. Replacing content later means editing this one file.
- **Routing:** the category view is **state, not a route**, so no placeholder pages, no sitemap change. Optionally `history.pushState({archive: id})` so the browser Back button closes the view (to be confirmed, see questions).

## 5. CSS 3D structure

```
.archive            perspective: ~1400px; perspective-origin tied to pointer vars
 └ .archive-stage   transform-style: preserve-3d; rotateX/rotateY from --px/--py (±6°), --lift
    ├ .box-base     matte black body: 5 faces (front/back/left/right/bottom) as translateZ'd planes
    ├ .tray         inner floor + 4 slots (preserve-3d)
    │   └ .card ×4  rotateX(-12°) fan angles, translateZ stagger; --accent per card
    └ .lid          hinged at the back edge: transform-origin: top center; rotateX(0 → -112°), 1.2 s
```

- Matte black with layered gradients and inset shadows (no blur or backdrop-filter, so no glassmorphism). Cyan edge light is a 1px border / `box-shadow` on the face edges. Contact shadow is a blurred ellipse below the stage.
- Animate **only `transform` and `opacity`**; glow changes use pre-rendered `box-shadow` opacity layers (a pseudo-element whose opacity animates), not animated blur radii.
- `will-change: transform` only on the stage, lid and the hovered card; remove after the opening finishes.

## 6. Animation and state management

State machine in one reducer (`useReducer`), explicit and testable:

`closed → opening (1.2 s) → open → (hover: card i) → selecting (800 ms) → category(id) → returning (≈600 ms) → open`

| Stage | Mechanism |
| --- | --- |
| Scroll entry | `IntersectionObserver` (threshold ~0.35) toggles `data-state="entering"`; box eases in closed |
| Lid open | CSS transition on `.lid` (1.2 s `cubic-bezier`), triggered once the box is in view; **plays once**, flagged in `sessionStorage` (`yb_archive_opened`) so returning from a case study shows the open state without replay |
| Parallax | One pointer listener on the section, writes `--px/--py` through `requestAnimationFrame`, no React re-render; disabled on touch and reduced motion; paused when off-screen |
| Hover | `:hover/:focus-visible` CSS (300 ms): hovered card `translateZ`+`translateY`, siblings `opacity .55 / brightness`; glow layer fades in |
| Click | `selecting`: the card animates out of the tray (Web Animations or CSS class), rotates and scales toward the viewport, 800 ms, then the overlay mounts; the card is a stand-in (FLIP from its rect) |
| Back | Reverse FLIP to the card's slot, restore focus to that card and the previous `scrollY`, `state = open` |
| Reduced motion | Lid starts open, no parallax, hover is a static ring and brightness, view opens with a 150 ms fade |

## 7. Category views (Phase 04 scope, planned now)

An overlay layer (`position: fixed`, own scroll lock, `role="dialog"`, `aria-modal`, `inert` on the page behind, Escape and Back button, focus trap and return). It lists the category's projects from the content file. UI/UX shows Therapy, APEX, FyleMyStyle as links to the existing case studies (class `project-case-study-link`, so scroll memory works). Other categories link to their single existing page and add temporary descriptive copy.

## 8. Risks and mitigations

| Area | Risk | Mitigation |
| --- | --- | --- |
| **Regression** | `home.mjs` dialog crash disables all features (see §2.1) | Guard/remove that block first, with a test that mounts home without the dialog; run the full Phase 04–05 harness |
| **Hydration** | Island hydrates inside a page whose markup is also touched imperatively | The archive owns its DOM; imperative scripts must not query inside it except the shared link class |
| **Performance** | 3D layers can force big GPU surfaces, especially on phones; 4 preview images | Few layers (≈20), transform/opacity only, `will-change` scoped, WebP previews ≤ 40 KB each, lazy-load, pause when off-screen, measure frame times in Chrome tracing |
| **Safari/WebKit** | `preserve-3d` + `overflow: hidden` flattens; `perspective` bugs; `backface-visibility` needs `-webkit-` | Avoid `overflow:hidden` on 3D parents, test WebKit early (Playwright WebKit already in the harness) |
| **Mobile** | Compact box must not overflow; chatbot launcher overlaps the box's bottom-right; touch has no hover | Size with `clamp()`/container units; keep ≥ 88 px bottom-right clearance; tap = select; first tap highlights is **not** used, one tap opens |
| **Accessibility** | 3D tricks hide semantics; focus order; contrast of accents on black | Real `<button>`s in DOM order 01 → 04, `aria-label` with category and project count, `aria-expanded`/dialog semantics, visible focus ring in each accent, contrast check (accents all pass against `#0b0d10`; to verify per final tone) |
| **Reduced motion** | Lid and parallax required by spec | Fully functional static alternative (see §6) |
| **SEO** | Cards turn visible links into JS state | Server-render category headings and the real `<a href>` project links inside the closed box (DOM present, visually in the tray / in a `sr-only` list) so crawlers and no-JS see all six links |
| **PWA** | New assets not offline | Add to SW precache; bump `next-v46`; offline test as in Phase 05 |
| **Static export** | Client-only features | No server APIs; island is client-only, page remains static |
| **Scroll restoration** | Overlay + case-study return flow | Reuse the existing key; overlay stores nothing, `scrollY` captured on open and restored on close |

## 9. Implementation roadmap

| Phase | Work | Exit gate |
| --- | --- | --- |
| **02 — Physical box** | Guard `home.mjs` dialog; add content file; `CreativeArchive` shell; box faces, tray, lid, lighting, static layout; swap the section; real `<a>` fallbacks | Renders, no overflow, existing features unchanged (harness), lid static pose reviewed visually |
| **03 — Cards and animation** | State machine; scroll entry, lid opening once, parallax, hover, select, return | 60 fps check on desktop, state transitions covered by unit tests, reduced-motion path |
| **04 — Category views** | Overlay, placeholders, links to the six case studies, focus handling, history Back, scroll restore | Keyboard and screen-reader pass; no new URLs; sitemap unchanged |
| **05 — Responsive, perf, tests** | Tablet and mobile sizing, chatbot clearance, WebKit/Chrome sweep, offline, SW bump, remove dead `.project-grid` CSS, final report | Phase 04/05-style verification matrix green |
| **06 — Deploy** | Only after your approval, using the proven fast-forward and prepared-rollback procedure | — |

## 10. Decisions I need from you before Phase 02

1. **Back button:** should the browser Back button close the category view (adds one `pushState` entry), or only the on-screen Back control and Escape?
2. **"Once per page visit":** play the lid animation once per browser session (my default, so returning from a case study doesn't replay) or once per full page load?
3. **Icons:** minimal inline SVG icons drawn per category (my default). OK?
4. **Preview images:** reuse the existing six `highlight-*` images as card/view previews (default), or placeholders only until you supply new art?
5. **Clean-up:** remove the old `.project-grid` CSS and the dead dialog at the end of Phase 05 (default) or earlier?

## Status

Phase 01 complete. The feature branch exists locally and holds only this document. I'm stopping here for your approval and will not begin Phase 02.
