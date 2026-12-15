"use client";

import { useEffect } from "react";

export function LegacyScripts({ sources }: { sources: readonly string[] }) {
  useEffect(() => {
    // The original scripts own DOM interactions until the dedicated interaction port.
    // Load after hydration so the page and those scripts never initialize the same DOM together.
    for (const src of sources) {
      const url = new URL(src, document.baseURI).href;
      if (Array.from(document.scripts).some((script) => script.src === url)) continue;
      const script = document.createElement("script");
      script.src = url;
      script.async = false;
      document.head.append(script);
    }
  }, [sources]);

  return null;
}
