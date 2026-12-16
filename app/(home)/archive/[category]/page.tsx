import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "../../../../components/creative-archive/category-view";
import { archiveCategories } from "../../../../content/creative-archive";
import { pageMetadata, pageResources } from "../../../../content/page-heads";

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
  return {
    // Root-addressed, so the icons resolve from this nested URL.
    icons: { icon: icons.icon.map(fromRoot), apple: icons.apple && fromRoot(icons.apple) },
    title: `${category.title} | Yash Bhardwaj`,
    // Kept out of search results while the copy is still placeholder text.
    robots: category.placeholder ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage(props: RouteProps) {
  const category = await findCategory(props);
  // The portfolio's base stylesheet (fonts and colours), addressed from the site root.
  const base = pageResources("home").styles[0];
  return (
    <>
      <link rel="stylesheet" href={`/${base}`} precedence="portfolio" />
      <CategoryView category={category} />
    </>
  );
}
