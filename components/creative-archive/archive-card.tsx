import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveCardFace } from "./archive-card-face";

/**
 * One category card: a thin slab (face, back, top and side edges) so it has real thickness.
 * `.ca-hit` is a still, invisible link over the card's resting place: it is the keyboard and
 * no-JavaScript way into the category page, and it stops hover flicker while the card lifts.
 */
export function ArchiveCard({ category, index }: { category: ArchiveCategory; index: number }) {
  const labelId = `ca-card-${category.id}`;
  return (
    <li className="ca-slot" data-category={category.id} style={{ "--i": index, "--accent": category.accent } as CSSProperties}>
      <article className="ca-card" aria-labelledby={labelId}>
        <ArchiveCardFace category={category} labelId={labelId} />
        <span className="ca-card-back" aria-hidden="true" />
        <span className="ca-card-top" aria-hidden="true" />
        <span className="ca-card-side ca-card-side-l" aria-hidden="true" />
        <span className="ca-card-side ca-card-side-r" aria-hidden="true" />
      </article>
      <a className="ca-hit" href={`archive/${category.id}/`} aria-label={`Open ${category.title}`} />
    </li>
  );
}
