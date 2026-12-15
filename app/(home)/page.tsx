import { HomeContent } from "../../components/home-content";
import { PortfolioInteractions } from "../../components/portfolio-interactions";
import { PageResources } from "../../components/page-resources";
import { pageMetadata } from "../../content/page-heads";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <PageResources page="home" />
      <HomeContent />
      <PortfolioInteractions page="home" />
    </>
  );
}
