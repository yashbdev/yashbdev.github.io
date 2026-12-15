import { HomeContent } from "../../components/home-content";
import { LegacyScripts } from "../../components/legacy-scripts";
import { PageResources } from "../../components/page-resources";
import { pageMetadata, pageResources } from "../../content/page-heads";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <PageResources page="home" />
      <HomeContent />
      <LegacyScripts sources={pageResources("home").scripts} />
    </>
  );
}
