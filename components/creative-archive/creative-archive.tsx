import { archiveBrand, archiveCategories, archiveHeading } from "../../content/creative-archive";
import { ArchiveBox } from "./archive-box";
import { ArchiveCard } from "./archive-card";
import { ArchiveBehavior } from "./archive-behavior";
import "./creative-archive.css";

/** Replaces the former "Highlights from recent projects" section. */
export function CreativeArchive() {
  return (
    <section className="section projects ca-section" aria-labelledby={archiveHeading.id}>
      <h2 className="section-title" id={archiveHeading.id}>
        {archiveHeading.lead} <span className="accent">{archiveHeading.accent}</span>
      </h2>
      <div className="ca">
        <ArchiveBox label={archiveBrand}>
          {archiveCategories.map((category, index) => (
            <ArchiveCard key={category.id} category={category} index={index} />
          ))}
        </ArchiveBox>
        <ArchiveBehavior />
      </div>
    </section>
  );
}
