/** Own the browser resources created by one mounted page or legacy feature. */
export function createInteractionScope() {
  const controller = new AbortController();
  const { signal } = controller;
  const timers = new Set();
  const frames = new Set();
  const observers = new Set();
  const animations = new Map();
  const cleanups = [];

  return {
    signal,
    listen(target, type, listener, options) {
      const flags = typeof options === 'boolean' ? { capture: options } : options;
      target?.addEventListener(type, listener, { ...flags, signal });
    },
    setTimeout(callback, delay) {
      if (signal.aborted) return;
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
      return timer;
    },
    clearTimeout(timer) {
      timers.delete(timer);
      window.clearTimeout(timer);
    },
    requestAnimationFrame(callback) {
      if (signal.aborted) return;
      const frame = window.requestAnimationFrame((time) => {
        frames.delete(frame);
        callback(time);
      });
      frames.add(frame);
      return frame;
    },
    cancelAnimationFrame(frame) {
      frames.delete(frame);
      window.cancelAnimationFrame(frame);
    },
    observe(observer) {
      observers.add(observer);
      return observer;
    },
    animate(target, ...options) {
      const animation = target.animate(...options);
      const release = () => {
        animation.removeEventListener('finish', release);
        animation.removeEventListener('cancel', release);
        animations.delete(animation);
      };
      animations.set(animation, release);
      animation.addEventListener('finish', release);
      animation.addEventListener('cancel', release);
      return animation;
    },
    onDispose(cleanup) {
      cleanups.push(cleanup);
    },
    dispose() {
      if (signal.aborted) return;
      controller.abort();
      timers.forEach((timer) => window.clearTimeout(timer));
      frames.forEach((frame) => window.cancelAnimationFrame(frame));
      observers.forEach((observer) => observer.disconnect());
      animations.forEach((release, animation) => {
        release();
        animation.onfinish = null;
        animation.oncancel = null;
        animation.cancel();
      });
      timers.clear();
      frames.clear();
      observers.clear();
      animations.clear();
      for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    },
  };
}
