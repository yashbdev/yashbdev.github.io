import { archiveBrand, archiveCategories, archiveHeading } from "../../content/creative-archive";
import { ArchiveBox } from "./archive-box";
import { ArchiveCard } from "./archive-card";
import { ArchiveTransition } from "./archive-transition";
import { ArchiveBehavior } from "./archive-behavior";
import "./creative-archive.css";

/** Replaces the former "Highlights from recent projects" section. */
export function CreativeArchive() {
  return (
    <section className="section projects ca-section" aria-labelledby={archiveHeading.id}>
      {/* Visually hidden: the lettering on the box is the visible title. Kept as the accessible
          section label and as the target of the chatbot's "Explore Yash's Work" action. */}
      <h2 className="sr-only ca-anchor" id={archiveHeading.id}>
        {archiveHeading.lead} {archiveHeading.accent}
      </h2>
      <div className="ca">
        <ArchiveBox label={archiveBrand}>
          {archiveCategories.map((category, index) => (
            <ArchiveCard key={category.id} category={category} index={index} />
          ))}
        </ArchiveBox>
        <ArchiveBehavior />
      </div>
      {archiveCategories.map((category) => (
        <ArchiveTransition key={category.id} category={category} />
      ))}
    </section>
  );
}
