import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { renderCaseStudy } from "../projects/case-study-render.mjs";
import type { ProjectSlug } from "./page-heads";

type CaseStudies = Record<ProjectSlug, Parameters<typeof renderCaseStudy>[0]>;

const scope: { window: { PORTFOLIO_CASE_STUDIES?: CaseStudies } } = { window: {} };
const source = readFileSync(join(process.cwd(), "projects/case-study-data.js"), "utf8");
// Read the checked-in data declaration at build time. The existing browser script uses
// the same source, so the rendered content and the interaction settings stay in sync.
runInNewContext(source, scope, { filename: "projects/case-study-data.js", timeout: 1000 });

export function caseStudyMarkup(slug: ProjectSlug) {
  const study = scope.window.PORTFOLIO_CASE_STUDIES?.[slug];
  if (!study) throw new Error(`Missing case study data for ${slug}`);
  return renderCaseStudy(study);
}
