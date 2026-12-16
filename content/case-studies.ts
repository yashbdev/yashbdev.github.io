import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { renderCaseStudy } from "../projects/case-study-render.mjs";
import type { ProjectSlug } from "./page-heads";
import { projectAsset, uiUxProjects, type UiUxProject } from "./ui-ux-projects";

type CaseStudies = Record<ProjectSlug, Parameters<typeof renderCaseStudy>[0]>;

const scope: { window: { PORTFOLIO_CASE_STUDIES?: CaseStudies } } = { window: {} };
const source = readFileSync(join(process.cwd(), "projects/case-study-data.js"), "utf8");
// Read the checked-in data declaration at build time. The existing browser script uses
// the same source, so the rendered content and the interaction settings stay in sync.
runInNewContext(source, scope, { filename: "projects/case-study-data.js", timeout: 1000 });

/** Turn an entry of ui-ux-projects.ts into what the shared case-study renderer reads. */
function briefStudy(project: UiUxProject, index: number) {
  const src = (file: string) => `../../${projectAsset(project.slug, file)}`;
  const resolve = <T extends { file: string }>(image: T | undefined) => image && { ...image, src: src(image.file) };
  const { wireframes, screenshots, mockup } = project.images;
  const shared = scope.window.PORTFOLIO_CASE_STUDIES!.therapy;
  return {
    layout: "brief",
    // The three original UI/UX studies are featured projects 01–03.
    indexLabel: `FEATURED PROJECT / ${String(index + 4).padStart(2, "0")}`,
    title: project.name,
    tagline: project.heroTitle,
    subtitle: project.heroSubtitle,
    category: project.category,
    heroImage: src(project.logo.file),
    heroAlt: project.logo.alt,
    logoStage: project.logo.backdrop,
    overview: project.overview,
    objective: project.objective,
    featuresHeading: project.featuresHeading ?? "Key Features",
    features: project.features,
    featureGroups: project.featureGroups,
    images: { wireframes: resolve(wireframes), screenshots: screenshots?.map((image) => ({ ...image, src: src(image.file) })), mockup: resolve(mockup) },
    reviewSections: [],
    cta: shared.cta,
  };
}

export function caseStudyMarkup(slug: ProjectSlug) {
  const index = uiUxProjects.findIndex((project) => project.slug === slug);
  const study = index >= 0
    ? briefStudy(uiUxProjects[index], index) as unknown as CaseStudies[ProjectSlug]
    : scope.window.PORTFOLIO_CASE_STUDIES?.[slug];
  if (!study) throw new Error(`Missing case study data for ${slug}`);
  return renderCaseStudy(study);
}
