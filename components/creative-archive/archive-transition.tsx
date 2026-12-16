import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveCardFace } from "./archive-card-face";

/**
 * The moving pieces of the card animation: a flying copy of the card and the surface it opens
 * into. A native <dialog> so they sit above the whole page. Closed (and invisible) at rest.
 */
export function ArchiveTransition({ category }: { category: ArchiveCategory }) {
  return (
    <dialog className="ca-transition" aria-label={`Opening ${category.title}`} style={{ "--accent": category.accent } as CSSProperties}>
      <div className="ca-sheet ca-surface" tabIndex={-1} />
      <div className="ca-flyer" aria-hidden="true">
        <ArchiveCardFace category={category} />
      </div>
    </dialog>
  );
}
