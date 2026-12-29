import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { DesignGallery } from "../../../../../components/creative-archive/design-gallery";
import { archiveCategories } from "../../../../../content/creative-archive";
import { designGallery } from "../../../../../content/design-gallery";
import { pageMetadata, pageResources } from "../../../../../content/page-heads";

const SITE = "https://yashbdev.github.io/";
const category = archiveCategories.find(({ id }) => id === "graphic")!;
const title = `Graphic Design — ${designGallery.title} | Yash Bhardwaj`;
const description = "Selected graphic design works by Yash Bhardwaj: logo design, brand identity, social media design and thumbnail design.";
const url = `${SITE}${designGallery.path}`;

export function generateMetadata(): Metadata {
  const icons = pageMetadata("home").icons as { icon: { url: string }[]; apple?: { url: string } };
  const fromRoot = <T extends { url: string }>(icon: T) => ({ ...icon, url: `/${icon.url}` });
  const cover = designGallery.works[0];
  const image = `${SITE}${cover.src}`;
  return {
    icons: { icon: icons.icon.map(fromRoot), apple: icons.apple && fromRoot(icons.apple) },
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", siteName: "Yash Bhardwaj Design Portfolio", locale: "en_US", title, description, url, images: [{ url: image, secureUrl: image, width: cover.width, height: cover.height, alt: cover.alt }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: cover.alt }] },
  };
}

export default function GraphicGalleryPage() {
  const base = pageResources("home").styles[0];
  const crumbs = [["Yash Bhardwaj Portfolio", SITE], [category.title, `${SITE}archive/graphic/`], [designGallery.title, url]];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: title, description, url, isPartOf: { "@id": `${SITE}#website` }, author: { "@type": "Person", name: "Yash Bhardwaj", url: SITE } },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })) },
    ],
  };
  return (
    <>
      <link rel="stylesheet" href={`/${base}`} precedence="portfolio" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
      <DesignGallery style={{ "--accent": category.accent } as CSSProperties} />
    </>
  );
}
