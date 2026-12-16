import { easeInOut, mixQuad, quadMatrix, rectQuad, tween, wait, type Point, type Quad } from "./flight";

/**
 * Opening and closing a category view.
 *   open:  card slides further out → flies to the centre → gives a short shake → grows →
 *          unfolds into the full view.      close: the same, in reverse (without the shake).
 * History: opening adds one entry, so the browser Back button, the on-screen Back control and
 * Esc all close the view the same way.
 */
export function setupDetailViews(
  section: HTMLElement,
  slots: HTMLElement[],
  setActive: (index: number | null) => void,
  reduced: boolean,
) {
  const dialogs = Array.from(section.querySelectorAll<HTMLDialogElement>(".ca-detail"));
  dialogs.forEach((dialog) => dialog.setAttribute("data-enhanced", ""));
  let openIndex: number | null = null;
  let busy = false;
  let wantClosed = false;
  const listeners: Array<() => void> = [];
  const on = (target: EventTarget, type: string, fn: (event: Event) => void) => {
    target.addEventListener(type, fn);
    listeners.push(() => target.removeEventListener(type, fn));
  };

  const indexOfId = (id: unknown) => dialogs.findIndex((d) => d.dataset.category === id);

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

  /** clip-path that shrinks the panel to the flyer's on-screen rectangle. */
  const clipTo = (panel: HTMLElement, w: number, h: number) => {
    const box = panel.getBoundingClientRect();
    const x = Math.max(0, (box.width - w) / 2);
    const y = Math.max(0, window.innerHeight / 2 - h / 2 - box.top);
    const bottom = Math.max(0, box.bottom - (window.innerHeight / 2 + h / 2));
    return `inset(${y}px ${x}px ${bottom}px ${x}px round 22px)`;
  };

  const lock = (locked: boolean) => { document.documentElement.style.overflow = locked ? "hidden" : ""; };

  const open = async (index: number, instant = false) => {
    if (busy || openIndex !== null) return;
    busy = true;
    openIndex = index;
    const slot = slots[index];
    const dialog = dialogs[index];
    const panel = dialog.querySelector<HTMLElement>(".ca-panel")!;
    const flyer = dialog.querySelector<HTMLElement>(".ca-flyer")!;
    setActive(index);

    if (instant || reduced) {
      lock(true);
      dialog.dataset.stage = "open";
      dialog.showModal();
    } else {
      slot.setAttribute("data-extract", "");
      await wait(380);
      lock(true);
      dialog.dataset.stage = "flight";
      dialog.showModal();
      const from = cardQuad(index);
      const place = (quad: Quad) => { flyer.style.transform = quadMatrix(flyer.offsetWidth, flyer.offsetHeight, quad); };
      place(from);
      slot.setAttribute("data-away", "");
      const mid = centreSize(flyer, 420);
      const big = centreSize(flyer, 660);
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
      panel.style.clipPath = "inset(0 0 0 0 round 22px)";
      await wait(520);
      panel.style.clipPath = "";
    }
    dialog.querySelector<HTMLElement>(".ca-back-btn")?.focus({ preventScroll: true });
    busy = false;
    if (wantClosed) { wantClosed = false; void close(); }
  };

  const close = async () => {
    if (openIndex === null) return;
    if (busy) { wantClosed = true; return; }
    busy = true;
    const index = openIndex;
    const slot = slots[index];
    const dialog = dialogs[index];
    const panel = dialog.querySelector<HTMLElement>(".ca-panel")!;
    const flyer = dialog.querySelector<HTMLElement>(".ca-flyer")!;

    if (!reduced && dialog.open) {
      const big = centreSize(flyer, 660);
      const mid = centreSize(flyer, 420);
      const place = (quad: Quad) => { flyer.style.transform = quadMatrix(flyer.offsetWidth, flyer.offsetHeight, quad); };
      place(rectQuad(big.cx, big.cy, big.w, big.h));
      panel.scrollTop = 0;
      panel.style.clipPath = "inset(0 0 0 0 round 22px)";
      panel.getBoundingClientRect();
      dialog.dataset.stage = "fold";
      panel.style.clipPath = clipTo(panel, big.w, big.h);
      await wait(420);
      dialog.dataset.stage = "flight";
      slot.setAttribute("data-extract", "");
      slot.setAttribute("data-away", "");
      setActive(index);
      await tween(300, (t) => place(mixQuad(rectQuad(big.cx, big.cy, big.w, big.h), rectQuad(mid.cx, mid.cy, mid.w, mid.h), easeInOut(t))));
      const to = cardQuad(index);
      await tween(620, (t) => place(mixQuad(rectQuad(mid.cx, mid.cy, mid.w, mid.h), to, easeInOut(t), 60)));
    }
    slot.removeAttribute("data-away");
    if (dialog.open) dialog.close();
    delete dialog.dataset.stage;
    panel.style.clipPath = "";
    flyer.style.transform = "";
    lock(false);
    slot.removeAttribute("data-extract");
    openIndex = null;
    slot.querySelector<HTMLElement>(".ca-hit")?.focus({ preventScroll: true });
    await wait(reduced ? 0 : 320);
    setActive(null);
    busy = false;
    wantClosed = false;
  };

  /* ---- History: one entry per open view ---- */
  const entryFor = (index: number) => ({ ...window.history.state, caDetail: dialogs[index].dataset.category });
  const request = (index: number) => {
    if (busy || openIndex !== null) return;
    window.history.pushState(entryFor(index), "");
    void open(index);
  };
  const leave = () => {
    if (window.history.state?.caDetail) window.history.back(); else void close();
  };

  on(window, "popstate", () => {
    const index = indexOfId(window.history.state?.caDetail);
    if (index < 0) void close(); else void open(index, true);
  });
  dialogs.forEach((dialog) => {
    on(dialog, "cancel", (event) => { event.preventDefault(); leave(); });
    on(dialog, "close", () => { if (openIndex !== null && !busy) leave(); });
    const back = dialog.querySelector<HTMLElement>(".ca-back-btn")!;
    on(back, "click", (event) => { event.preventDefault(); leave(); });
  });

  // Arriving with a view already in the history entry (Back from a case study) or in the URL.
  const fromState = indexOfId(window.history.state?.caDetail);
  const fromHash = dialogs.findIndex((d) => `#${d.id}` === window.location.hash);
  if (fromState >= 0) {
    void open(fromState, true);
  } else if (fromHash >= 0) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    window.history.pushState(entryFor(fromHash), "");
    void open(fromHash, true);
  }

  return {
    request,
    dispose() {
      listeners.forEach((off) => off());
      dialogs.forEach((dialog) => { if (dialog.open) dialog.close(); delete dialog.dataset.stage; });
      lock(false);
    },
  };
}
