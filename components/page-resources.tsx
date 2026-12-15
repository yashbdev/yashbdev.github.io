import { pageResources, type PageKey } from "../content/page-heads";

export function PageResources({ page }: { page: PageKey }) {
  const { styles, schema } = pageResources(page);
  const jsonLd = JSON.stringify(schema).replaceAll("<", "\\u003c");

  return (
    <>
      {styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="portfolio" />
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
