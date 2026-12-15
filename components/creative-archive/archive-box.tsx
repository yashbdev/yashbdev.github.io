import type { ReactNode } from "react";

/**
 * The physical box: outer surfaces, inner walls, a rim, a hinged lid and a floor reflection.
 * Server markup is the open pose (no JavaScript needed). `ArchiveBehavior` drives the `--lid` and
 * `--cards` custom properties from scroll progress. Every part is its own element so box, lid and cards animate independently.
 */
export function ArchiveBox({
  label,
  children,
}: {
  label: readonly [string, string];
  children: ReactNode;
}) {
  const brand = (
    <span className="ca-brand">
      <span>{label[0]}</span>
      <span className="ca-brand-sep">/</span>
      <span>{label[1]}</span>
    </span>
  );
  return (
    <div className="ca-scene">
      <div className="ca-stage" data-open="true">
        <div className="ca-ambient" aria-hidden="true" />
        <div className="ca-shadow" aria-hidden="true" />
        <div className="ca-box">
          <div className="ca-reflect" aria-hidden="true">{brand}</div>
          {/* Outer surfaces */}
          <div className="ca-face ca-back" aria-hidden="true" />
          <div className="ca-face ca-left" aria-hidden="true" />
          <div className="ca-face ca-right" aria-hidden="true" />
          <div className="ca-face ca-bottom" aria-hidden="true" />
          {/* Inner surfaces, visible once the lid is open */}
          <div className="ca-face ca-in-floor" aria-hidden="true" />
          <div className="ca-face ca-in-back" aria-hidden="true" />
          <div className="ca-face ca-in-left" aria-hidden="true" />
          <div className="ca-face ca-in-right" aria-hidden="true" />
          {/* Cards stand in the tray between the end walls */}
          <ul className="ca-cards">{children}</ul>
          {/* Front wall is drawn after the cards so it hides their lower part */}
          <div className="ca-face ca-front" aria-hidden="true">{brand}</div>
          {/* Rim: the visible thickness of the four walls at the opening */}
          <div className="ca-rim" aria-hidden="true">
            <span className="ca-rim-n" />
            <span className="ca-rim-s" />
            <span className="ca-rim-w" />
            <span className="ca-rim-e" />
          </div>
          {/* Hinged lid, pivoting on the back top edge */}
          <div className="ca-lid" aria-hidden="true">
            <div className="ca-lid-face ca-lid-top" />
            <div className="ca-lid-face ca-lid-under" />
            <div className="ca-lid-face ca-lid-front" />
            <div className="ca-lid-face ca-lid-back" />
            <div className="ca-lid-face ca-lid-left" />
            <div className="ca-lid-face ca-lid-right" />
          </div>
        </div>
      </div>
    </div>
  );
}
