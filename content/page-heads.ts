import type { Metadata } from "next";
import basePages from "./page-heads.json";
import { caseStudyProjects, type CaseStudySlug } from "./dev-projects";
import { projectAsset, type UiUxProject } from "./ui-ux-projects";

const SITE = "https://yashbdev.github.io/";

/** Page head for a ui-ux-projects.ts entry, sharing icons and styles with the other case studies. */
function briefHead(project: UiUxProject) {
  const template = basePages.therapy;
  const url = `${SITE}projects/${project.slug}/`;
  const title = `${project.name} — ${project.discipline ?? "UI/UX"} Case Study | Yash Bhardwaj`;
  const description = project.metaDescription ?? project.cardDescription;
  const { file: ogFile, alt: ogAlt } = project.images.hero;
  const ogIsDev = project.slug === "vionix" || project.slug === "chronoville";
  const ogWidth = "1672";
  const ogHeight = ogIsDev ? "1254" : "941";
  const image = `${SITE}${projectAsset(project.slug, ogFile)}`;
  return {
    title,
    canonical: url,
    meta: {
      description,
      author: "Yash Bhardwaj",
      // Pages stay out of search results until marked `indexable` (content and artwork complete).
      robots: project.indexable ? "index, follow, max-image-preview:large" : "noindex, follow",
      "og:site_name": template.meta["og:site_name"],
      "og:locale": template.meta["og:locale"],
      "og:title": title,
      "og:description": description,
      "og:url": url,
      "og:image": image,
      "og:image:secure_url": image,
      "og:image:type": "image/jpeg",
      "og:image:width": ogWidth,
      "og:image:height": ogHeight,
      "og:image:alt": ogAlt,
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": image,
      "twitter:image:alt": ogAlt,
    },
    links: template.links,
    styles: ["../case-study.css?v=17", "../../pwa.css?v=2"],
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": `${url}#case-study`,
          name: `${project.name} — ${project.category} Case Study`,
          headline: project.heroTitle,
          description,
          url,
          image,
          genre: project.category,
          author: { "@type": "Person", "@id": `${SITE}#person`, name: "Yash Bhardwaj", url: SITE },
          isPartOf: { "@type": "WebSite", "@id": `${SITE}#website`, url: SITE },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Yash Bhardwaj Portfolio", item: SITE },
            { "@type": "ListItem", position: 2, name: `${project.name} Case Study`, item: url },
          ],
        },
      ],
    },
  };
}

type Head = (typeof basePages)["therapy"] | ReturnType<typeof briefHead> | (typeof basePages)["home"];
const pages = {
  ...basePages,
  ...Object.fromEntries(caseStudyProjects.map((project) => [project.slug, briefHead(project)])),
} as Record<keyof typeof basePages | CaseStudySlug, Head>;

export type PageKey = keyof typeof basePages | CaseStudySlug;
export type ProjectSlug = Exclude<PageKey, "home">;

export const projectSlugs = (Object.keys(pages) as PageKey[])
  .filter((key): key is ProjectSlug => key !== "home");

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projectSlugs.some((project) => project === slug);
}

export function pageResources(key: PageKey) {
  const { styles, schema } = pages[key];
  return { styles, schema };
}

export function pageMetadata(key: PageKey): Metadata {
  const page = pages[key];
  const meta: Record<string, string | undefined> = page.meta;
  const apple = page.links.find((link) => link.rel === "apple-touch-icon");
  const manifest = page.links.find((link) => link.rel === "manifest");

  const other: Record<string, string> = {};
  for (const name of ["thumbnail", "portfolio-chat-api"]) {
    const content = meta[name];
    if (content) other[name] = content;
  }

  return {
    title: page.title,
    description: meta.description,
    authors: [{ name: meta.author }],
    robots: meta.robots,
    alternates: { canonical: page.canonical },
    manifest: manifest?.href,
    icons: {
      icon: page.links.filter((link) => link.rel === "icon").map(({ href, sizes, type }) => ({
        url: href, sizes, type,
      })),
      apple: apple && { url: apple.href, sizes: apple.sizes },
    },
    openGraph: {
      type: key === "home" ? "website" : "article",
      siteName: meta["og:site_name"],
      locale: meta["og:locale"],
      title: meta["og:title"],
      description: meta["og:description"],
      url: meta["og:url"],
      images: [{
        url: meta["og:image"]!,
        secureUrl: meta["og:image:secure_url"],
        type: meta["og:image:type"],
        ...(meta["og:image:width"] ? { width: Number(meta["og:image:width"]) } : {}),
        ...(meta["og:image:height"] ? { height: Number(meta["og:image:height"]) } : {}),
        alt: meta["og:image:alt"],
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta["twitter:title"],
      description: meta["twitter:description"],
      images: [{ url: meta["twitter:image"]!, alt: meta["twitter:image:alt"] }],
    },
    other,
  };
}
