import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "../../../../components/creative-archive/category-view";
import { archiveCategories } from "../../../../content/creative-archive";
import { pageMetadata, pageResources } from "../../../../content/page-heads";

const SITE = "https://yashbdev.github.io/";

type RouteProps = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveCategories.map(({ id }) => ({ category: id }));
}

async function findCategory({ params }: RouteProps) {
  const { category } = await params;
  return archiveCategories.find(({ id }) => id === category) ?? notFound();
}

export async function generateMetadata(props: RouteProps): Promise<Metadata> {
  const category = await findCategory(props);
  const icons = pageMetadata("home").icons as { icon: { url: string }[]; apple?: { url: string } };
  const fromRoot = <T extends { url: string }>(icon: T) => ({ ...icon, url: `/${icon.url}` });
  const title = `${category.title} — ${category.subtitle} | Yash Bhardwaj`;
  const url = `${SITE}archive/${category.id}/`;
  const description = `${category.title} archive by Yash Bhardwaj: ${category.description}`;
  const ogImage = category.showcase
    ? `${SITE}${category.showcase.image.src}`
    : `${SITE}assets/yash-bhardwaj-thumbnail.jpg`;
  const ogWidth = category.showcase ? category.showcase.image.width : 1024;
  const ogHeight = category.showcase ? category.showcase.image.height : 1009;
  const ogAlt = category.showcase
    ? category.showcase.image.alt
    : `${category.title} portfolio archive by Yash Bhardwaj`;

  return {
    // Root-addressed, so the icons resolve from this nested URL.
    icons: { icon: icons.icon.map(fromRoot), apple: icons.apple && fromRoot(icons.apple) },
    title,
    description,
    alternates: { canonical: url },
    robots: category.placeholder ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: "Yash Bhardwaj Design Portfolio",
      locale: "en_US",
      title,
      description,
      url,
      images: [{ url: ogImage, secureUrl: ogImage, width: ogWidth, height: ogHeight, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: ogAlt }],
    },
  };
}

export default async function CategoryPage(props: RouteProps) {
  const category = await findCategory(props);
  // The portfolio's base stylesheet (fonts and colours), addressed from the site root.
  const base = pageResources("home").styles[0];
  const url = `${SITE}archive/${category.id}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${category.title} — Yash Bhardwaj`,
        description: category.description,
        url,
        isPartOf: { "@id": `${SITE}#website` },
        author: { "@type": "Person", name: "Yash Bhardwaj", url: SITE },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Yash Bhardwaj Portfolio", item: SITE },
          { "@type": "ListItem", position: 2, name: category.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <link rel="stylesheet" href={`/${base}`} precedence="portfolio" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }}
      />
      <CategoryView category={category} />
    </>
  );
}
