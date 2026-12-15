"use client";

import { useEffect, useRef } from "react";

const OPENED_KEY = "yb_archive_opened";
const OPEN_MS = 1900;

/**
 * Progressive enhancement for the archive. The server markup is already open and every link
 * works without JavaScript; this only adds
 *  - the lid opening once, the first time the section scrolls into view (once per session),
 *  - one active card at a time (hover, keyboard focus, or tap on touch screens).
 * State lives in data attributes, so nothing re-renders and the server components stay static.
 */
export function ArchiveBehavior() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".ca");
    const stage = root?.querySelector<HTMLElement>(".ca-stage");
    if (!root || !stage) return;
    const slots = Array.from(root.querySelectorAll<HTMLElement>(".ca-slot"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    let leaveTimer = 0;

    /* ---- Entrance: close the lid, then open it once when the section is in view ---- */
    let seen = false;
    try { seen = sessionStorage.getItem(OPENED_KEY) === "1"; } catch { /* storage blocked */ }
    if (!reduced && !seen && "IntersectionObserver" in window) {
      stage.dataset.phase = "armed";
      stage.dataset.lid = "closed";
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          try { sessionStorage.setItem(OPENED_KEY, "1"); } catch { /* storage blocked */ }
          stage.dataset.phase = "opening";
          stage.dataset.lid = "open";
          const done = window.setTimeout(() => { delete stage.dataset.phase; }, OPEN_MS);
          cleanups.push(() => window.clearTimeout(done));
        },
        { threshold: 0.4 },
      );
      observer.observe(root);
      cleanups.push(() => observer.disconnect());
    }

    /* ---- One active card at a time ---- */
    const setActive = (index: number | null) => {
      window.clearTimeout(leaveTimer);
      slots.forEach((slot, i) => slot.toggleAttribute("data-active", i === index));
      if (index === null) delete stage.dataset.active; else stage.dataset.active = String(index);
    };
    const settle = () => {
      window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(() => setActive(null), 140);
    };
    let lastPointer = "mouse";

    slots.forEach((slot, index) => {
      const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (event: HTMLElementEventMap[K]) => void, capture = false) => {
        slot.addEventListener(type, fn, capture);
        cleanups.push(() => slot.removeEventListener(type, fn, capture));
      };
      on("pointerdown", (event) => { lastPointer = event.pointerType; });
      on("pointerenter", (event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") setActive(index); });
      on("pointerleave", (event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") settle(); });
      on("focusin", () => setActive(index));
      on("focusout", (event) => {
        if (!slot.contains(event.relatedTarget as Node | null)) settle();
      });
      // Touch: the first tap opens the card; links inside an open card then behave normally.
      on("click", (event) => {
        if (lastPointer !== "touch" || slot.hasAttribute("data-active")) return;
        event.preventDefault();
        event.stopPropagation();
        setActive(index);
      }, true);
    });

    const onOutside = (event: PointerEvent) => {
      if (!(event.target as Element | null)?.closest(".ca-slot")) setActive(null);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setActive(null); };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    cleanups.push(() => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(leaveTimer);
    });

    return () => {
      cleanups.forEach((fn) => fn());
      delete stage.dataset.phase;
      delete stage.dataset.active;
      stage.dataset.lid = "open";
    };
  }, []);

  return <span ref={anchor} hidden />;
}
