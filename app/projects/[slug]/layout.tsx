import type { ReactNode } from "react";
import { DocumentShell, portfolioViewport } from "../../../components/document-shell";

export const viewport = portfolioViewport;

type LayoutProps = Readonly<{ children: ReactNode; params: Promise<{ slug: string }> }>;

export default async function ProjectLayout({ children, params }: LayoutProps) {
  const { slug } = await params;
  const theme = slug === "apex-agency" || slug === "fyle-my-style" ? "gold" : undefined;
  return <DocumentShell caseStudy theme={theme}>{children}</DocumentShell>;
}
