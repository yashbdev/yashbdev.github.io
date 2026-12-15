import { notFound } from "next/navigation";
import { LegacyScripts } from "../../../components/legacy-scripts";
import { PageResources } from "../../../components/page-resources";
import { caseStudyMarkup } from "../../../content/case-studies";
import { isProjectSlug, pageMetadata, pageResources, projectSlugs } from "../../../content/page-heads";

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
        dangerouslySetInnerHTML={{ __html: caseStudyMarkup(slug) }}
      />
      <LegacyScripts sources={pageResources(slug).scripts} />
    </>
  );
}
