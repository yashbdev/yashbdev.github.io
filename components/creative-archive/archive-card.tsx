import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveIconSvg } from "./archive-icons";

/**
 * One category card: a thin slab (face, back, top and side edges) so it has real thickness.
 * The links are ordinary anchors, so every real project stays reachable without JavaScript.
 * They use the existing `project-case-study-link` class so scroll memory keeps working.
 */
export function ArchiveCard({ category, index }: { category: ArchiveCategory; index: number }) {
  const labelId = `ca-card-${category.id}`;
  return (
    <li className="ca-slot" style={{ "--i": index, "--accent": category.accent } as CSSProperties}>
      <article className="ca-card" aria-labelledby={labelId}>
        <div className="ca-card-face">
          <svg className="ca-card-art" viewBox="0 0 200 135" preserveAspectRatio="none" aria-hidden="true">
            <path className="ca-art-fill" d="M0 135 C60 128 120 84 200 24 L200 135 Z" />
            <path className="ca-art-line" d="M0 118 C70 112 128 70 200 6" />
            <path className="ca-art-line ca-art-line-2" d="M30 135 C92 118 150 82 200 46" />
          </svg>
          <header className="ca-card-head">
            <div className="ca-card-row">
              <span className="ca-card-no">{category.number}</span>
              <ArchiveIconSvg icon={category.icon} />
            </div>
            <h3 className="ca-card-title" id={labelId}>{category.title}</h3>
          </header>
          <div className="ca-card-more">
            <p className="ca-card-sub">{category.subtitle}</p>
            <ul className="ca-card-links">
              {category.projects.map((project) => (
                <li key={project.href}>
                  <a className="ca-card-link project-case-study-link" href={project.href} aria-label={project.ariaLabel}>
                    <span>{project.cta}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span className="ca-card-back" aria-hidden="true" />
        <span className="ca-card-top" aria-hidden="true" />
        <span className="ca-card-side ca-card-side-l" aria-hidden="true" />
        <span className="ca-card-side ca-card-side-r" aria-hidden="true" />
      </article>
    </li>
  );
}
