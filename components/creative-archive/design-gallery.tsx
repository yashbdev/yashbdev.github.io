import type { CSSProperties } from "react";
import { designGallery } from "../../content/design-gallery";
import "./creative-archive.css";

/** Selected graphic design works. The pictures are for looking at: nothing here is clickable but the way back. */
export function DesignGallery({ style }: { style: CSSProperties }) {
  return (
    <main className="ca-page ca-surface" style={style}>
      <div className="ca-page-body">
        <a className="ca-back-btn" href="/archive/graphic/">← Back to Graphic Design</a>
        <header className="ca-gallery-head">
          <h1>{designGallery.title}</h1>
          <p>{designGallery.note}</p>
        </header>
        <ul className="ca-gallery">
          {designGallery.works.map((work, index) => (
            <li key={work.title}>
              <figure>
                <span className="ca-gallery-art">
                  <picture>
                    <source type="image/webp" media="(max-width: 700px) and (max-resolution: 2dppx)" srcSet={`/${work.src.replace(/\.(?:jpg|webp)$/, "-800.webp")}`} />
                    <img src={`/${work.src}`} alt={work.alt} width={work.width} height={work.height} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                  </picture>
                </span>
                <figcaption>{work.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
