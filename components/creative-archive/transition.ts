import type { useRouter } from "next/navigation";
import { markArrival } from "./arrival";
import { easeInOut, mixQuad, quadMatrix, rectQuad, tween, wait, type Point, type Quad } from "./flight";

/** On-screen width of the flying card before and after it grows. */
const MID_WIDTH = 720;
const BIG_WIDTH = 1080;

/**
 * The way into a category page and back.
 *   open:  card slides further out → flies to the centre → gives a short shake → grows →
 *          unfolds to fill the screen → the category page takes over.
 *   return (browser Back or "Back to archive"): the same, in reverse (without the shake).
 * The <dialog> only carries the moving pieces above the page; it is never a resting view.
 */
export function setupTransitions(
  section: HTMLElement,
  slots: HTMLElement[],
  setActive: (index: number | null) => void,
  reduced: boolean,
  router: ReturnType<typeof useRouter>,
) {
  const dialogs = Array.from(section.querySelectorAll<HTMLDialogElement>(".ca-transition"));
  let busy = false;
  let disposed = false;
  const pathOf = (index: number) => `/archive/${slots[index].dataset.category}/`;
  slots.forEach((_, index) => router.prefetch(pathOf(index)));
  // Escape must not strand a half-played animation.
  const keepOpen = (event: Event) => event.preventDefault();
  dialogs.forEach((dialog) => dialog.addEventListener("cancel", keepOpen));

  /** Screen positions of the four corners of the card face, as projected by the 3D scene. */
  const cardQuad = (index: number): Quad => {
    const face = slots[index].querySelector<HTMLElement>(".ca-card-face")!;
    const corners: Array<[string, string]> = [["0", "0"], ["100%", "0"], ["100%", "100%"], ["0", "100%"]];
    return corners.map(([left, top]) => {
      const marker = document.createElement("i");
      marker.style.cssText = `position:absolute;left:${left};top:${top};width:0;height:0`;
      face.appendChild(marker);
      const box = marker.getBoundingClientRect();
      marker.remove();
      return [box.left, box.top] as Point;
    }) as unknown as Quad;
  };

  const centreSize = (flyer: HTMLElement, maxWidth: number) => {
    const ratio = flyer.offsetHeight / flyer.offsetWidth;
    const w = Math.min(maxWidth, window.innerWidth * 0.9, (window.innerHeight * 0.8) / ratio);
    return { w, h: w * ratio, cx: window.innerWidth / 2, cy: window.innerHeight / 2 };
  };

  /** clip-path that shrinks the sheet to the flyer's on-screen rectangle. */
  const clipTo = (panel: HTMLElement, w: number, h: number) => {
    const box = panel.getBoundingClientRect();
    const x = Math.max(0, (box.width - w) / 2);
    const y = Math.max(0, window.innerHeight / 2 - h / 2 - box.top);
    const bottom = Math.max(0, box.bottom - (window.innerHeight / 2 + h / 2));
    return `inset(${y}px ${x}px ${bottom}px ${x}px round 22px)`;
  };

  const lock = (locked: boolean) => { document.documentElement.style.overflow = locked ? "hidden" : ""; };

  const parts = (index: number) => ({
    slot: slots[index],
    dialog: dialogs[index],
    panel: dialogs[index].querySelector<HTMLElement>(".ca-sheet")!,
    flyer: dialogs[index].querySelector<HTMLElement>(".ca-flyer")!,
  });

  /** Remember where to come back to on this history entry, then change page. */
  const go = (index: number, keyboard: boolean) => {
    window.history.replaceState({ ...window.history.state, caReturn: { id: slots[index].dataset.category, y: window.scrollY, keyboard } }, "");
    markArrival();
    router.push(pathOf(index));
  };

  const request = async (index: number, keyboard: boolean) => {
    if (busy) return;
    busy = true;
    const { slot, dialog, panel, flyer } = parts(index);
    setActive(index);
    if (reduced) { go(index, keyboard); return; }

    slot.setAttribute("data-extract", "");
    await wait(380);
    if (disposed) return;
    lock(true);
    dialog.dataset.stage = "flight";
    dialog.showModal();
    const from = cardQuad(index);
    const place = (quad: Quad) => { flyer.style.transform = quadMatrix(flyer.offsetWidth, flyer.offsetHeight, quad); };
    place(from);
    slot.setAttribute("data-away", "");
    const mid = centreSize(flyer, MID_WIDTH);
    const big = centreSize(flyer, BIG_WIDTH);
    const midQuad = rectQuad(mid.cx, mid.cy, mid.w, mid.h);
    await tween(620, (t) => place(mixQuad(from, midQuad, easeInOut(t), 60)));
    await tween(460, (t) => place(rectQuad(mid.cx, mid.cy, mid.w, mid.h, Math.sin(t * Math.PI * 7) * 2.4 * (1 - t))));
    await tween(380, (t) => place(mixQuad(midQuad, rectQuad(big.cx, big.cy, big.w, big.h), easeInOut(t))));
    panel.style.transition = "none";
    dialog.dataset.stage = "unfold";
    panel.style.clipPath = clipTo(panel, big.w, big.h);
    panel.getBoundingClientRect();
    panel.style.transition = "";
    dialog.dataset.stage = "open";
    panel.style.clipPath = "inset(0 0 0 0 round 0px)";
    await wait(520);
    if (!disposed) go(index, keyboard);
  };

  const resume = async (index: number, y: number, keyboard: boolean) => {
    const { slot, dialog, panel, flyer } = parts(index);
    const finish = () => {
      slot.removeAttribute("data-away");
      if (dialog.open) dialog.close();
      delete dialog.dataset.stage;
      panel.style.clipPath = "";
      flyer.style.transform = "";
      lock(false);
      slot.removeAttribute("data-extract");
    };
    busy = true;
    if (!reduced) {
      setActive(index);
      slot.setAttribute("data-extract", "");
      slot.setAttribute("data-away", "");
      dialog.dataset.stage = "open";
      dialog.showModal();
      lock(true);
      // Let the router finish its own scroll handling, then settle on the saved position.
      await wait(60);
      if (disposed) return;
      window.scrollTo({ top: y, behavior: "instant" });
      await wait(60);
      const big = centreSize(flyer, BIG_WIDTH);
      const mid = centreSize(flyer, MID_WIDTH);
      const place = (quad: Quad) => { flyer.style.transform = quadMatrix(flyer.offsetWidth, flyer.offsetHeight, quad); };
      place(rectQuad(big.cx, big.cy, big.w, big.h));
      panel.style.clipPath = "inset(0 0 0 0 round 0px)";
      panel.getBoundingClientRect();
      dialog.dataset.stage = "fold";
      panel.style.clipPath = clipTo(panel, big.w, big.h);
      await wait(420);
      dialog.dataset.stage = "flight";
      await tween(300, (t) => place(mixQuad(rectQuad(big.cx, big.cy, big.w, big.h), rectQuad(mid.cx, mid.cy, mid.w, mid.h), easeInOut(t))));
      const to = cardQuad(index);
      await tween(620, (t) => place(mixQuad(rectQuad(mid.cx, mid.cy, mid.w, mid.h), to, easeInOut(t), 60)));
    } else {
      await wait(60);
      window.scrollTo({ top: y, behavior: "instant" });
    }
    if (disposed) return;
    finish();
    // Keyboard users get their place back; for pointer users focus would leave the card raised.
    if (keyboard) slot.querySelector<HTMLElement>(".ca-hit")?.focus({ preventScroll: true });
    await wait(reduced ? 0 : 320);
    setActive(null);
    busy = false;
  };

  return {
    request,
    resume,
    dispose() {
      disposed = true;
      dialogs.forEach((dialog) => {
        dialog.removeEventListener("cancel", keepOpen);
        if (dialog.open) dialog.close();
        delete dialog.dataset.stage;
      });
      lock(false);
    },
  };
}
