import type { CSSProperties } from "react";
import type { ArchiveCategory } from "../../content/creative-archive";
import { ArchiveIconSvg } from "./archive-icons";
import { CategoryBack } from "./category-back";
import "./creative-archive.css";

const KIND_ICONS = {
  youtube: <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9l5 3-5 3z" /></>,
  shorts: <><rect x="6" y="2.5" width="12" height="19" rx="4" /><path d="M10 9l5 3-5 3z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.3 6.7h.01" /></>,
};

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
            {showcase.designCard ? (
              <section className="ca-reel" aria-labelledby="ca-design-title">
                <div className="ca-reel-card">
                  <div className="ca-reel-head">
                    <h2 id="ca-design-title">{showcase.designCard.title}</h2>
                    <span className="ca-reel-total">{showcase.designCard.note}</span>
                  </div>
                  <div className="ca-reel-art">
                    <picture>
                      <source type="image/webp" media="(max-width: 860px) and (max-resolution: 2dppx)" srcSet={`/${showcase.image.src.replace(/\.jpg$/, "-800.webp")}`} />
                      <img src={`/${showcase.image.src}`} alt={showcase.image.alt} width={showcase.image.width} height={showcase.image.height} fetchPriority="high" />
                    </picture>
                  </div>
                  <a className="ca-reel-cta project-case-study-link" href={`/${showcase.designCard.href}`}>{showcase.designCard.cta} <span aria-hidden="true">↗</span></a>
                </div>
              </section>
            ) : showcase.video ? (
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
            {showcase.videoCard && (
              <section className="ca-reel" aria-labelledby="ca-reel-title">
                {/* The button's link covers the whole card; the banner sits above it and opens the video itself. */}
                <div className="ca-reel-card">
                  <div className="ca-reel-head">
                    <h2 id="ca-reel-title">{showcase.videoCard.title}</h2>
                    <span className="ca-reel-total">{showcase.videoCard.note}</span>
                  </div>
                  <a className="ca-reel-banner" href={showcase.videoCard.banner.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch on YouTube (opens in a new tab): ${showcase.videoCard.banner.title}`}>
                    <img src={showcase.videoCard.banner.src} alt="" width={640} height={480} decoding="async" />
                    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" /><path d="M19.5 15.5l13 8.5-13 8.5z" /></svg>
                  </a>
                  <ul className="ca-reel-kinds">
                    {showcase.videoCard.kinds.map((kind) => (
                      <li className="ca-reel-kind" key={kind.icon}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">{KIND_ICONS[kind.icon]}</svg>
                        <span>{kind.label}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="ca-reel-cta project-case-study-link" href={`/${showcase.videoCard.href}`}>{showcase.videoCard.cta} <span aria-hidden="true">↗</span></a>
                </div>
              </section>
            )}
            {showcase.profiles && (
              <section className="ca-more" aria-labelledby="ca-more-title">
                <h2 id="ca-more-title">View More of My Work</h2>
                <ul>
                  {showcase.profiles.map((profile) => (
                    <li key={profile.url}>
                      <a href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={`${profile.name}, ${profile.type} (opens in a new tab)`}>
                        <span className="ca-more-name">{profile.name}</span>
                        <span className="ca-more-type">{profile.type}</span>
                        <span className="ca-more-go" aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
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
