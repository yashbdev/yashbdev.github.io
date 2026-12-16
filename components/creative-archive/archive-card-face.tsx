import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveIconSvg } from "./archive-icons";

/**
 * The printed face of a category card. Rendered twice: on the card in the box, and on the
 * "flyer" that travels to the middle of the screen when the card is opened.
 */
export function ArchiveCardFace({ category, labelId }: { category: ArchiveCategory; labelId?: string }) {
  return (
    <div className="ca-card-face">
      <svg className="ca-card-art" viewBox="0 0 200 135" preserveAspectRatio="none" aria-hidden="true">
        <path className="ca-art-fill" d="M0 135 C60 130 130 100 200 48 L200 135 Z" />
        <path className="ca-art-line" d="M0 126 C78 120 140 88 200 30" />
        <path className="ca-art-line ca-art-line-2" d="M36 135 C100 120 156 92 200 66" />
      </svg>
      <header className="ca-card-head">
        <div className="ca-card-row">
          <span className="ca-card-no">{category.number}</span>
          <ArchiveIconSvg icon={category.icon} />
        </div>
        <h3 className="ca-card-title" id={labelId}>{category.title}</h3>
        <p className="ca-card-desc">{category.blurb}</p>
      </header>
      {/* Decorative instrument-panel details in the lower half */}
      <svg className="ca-card-tech" viewBox="0 0 200 46" aria-hidden="true">
        <path d="M0 6h54l6 6h50" />
        <circle cx="114" cy="12" r="2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
          <rect key={n} x={n * 9} y="22" width="6" height="3" opacity={n < 5 ? 0.9 : 0.25} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((x) =>
          [0, 1].map((y) => <circle key={`${x}-${y}`} className="ca-tech-dot" cx={2 + x * 7} cy={35 + y * 7} r="1" />),
        )}
        <circle cx="174" cy="30" r="13" />
        <circle cx="174" cy="30" r="8" strokeDasharray="3 3" />
        <path d="M174 13v7M174 40v5M157 30h7M184 30h9" />
      </svg>
    </div>
  );
}
