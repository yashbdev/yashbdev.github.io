import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createInteractionScope } from '../interactions/scope.mjs';

test('dispose clears pending work and removes event listeners exactly once', (t) => {
  const timers = new Map();
  const frames = new Map();
  const completed = [];
  globalThis.window = {
    setTimeout(callback) { timers.set(1, callback); return 1; },
    clearTimeout(id) { timers.delete(id); },
    requestAnimationFrame(callback) { frames.set(2, callback); return 2; },
    cancelAnimationFrame(id) { frames.delete(id); },
  };
  t.after(() => { delete globalThis.window; });

  const scope = createInteractionScope();
  const target = new EventTarget();
  scope.listen(target, 'change', () => completed.push('first event'), true);
  target.dispatchEvent(new Event('change'));
  scope.setTimeout(() => completed.push('timer'), 10);
  scope.requestAnimationFrame(() => completed.push('frame'));
  scope.observe({ disconnect: () => completed.push('observer') });

  const animation = Object.assign(new EventTarget(), {
    onfinish: () => completed.push('finish'),
    oncancel: () => completed.push('cancel handler'),
    cancel: () => completed.push('animation'),
  });
  scope.animate({ animate: () => animation });
  const finished = Object.assign(new EventTarget(), {
    cancel: () => completed.push('completed animation cancelled'),
  });
  scope.animate({ animate: () => finished });
  finished.dispatchEvent(new Event('finish'));
  scope.onDispose(() => completed.push('first cleanup'));
  scope.onDispose(() => completed.push('last cleanup'));
  scope.dispose();
  scope.dispose();
  target.dispatchEvent(new Event('change'));

  assert.equal(scope.signal.aborted, true);
  assert.equal(timers.size, 0);
  assert.equal(frames.size, 0);
  assert.equal(animation.onfinish, null);
  assert.equal(animation.oncancel, null);
  assert.deepEqual(completed, ['first event', 'observer', 'animation', 'last cleanup', 'first cleanup']);

  const remount = createInteractionScope();
  remount.listen(target, 'change', () => completed.push('remounted event'));
  target.dispatchEvent(new Event('change'));
  remount.dispose();
  assert.equal(completed.filter((entry) => entry === 'remounted event').length, 1);
});
