import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { PortfolioInteractions } from "../../../components/portfolio-interactions";
import { PageResources } from "../../../components/page-resources";
import { caseStudyMarkup } from "../../../content/case-studies";
import { isProjectSlug, pageMetadata, projectSlugs } from "../../../content/page-heads";
import { caseStudyProjects } from "../../../content/dev-projects";

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps) {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();
  return pageMetadata(slug);
}

export default async function CaseStudyPage({ params }: RouteProps) {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();
  // Plate behind a project's logo, for logos that need a light or dark ground.
  const plate = caseStudyProjects.find((project) => project.slug === slug)?.logo.backdrop;

  return (
    <>
      <PageResources page={slug} />
      <noscript>
        <style>{"html.is-entering .cs-page, .cs-reveal { opacity: 1; transform: none; }"}</style>
      </noscript>
      <div
        className="cs-page"
        data-case-study={slug}
        data-static-case-study=""
        style={plate ? ({ "--logo-plate": plate } as CSSProperties) : undefined}
        dangerouslySetInnerHTML={{ __html: caseStudyMarkup(slug) }}
      />
      <PortfolioInteractions key={slug} page="case-study" />
    </>
  );
}
