"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { claimArrival } from "./arrival";

/** Back to the archive: a history step when the visitor came from it, otherwise a normal visit. */
export function CategoryBack() {
  const router = useRouter();
  useEffect(claimArrival, []);

  return (
    <a
      className="ca-back-btn"
      href="/#projects-title"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || !window.history.state?.caFromArchive) return;
        event.preventDefault();
        router.back();
      }}
    >
      ← Back to archive
    </a>
  );
}
