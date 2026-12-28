import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { renderCaseStudy } from "../projects/case-study-render.mjs";
import type { ProjectSlug } from "./page-heads";
import { caseStudyProjects, devProjects } from "./dev-projects";
import { projectAsset, uiUxProjects, type ProjectImage, type UiUxProject } from "./ui-ux-projects";

/** The parts of the Therapy study that the newer projects share with it. */
type TemplateStudy = {
  role: string;
  approach: { pillars: { heading: string }[]; processSteps: { num: string; label: string }[] };
  cta: { heading: string; subheading: string; label: string; href: string };
  reviewSections: { heading: string }[];
};

type CaseStudies = Record<ProjectSlug, Parameters<typeof renderCaseStudy>[0]>;

const scope: { window: { PORTFOLIO_CASE_STUDIES?: CaseStudies } } = { window: {} };
const source = readFileSync(join(process.cwd(), "projects/case-study-data.js"), "utf8");
// Read the checked-in data declaration at build time. The existing browser script uses
// the same source, so the rendered content and the interaction settings stay in sync.
runInNewContext(source, scope, { filename: "projects/case-study-data.js", timeout: 1000 });

/** Shown wherever the text has not been written yet, so nothing is made up. */
const PENDING = "To be added.";

/**
 * Turn an entry of ui-ux-projects.ts into the same shape as the Therapy case study, so it is
 * rendered by the same template: same sections, in the same order.
 */
function projectStudy(project: UiUxProject, index: number) {
  const template = scope.window.PORTFOLIO_CASE_STUDIES!.therapy as unknown as TemplateStudy;
  const src = (file: string) => `../../${projectAsset(project.slug, file)}`;
  const logo = src(project.logo.file);
  // Each image slot falls back to the logo until real artwork is added.
  const slot = (image: ProjectImage | undefined, pending: string) => ({
    image: image ? src(image.file) : logo,
    alt: image?.alt ?? project.logo.alt,
    caption: image ? image.caption ?? "" : pending,
  });
  const { hero, wireframes, finalDesign } = project.images;
  const features = project.featureGroups
    ? project.featureGroups.flatMap((group) => group.items.map((title) => ({ title, description: group.title })))
    : (project.features ?? []).map((title, i) => ({ title, description: project.featureDescriptions?.[i] ?? project.featureLabel ?? "" }));

  const devIndex = devProjects.findIndex((entry) => entry.slug === project.slug);
  const uiUxIndex = uiUxProjects.findIndex((entry) => entry.slug === project.slug);
  const indexLabel = devIndex >= 0
    ? `AI DEVELOPMENT / ${String(devIndex + 2).padStart(2, "0")}`
    : `UI/UX CASE STUDY / ${String((uiUxIndex >= 0 ? uiUxIndex : index) + 4).padStart(2, "0")}`;

  return {
    // Original UI/UX studies are 01–03; Design & Development Workspace is AI DEVELOPMENT / 01.
    indexLabel,
    title: project.name,
    tagline: [project.heroTitle, project.heroSubtitle].filter(Boolean).join(" "),
    category: project.category,
    role: project.roleSummary ?? template.role,
    ...(project.metaThirdLabel ? { metaThirdLabel: project.metaThirdLabel } : {}),
    tools: project.tools ?? PENDING,
    logo,
    logoAlt: project.logo.alt,
    heroImage: hero ? src(hero.file) : logo,
    heroAlt: hero?.alt ?? project.logo.alt,
    overview: project.overview,
    challenge: project.objective,
    solution: project.solution ?? project.cardDescription,
    features,
    approach: {
      pillars: project.approachPillars ?? template.approach.pillars.map(({ heading }) => ({ heading, text: PENDING })),
      processSteps: template.approach.processSteps,
    },
    wireframes: {
      badge: wireframes ? "Wireframe Exploration" : "Wireframes to be added",
      ...slot(wireframes, "Wireframes to be added."),
    },
    finalDesign: slot(finalDesign, "Final design screens to be added."),
    ...(project.tryLive ? { tryLive: project.tryLive } : {}),
    cta: template.cta,
    // The template's headings, in its order: role, challenges, decisions, learnings.
    reviewSections: (["role", "challenges", "decisions", "learnings"] as const).map((key, i) => {
      const heading = project.reviewHeadings?.[i] ?? template.reviewSections[i].heading;
      const items = project.review?.[key];
      return items ? { heading, items } : { heading, text: PENDING };
    }).concat((project.extraSections ?? []).map(({ heading, items }) => ({ heading, items }))),
  };
}

export function caseStudyMarkup(slug: ProjectSlug) {
  const index = caseStudyProjects.findIndex((project) => project.slug === slug);
  const study = index >= 0
    ? projectStudy(caseStudyProjects[index], index) as unknown as CaseStudies[ProjectSlug]
    : scope.window.PORTFOLIO_CASE_STUDIES?.[slug];
  if (!study) throw new Error(`Missing case study data for ${slug}`);
  const html = renderCaseStudy(study);
  // A missing field is printed as "undefined" by the template; stop the build instead of publishing it.
  if (/>\s*undefined\s*<|="undefined"/.test(html)) throw new Error(`Case study ${slug} has a missing field`);
  return html;
}
