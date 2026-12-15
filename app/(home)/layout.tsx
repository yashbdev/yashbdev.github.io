import type { ReactNode } from "react";
import { DocumentShell, portfolioViewport } from "../../components/document-shell";

export const viewport = portfolioViewport;

export default function HomeLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <DocumentShell>{children}</DocumentShell>;
}
