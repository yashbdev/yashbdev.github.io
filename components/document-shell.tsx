import type { ReactNode } from "react";
import type { Viewport } from "next";

export const portfolioViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

type DocumentProps = Readonly<{
  children: ReactNode;
  caseStudy?: boolean;
  theme?: "gold";
}>;

export function DocumentShell({ children, caseStudy, theme }: DocumentProps) {
  return (
    <html lang="en" className={caseStudy ? "is-entering" : undefined} data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
