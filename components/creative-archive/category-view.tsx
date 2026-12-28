import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveIconSvg } from "./archive-icons";
import { CategoryBack } from "./category-back";
import "./creative-archive.css";

/**
 * A category's own page. Copy and links come from content/creative-archive.ts.
 */
export function CategoryView({ category }: { category: ArchiveCategory }) {
  const { showcase } = category;
  return (
    <main className="ca-page ca-surface" style={{ "--accent": category.accent } as CSSProperties}>
      <div className="ca-page-body">
        <CategoryBack />
        <header className="ca-panel-head">
          <span className="ca-panel-no">{category.number}</span>
          <ArchiveIconSvg icon={category.icon} />
          <h1 className="ca-panel-title">{category.title}</h1>
          <p className="ca-panel-sub">{category.subtitle}</p>
          <p className="ca-panel-intro">{category.description}</p>
          {!showcase && (
            <ul className="ca-panel-focus">
              {category.focus.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </header>
        {showcase ? (
          <>
            {showcase.video ? (
              <div className="ca-showcase">
                <video src={`/${showcase.video}`} poster={`/${showcase.image.src}`} width={showcase.image.width} height={showcase.image.height} aria-label={showcase.image.alt} controls playsInline preload="metadata" />
              </div>
            ) : (
              <a className="ca-showcase project-case-study-link" href={`/${showcase.image.href}`} aria-label={showcase.image.linkLabel}>
                {/* <picture> also keeps the home page from preloading this image with its link. */}
                <picture>
                  <source type="image/webp" media="(max-width: 860px) and (max-resolution: 2dppx)" srcSet={`/${showcase.image.src.replace(/\.jpg$/, "-800.webp")}`} />
                  <img src={`/${showcase.image.src}`} alt={showcase.image.alt} width={showcase.image.width} height={showcase.image.height} fetchPriority="high" />
                </picture>
              </a>
            )}
            {showcase.featured && (
              <section className="ca-featured" aria-labelledby="ca-featured-title">
                <h2 id="ca-featured-title">{showcase.featured.title}</h2>
                <ul className="ca-featured-grid">
                  {showcase.featured.projects.map((project) => (
                    <li key={project.href}>
                      <a className="ca-project project-case-study-link" href={`/${project.href}`}>
                        {project.logo && (
                          <span className="ca-project-art ca-project-logo" style={{ background: project.logo.backdrop }}>
                            <img src={`/${project.logo.src}`} alt="" loading="lazy" />
                          </span>
                        )}
                        <span className="ca-project-name">{project.cta}</span>
                        <span className="ca-project-go" aria-hidden="true">View ↗</span>
                        {project.summary && <span className="ca-project-summary">{project.summary}</span>}
                        {project.platform && <span className="ca-project-platform">{project.platform}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {showcase.sections.map((section) => (
              <section className="ca-about" key={section.title}>
                <h2>{section.title}</h2>
                {section.text && <p>{section.text}</p>}
                {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
          </>
        ) : (
          <ul className={category.projects.length > 3 ? "ca-panel-projects ca-panel-projects-many" : "ca-panel-projects"}>
            {category.projects.map((project, i) => (
              <li key={project.href}>
                <a className="ca-project project-case-study-link" href={`/${project.href}`}>
                  {project.logo ? (
                    <span className="ca-project-art ca-project-logo" style={{ background: project.logo.backdrop }}>
                      <img src={`/${project.logo.src}`} alt="" loading="lazy" />
                    </span>
                  ) : (
                    <span className="ca-project-art" data-variant={i % 3} aria-hidden="true"><i /><i /><i /></span>
                  )}
                  <span className="ca-project-name">{project.cta}</span>
                  <span className="ca-project-go" aria-hidden="true">View ↗</span>
                  {project.summary && <span className="ca-project-summary">{project.summary}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
