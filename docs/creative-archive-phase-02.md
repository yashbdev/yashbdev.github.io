# Interactive 3D Creative Archive — Phase 02: physical box

15 December 2026 · Branch `feature/3d-creative-archive` (from `c603759`) · Local only. Not pushed, not deployed. `main`, the Worker and all API settings are untouched. Phase 03 has not started.

## What was built

A static, physical 3D archive box replaces the former "Highlights from recent projects" grid: a matte black case with a hinged lid and four standing category cards, built from real HTML elements, React and CSS 3D transforms. No dependencies were added and no client-side JavaScript was added (all components are server components; the section is plain HTML and CSS).

The design is an original interpretation of the supplied reference. Only the physical construction idea was taken: a long, low case seen three-quarter from above, a large lid hinged on the back edge, upright cards standing across the tray like crate dividers, the front wall hiding their lower part, metallic edges, a faint floor reflection. Name, lettering, icons, colours and project content are our own: black and cyan identity, "YASH BHARDWAJ / CREATIVE ARCHIVE" on the front wall, Orbitron/Lato/Poppins, four cards with the approved accents. The reference image is not used anywhere in the site.

Screenshots for review are in [docs/creative-archive-screenshots/](creative-archive-screenshots/): desktop 1440, tablet 820 and mobile 390 (open), desktop and mobile closed, and desktop keyboard focus.

## Files

| File | Role |
| --- | --- |
| `content/creative-archive.ts` | All editable content: heading, front-wall lettering, the four categories (number, title, subtitle, accent, icon, placeholder description) and their real project links, with the original `aria-label`s. Changing copy or links means editing this file only. |
| `components/creative-archive/creative-archive.tsx` | The section. Keeps `section.projects` and **`h2#projects-title`** (the chatbot's "Explore Yash's Work" target). |
| `components/creative-archive/archive-box.tsx` | Presentational box: outer faces, inner walls, floor, rim, lid (6 planes), floor reflection. `data-lid="open"\|"closed"` on the stage. |
| `components/creative-archive/archive-card.tsx` | One card as a thin slab: face, back, top and two side edges. |
| `components/creative-archive/archive-icons.tsx` | Four original minimal inline SVG icons (interface frame with cursor, pen nib, play frame, code brackets). |
| `components/creative-archive/creative-archive.css` | All geometry and styling, scoped with a `ca-` prefix. Imported by the component, so Next emits one hashed CSS chunk (10.6 KB) that the existing export step already adds to the service-worker precache. |
| `components/home-content.tsx` | Only the old section was replaced by `<CreativeArchive />`. |
| `interactions/home.mjs` | One guarded line: `if (projectDialog && typeof projectDialog.showModal === 'function')`. This fixes the null-dereference risk that would otherwise have disposed every home feature when the old dialog disappeared. |

Untouched: all other sections, `styles.css` (old `.project-grid` and dialog CSS are now unused and are left for the Phase 05 clean-up, as agreed), `sw.js` and the cache-version constant (the bump is deferred to release preparation), the sitemap, SEO data, the Worker and every API setting.

## Geometry (all sizes derive from one unit `--k`)

| Part | Desktop value | Notes |
| --- | --- | --- |
| Box | 72k × 38k × 19k (length × depth × height) | walls 1.2k thick; `--k = min(9px, container / 96)` |
| Surfaces | front, back, left, right, bottom; inner floor, back, left, right; four-strip rim | cyan hairline edges; front top edge brightest |
| Lid | 6 planes, thickness 1.6k, 0.6k overhang; hinge on the back top edge | `--lid-angle` 0° closed, 104° open |
| Cards | 30k × 18k × 0.7k, spacing 16k | stand across the box, angled 14° toward the viewer, lean −2°, 1.3k radius |
| Card slab | face with a metallic accent bevel (gradient border via mask), soft accent light wash, back, top edge, two side edges | independent element per card |
| Floor | blurred contact shadow, faint cyan ambient pool, mirrored front wall faded by a mask (reflection) | |
| Camera | tilt −27°, turn −38° (tablet −28°; mobile −30° / −52°), perspective 230k | |

Each card is lifted by `--rise` (8k) above the floor, so its top clears the rim and the front wall hides its lower part, as in the reference. Closed pose (`data-lid="closed"`): `--rise: 0` and the cards sit fully inside the box. Because the box, lid and every card own their transforms through CSS variables (`--lid-angle`, `--rise`/`--lift`, `--x`, `--phi`, `--tilt`, `--turn`), Phase 03 can animate each part independently without restructuring.

Mobile uses a shorter box (56k) turned further (−52°) with tighter card spacing, with smaller type minimums, so the four cards stay legible and the box stays a physical object. It is not replaced by flat cards.

## Accessibility and no-JavaScript behavior

- Four `<article>`s in DOM order 01→04 with `aria-labelledby`; each real project link is a plain `<a href>` with its original accessible name and the existing `project-case-study-link` class. All six case-study URLs are in the static HTML (verified).
- Links sit in the lower part of each card, behind the front wall. Interim reach: hover or keyboard focus raises the card 7k (300 ms); on touch devices cards stand 5k higher. This is a basic reachability aid, not the Phase 03 interaction design, and only applies while the lid is open.
- Visible focus ring in the card's accent. `prefers-reduced-motion` removes the transition.
- Decorative planes, lettering and reflection are `aria-hidden`.

## Verification (local static export, Chrome and WebKit)

- `npm run typecheck` and `npm run build` pass; the interaction-scope test passes; no dependency changes.
- No horizontal overflow at 320, 375, 390, 768, 820, 1024, 1100, 1280, 1440 and 1920 px, and the projected box stays inside the viewport at each width.
- Existing features still work with the section replaced: chatbot opens, FAQ tabs, résumé preview renders, robot animates, 0 page errors.
- Case-study link: keyboard Enter on a card link navigates to the page, stores `yb_portfolio_scroll`/`yb_return_from_case_study`, and Back restores the scroll position; the archive stays in its open state.
- 8 URLs × 2 widths × 2 browsers: 0 problems in Chrome; in WebKit one intermittent console error from the Google Maps embed (`gmp-place-details-compact … Could not load "log"/"search_impl"`), which is third-party, varies between runs and is unrelated to this change.
- Chatbot launcher: no collision with the box at desktop or tablet. At mobile width the launcher sits bottom right over empty space below the box.

## Findings during the build (for later phases)

- CSS 3D sign conventions are inverted from the usual maths: a negative `rotateX` looks down on the box and a negative `rotateY` brings the right end forward. Every plane uses one transform order (`position, orientation, translateZ(distance), translate(-50%,-50%)`) with `transform-origin: 0 0`. This is documented at the top of the stylesheet, and mixing orders shifts planes by half the box depth.
- The closed pose needs the cards sunk (`--rise: 0`) because they stand taller than the open pose shows; the interaction phase should animate `--rise` together with the lid.

## Not done (by scope)

Lid-opening animation, scroll entry, parallax, refined hover and click behaviors, category views, back handling, sessionStorage "play once", premium dummy previews, service-worker version bump, removal of old `.project-grid` CSS. Real card art and category-view content are Phase 03–04.

## Status

Phase 02 is ready for visual review. I am stopping here and will not begin Phase 03 without your approval.
