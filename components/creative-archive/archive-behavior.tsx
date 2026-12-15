"use client";

import { useEffect, useRef } from "react";

/** Scroll distance mapping: progress is 0 while the scene's top edge is at START of the viewport
 *  and 1 once it has risen to END. Tune these to change how early the box starts to open. */
const START = 0.5;
const END = 0.06;
/** Share of the progress used by the lid before the cards begin to rise (they overlap). */
const LID_SPAN = 0.6;
const CARDS_FROM = 0.4;
/** Fraction of the remaining distance covered per frame when following the scroll position. */
const FOLLOW = 0.22;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

/**
 * Progressive enhancement for the archive. The server markup is already open and every link
 * works without JavaScript; this adds
 *  - scroll-controlled lid and cards: closed at the top of the page, open at the archive,
 *    and fully reversible in both directions,
 *  - one active card at a time (hover, keyboard focus, or tap on touch screens).
 * State lives in custom properties and data attributes, so nothing re-renders.
 */
export function ArchiveBehavior() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".ca");
    const stage = root?.querySelector<HTMLElement>(".ca-stage");
    const scene = root?.querySelector<HTMLElement>(".ca-scene");
    if (!root || !stage || !scene) return;
    const slots = Array.from(root.querySelectorAll<HTMLElement>(".ca-slot"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    let leaveTimer = 0;

    /* ---- Active card (hover, focus, tap) ---- */
    const setActive = (index: number | null) => {
      window.clearTimeout(leaveTimer);
      slots.forEach((slot, i) => slot.toggleAttribute("data-active", i === index));
      if (index === null) delete stage.dataset.active; else stage.dataset.active = String(index);
    };

    /* ---- Scroll-controlled open / close ---- */
    let target = 0;
    let current = -1;
    let frame = 0;
    const apply = (progress: number) => {
      const lid = smooth(clamp(progress / LID_SPAN));
      const cards = smooth(clamp((progress - CARDS_FROM) / (1 - CARDS_FROM)));
      stage.style.setProperty("--lid", lid.toFixed(4));
      stage.style.setProperty("--cards", cards.toFixed(4));
      const open = cards > 0.97;
      if (open !== stage.hasAttribute("data-open")) {
        stage.toggleAttribute("data-open", open);
        if (!open) setActive(null);
      }
    };
    const tick = () => {
      frame = 0;
      if (reduced || current < 0) {
        current = reduced ? (target >= 0.5 ? 1 : 0) : target;
      } else {
        current += (target - current) * FOLLOW;
        if (Math.abs(target - current) < 0.0005) current = target;
      }
      apply(current);
      if (current !== target && !reduced) frame = requestAnimationFrame(tick);
    };
    const measure = () => {
      const vh = window.innerHeight || 1;
      const top = scene.getBoundingClientRect().top;
      target = clamp((vh * START - top) / (vh * (START - END)));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    cleanups.push(() => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
    });

    /* ---- One active card at a time ---- */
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
      const interactive = () => stage.hasAttribute("data-open");
      on("pointerdown", (event) => { lastPointer = event.pointerType; });
      on("pointerenter", (event) => { if (interactive() && (event.pointerType === "mouse" || event.pointerType === "pen")) setActive(index); });
      on("pointerleave", (event) => { if (event.pointerType === "mouse" || event.pointerType === "pen") settle(); });
      on("focusin", () => { if (interactive()) setActive(index); });
      on("focusout", (event) => { if (!slot.contains(event.relatedTarget as Node | null)) settle(); });
      // Touch: the first tap opens the card; links inside an open card then behave normally.
      on("click", (event) => {
        if (lastPointer !== "touch" || slot.hasAttribute("data-active") || !interactive()) return;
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
      stage.style.removeProperty("--lid");
      stage.style.removeProperty("--cards");
      stage.setAttribute("data-open", "true");
      delete stage.dataset.active;
    };
  }, []);

  return <span ref={anchor} hidden />;
}
