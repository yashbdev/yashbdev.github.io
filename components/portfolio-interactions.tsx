"use client";

import Script from "next/script";
import { useEffect } from "react";
import { mountPortfolioInteractions } from "../interactions/mount.mjs";

export function PortfolioInteractions({ page }: { page: "home" | "case-study" }) {
  useEffect(() => mountPortfolioInteractions(page), [page]);

  return page === "home" ? (
    <Script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@5.0.3/dist/email.min.js" strategy="afterInteractive" />
  ) : null;
}
