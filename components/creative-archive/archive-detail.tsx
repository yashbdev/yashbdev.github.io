import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveCardFace } from "./archive-card-face";
import { ArchiveIconSvg } from "./archive-icons";

/**
 * Full category view. A native <dialog> so it sits above the page with focus kept inside it.
 * Without JavaScript it is shown by the `:target` of the card's link.
 * Previews and copy are editable dummy content; the project links are the real case studies.
 */
export function ArchiveDetail({ category }: { category: ArchiveCategory }) {
  const titleId = `archive-${category.id}-title`;
  return (
    <dialog
      className="ca-detail"
      id={`archive-${category.id}`}
      data-category={category.id}
      aria-labelledby={titleId}
      style={{ "--accent": category.accent } as CSSProperties}
    >
      <div className="ca-panel">
        <a className="ca-back-btn" href="#projects-title">← Back to archive</a>
        <header className="ca-panel-head">
          <span className="ca-panel-no">{category.number}</span>
          <ArchiveIconSvg icon={category.icon} />
          <h3 className="ca-panel-title" id={titleId}>{category.title}</h3>
          <p className="ca-panel-sub">{category.subtitle}</p>
          <p className="ca-panel-intro">{category.description}</p>
          <ul className="ca-panel-focus">
            {category.focus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </header>
        <ul className="ca-panel-projects">
          {category.projects.map((project, i) => (
            <li key={project.href}>
              <a className="ca-project project-case-study-link" href={project.href} aria-label={project.ariaLabel}>
                <span className="ca-project-art" data-variant={i % 3} aria-hidden="true"><i /><i /><i /></span>
                <span className="ca-project-name">{project.cta}</span>
                <span className="ca-project-go" aria-hidden="true">View ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="ca-flyer" aria-hidden="true">
        <ArchiveCardFace category={category} />
      </div>
    </dialog>
  );
}
