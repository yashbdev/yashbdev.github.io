import type { Metadata } from "next";
import pages from "./page-heads.json";

export type PageKey = keyof typeof pages;
export type ProjectSlug = Exclude<PageKey, "home">;

export const projectSlugs = (Object.keys(pages) as PageKey[])
  .filter((key): key is ProjectSlug => key !== "home");

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projectSlugs.some((project) => project === slug);
}

export function pageResources(key: PageKey) {
  const { styles, scripts, schema } = pages[key];
  return { styles, scripts, schema };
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
        width: Number(meta["og:image:width"]),
        height: Number(meta["og:image:height"]),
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
