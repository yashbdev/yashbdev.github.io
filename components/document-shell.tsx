import type { ReactNode } from "react";
import type { Viewport } from "next";

export const portfolioViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

type DocumentProps = Readonly<{
  children: ReactNode;
  theme?: "gold";
}>;

export function DocumentShell({ children, theme }: DocumentProps) {
  return (
    <html lang="en" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
