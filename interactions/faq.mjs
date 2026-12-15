export function mountFaq(scope) {
  const { listen, setTimeout, clearTimeout, observe, animate, onDispose, signal } = scope;
  const root = document.querySelector('[data-faq-navigator]');
  if (!root) return;

  const listEl = root.querySelector('[data-faq-list]');
  const activePill = root.querySelector('[data-faq-pill]');
  const qButtons = [...root.querySelectorAll('[data-faq-index]')];
  const panels = [...root.querySelectorAll('[data-faq-panel]')];
  const diamondButtons = [...root.querySelectorAll('[data-faq-step]')];
  const railEl = root.querySelector('[data-faq-rail]');
  const counterEl = root.querySelector('[data-faq-counter]');
  const nextPreviewBtn = root.querySelector('[data-faq-next-preview]');
  const prevBtn = root.querySelector('[data-faq-prev]');
  const nextBtn = root.querySelector('[data-faq-next]');

  const total = panels.length;
  if (!total || qButtons.length !== total) return;

  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const DURATION = 440;
  const HOVER_DELAY_MS = 150;
  let activeIndex = 0;
  let hoverTimer = null;

  const fineHoverQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');
  const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function canHoverSwitch() {
    return fineHoverQuery ? fineHoverQuery.matches : true;
  }
  function clearHoverTimer() {
    if (hoverTimer) {
      clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  }
  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery?.matches);
  }

  function formatStep(index) {
    return String(index + 1).padStart(2, '0');
  }

  function getQuestionText(index) {
    return qButtons[index]?.querySelector('.faq-q-label')?.textContent?.trim() || '';
  }

  function syncActivePill() {
    if (!activePill || !listEl) return;
    const activeBtn = qButtons[activeIndex];
    if (!activeBtn) return;

    const top = activeBtn.offsetTop;
    const height = activeBtn.offsetHeight;
    activePill.style.height = `${height}px`;
    activePill.style.transform = `translate3d(0, ${top}px, 0)`;
  }

  function syncControlsState() {
    qButtons.forEach((btn, idx) => {
      const active = idx === activeIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    diamondButtons.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeIndex);
      btn.classList.toggle('is-passed', idx <= activeIndex);
      btn.setAttribute('aria-current', idx === activeIndex ? 'step' : 'false');
    });

    const progress = total > 1 ? activeIndex / (total - 1) : 0;
    railEl?.style.setProperty('--faq-progress', String(progress));

    if (prevBtn) prevBtn.disabled = activeIndex === 0;
    if (nextBtn) nextBtn.disabled = activeIndex === total - 1;

    if (nextPreviewBtn) {
      if (activeIndex < total - 1) {
        const nextText = getQuestionText(activeIndex + 1);
        nextPreviewBtn.dataset.targetIndex = String(activeIndex + 1);
        nextPreviewBtn.innerHTML = `<span class="faq-next-prefix">Next:</span> ${escapeText(nextText)}`;
      } else {
        const firstText = getQuestionText(0);
        nextPreviewBtn.dataset.targetIndex = '0';
        nextPreviewBtn.innerHTML = `<span class="faq-next-prefix">Start Over:</span> ${escapeText(firstText)}`;
      }
    }
  }

  function escapeText(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  function cancelElementAnimations(el) {
    if (!el || typeof el.getAnimations !== 'function') return;
    for (const anim of el.getAnimations()) {
      anim.cancel();
    }
  }

  function animateCounter(nextIndex, direction) {
    if (!counterEl) return;
    const nextLabel = formatStep(nextIndex);
    cancelElementAnimations(counterEl);

    if (prefersReducedMotion() || typeof counterEl.animate !== 'function') {
      counterEl.textContent = nextLabel;
      return;
    }

    const outY = direction >= 0 ? '-65%' : '65%';
    const inY = direction >= 0 ? '65%' : '-65%';

    const outAnim = animate(counterEl,
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        { opacity: 0, transform: `translate3d(0, ${outY}, 0)` },
      ],
      { duration: 180, easing: EASE }
    );

    outAnim.onfinish = () => {
      if (activeIndex !== nextIndex) return;
      counterEl.textContent = nextLabel;
      animate(counterEl,
        [
          { opacity: 0, transform: `translate3d(0, ${inY}, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 240, easing: EASE }
      );
    };
  }

  function setPanelVisibilityImmediate(nextIndex) {
    panels.forEach((panel, idx) => {
      cancelElementAnimations(panel);
      const isTarget = idx === nextIndex;
      panel.classList.toggle('is-active', isTarget);
      panel.style.opacity = isTarget ? '1' : '0';
      panel.style.visibility = isTarget ? 'visible' : 'hidden';
      panel.style.transform = 'translate3d(0, 0, 0)';
      panel.setAttribute('aria-hidden', isTarget ? 'false' : 'true');
    });
  }

  function switchQuestion(nextIndex, { focusButton = false } = {}) {
    clearHoverTimer();
    if (nextIndex < 0 || nextIndex >= total || nextIndex === activeIndex) return;

    const prevIndex = activeIndex;
    const direction = nextIndex > prevIndex ? 1 : -1;
    activeIndex = nextIndex;

    syncControlsState();
    syncActivePill();
    animateCounter(nextIndex, direction);

    const prevPanel = panels[prevIndex];
    const nextPanel = panels[nextIndex];

    // Reset all unrelated panels cleanly so rapid clicking never leaves ghosts behind.
    panels.forEach((panel, idx) => {
      cancelElementAnimations(panel);
      if (idx !== prevIndex && idx !== nextIndex) {
        panel.classList.remove('is-active');
        panel.style.opacity = '0';
        panel.style.visibility = 'hidden';
        panel.style.transform = 'translate3d(0, 0, 0)';
        panel.setAttribute('aria-hidden', 'true');
      }
    });

    if (prefersReducedMotion() || typeof nextPanel.animate !== 'function') {
      setPanelVisibilityImmediate(nextIndex);
    } else {
      const exitY = direction > 0 ? '-14px' : '14px';
      const enterY = direction > 0 ? '16px' : '-16px';

      if (prevPanel) {
        prevPanel.classList.remove('is-active');
        prevPanel.setAttribute('aria-hidden', 'true');
        prevPanel.style.visibility = 'visible';
        const outAnim = animate(prevPanel,
          [
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
            { opacity: 0, transform: `translate3d(0, ${exitY}, 0)` },
          ],
          { duration: Math.round(DURATION * 0.55), easing: EASE, fill: 'forwards' }
        );
        outAnim.onfinish = () => {
          if (activeIndex !== prevIndex) {
            prevPanel.style.opacity = '0';
            prevPanel.style.visibility = 'hidden';
            prevPanel.style.transform = 'translate3d(0, 0, 0)';
          }
          outAnim.cancel();
        };
      }

      nextPanel.classList.add('is-active');
      nextPanel.setAttribute('aria-hidden', 'false');
      nextPanel.style.visibility = 'visible';
      nextPanel.style.opacity = '0';
      const inAnim = animate(nextPanel,
        [
          { opacity: 0, transform: `translate3d(0, ${enterY}, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: DURATION, easing: EASE, fill: 'forwards' }
      );
      inAnim.onfinish = () => {
        if (activeIndex === nextIndex) {
          nextPanel.style.opacity = '1';
          nextPanel.style.visibility = 'visible';
          nextPanel.style.transform = 'translate3d(0, 0, 0)';
        }
        inAnim.cancel();
      };
    }

    if (focusButton) {
      qButtons[nextIndex]?.focus({ preventScroll: true });
    }
  }

  qButtons.forEach((btn, idx) => {
    listen(btn, 'click', () => switchQuestion(idx));
    listen(btn, 'pointerenter', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (!canHoverSwitch()) return;
      clearHoverTimer();
      if (idx === activeIndex) return;
      hoverTimer = setTimeout(() => {
        hoverTimer = null;
        switchQuestion(idx);
      }, HOVER_DELAY_MS);
    });
    listen(btn, 'pointerleave', clearHoverTimer);
  });

  listen(listEl, 'pointerleave', clearHoverTimer);

  diamondButtons.forEach((btn, idx) => {
    listen(btn, 'click', () => switchQuestion(idx));
  });

  listen(prevBtn, 'click', () => {
    switchQuestion(activeIndex - 1);
  });

  listen(nextBtn, 'click', () => {
    switchQuestion(activeIndex + 1);
  });

  listen(nextPreviewBtn, 'click', () => {
    const target = Number.parseInt(nextPreviewBtn.dataset.targetIndex || '', 10);
    if (Number.isInteger(target)) {
      switchQuestion(target);
    }
  });

  listen(root, 'keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (activeIndex < total - 1) switchQuestion(activeIndex + 1, { focusButton: true });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (activeIndex > 0) switchQuestion(activeIndex - 1, { focusButton: true });
    } else if (event.key === 'Home') {
      event.preventDefault();
      switchQuestion(0, { focusButton: true });
    } else if (event.key === 'End') {
      event.preventDefault();
      switchQuestion(total - 1, { focusButton: true });
    }
  });

  if (typeof ResizeObserver === 'function' && listEl) {
    const observer = observe(new ResizeObserver(() => syncActivePill()));
    observer.observe(listEl);
  }
  listen(window, 'resize', syncActivePill);
  document.fonts?.ready?.then(() => { if (!signal.aborted) syncActivePill(); });

  const reset = () => {
    activeIndex = 0;
    setPanelVisibilityImmediate(0);
    syncControlsState();
    if (counterEl) counterEl.textContent = formatStep(0);
    syncActivePill();
  };
  reset();
  onDispose(reset);
}
