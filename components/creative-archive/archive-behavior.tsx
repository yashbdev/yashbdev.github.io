"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { setupTransitions } from "./transition";

/** Scroll distance mapping: progress is 0 while the scene's top edge is at START of the viewport
 *  and 1 once it has risen to END. Tune these to change how early the box starts to open. */
const START = 0.5;
const END = 0.06;
/** Share of the progress used by the lid before the cards begin to rise (they overlap). */
const LID_SPAN = 0.6;
const CARDS_FROM = 0.4;
/** Cards respond to hover, focus and tap once they have risen this far. */
const INTERACTIVE_FROM = 0.5;
/** Fraction of the remaining distance covered per frame when following the scroll position. */
const FOLLOW = 0.22;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

/**
 * Progressive enhancement for the archive. The server markup is already open and every link
 * works without JavaScript; this adds
 *  - scroll-controlled lid and cards: closed at the top of the page, open at the archive,
 *    and fully reversible in both directions,
 *  - one active card at a time (hover, keyboard focus, or tap on touch screens),
 *  - the card animation that leads to a category page and back (see transition.ts).
 * State lives in custom properties and data attributes, so nothing re-renders.
 */
export function ArchiveBehavior() {
  const anchor = useRef<HTMLSpanElement>(null);

  const router = useRouter();

  // A layout effect, so a return from a category page is set up before anything is painted.
  useLayoutEffect(() => {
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
      const open = cards > INTERACTIVE_FROM;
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
    // Coming back from a category page: restore the scroll position before the first measure.
    const returning = window.history.state?.caReturn as { id: string; y: number; keyboard: boolean } | undefined;
    if (returning) {
      const { caReturn: _used, ...state } = window.history.state;
      window.history.replaceState(state, "");
      window.scrollTo({ top: returning.y, behavior: "instant" });
    }
    measure();
    cancelAnimationFrame(frame);
    tick();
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
      leaveTimer = window.setTimeout(() => { if (!document.querySelector(".ca-transition[open]")) setActive(null); }, 140);
    };
    let lastPointer = "mouse";
    const section = root.closest<HTMLElement>(".ca-section")!;
    const views = setupTransitions(section, slots, setActive, reduced, router);
    cleanups.push(() => views.dispose());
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
      // Mouse, pen and keyboard open the category at once. On touch the first tap lifts the
      // card and the second opens it. Modified clicks keep their normal link behaviour.
      on("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        if (lastPointer === "touch" && !slot.hasAttribute("data-active") && interactive()) {
          setActive(index);
          return;
        }
        lastPointer = "mouse";
        void views.request(index, event.detail === 0);
      });
    });
    const onOutside = (event: PointerEvent) => {
      if (!(event.target as Element | null)?.closest(".ca-slot, .ca-transition")) setActive(null);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && !document.querySelector(".ca-transition[open]")) setActive(null); };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    if (returning) {
      const index = slots.findIndex((slot) => slot.dataset.category === returning.id);
      if (index >= 0) void views.resume(index, returning.y, returning.keyboard);
    }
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
  }, [router]);

  return <span ref={anchor} hidden />;
}
