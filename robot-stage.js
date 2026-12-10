(() => {
  const stageEl = document.querySelector('[data-robot-stage]');
  const targetEl = document.querySelector('[data-robot-stage-target]');
  const contactEl = document.querySelector('.contact');
  const bubbleEl = document.querySelector('[data-stage-welcome]');
  const bubbleTextEl = bubbleEl?.querySelector('p');
  const contactForm = document.querySelector('.contact-form');
  const nameInput = document.querySelector('#name');
  const emailInput = document.querySelector('#email');
  const messageInput = document.querySelector('#message');
  const sendButton = contactForm?.querySelector('.send-button');

  if (!stageEl || !targetEl || stageEl.dataset.robotStageInit === '1') return;
  stageEl.dataset.robotStageInit = '1';

  const WELCOME_MESSAGE = "Hey! 👋 Have a project in mind? Let's create something amazing together.";
  const FIELD_REACTIONS = {
    name: { mood: 'friendly', message: 'Nice to meet you! 😊' },
    email: { mood: 'connected', message: "Let's stay connected!" },
    message: { mood: 'listening', message: "I'm listening. Tell me more!" },
  };

  const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');

  let companion = null;
  let dockEl = null;
  let launcherEl = null;
  let headGroupEl = null;
  let eyesGazeEl = null;

  let scrollRafId = null;
  let gazeRafId = null;
  let waveTimer = null;
  let bubbleAutoHideTimer = null;
  let typingIdleTimer = null;
  let blurResetTimer = null;
  let resultHoldTimer = null;

  let lastAppliedStageTransform = '';
  let isSettled = false;
  let hasWelcomedThisArrival = false;
  let stageInViewport = true;
  let currentBubbleText = '';
  let bubbleSeq = 0;
  let focusedFieldName = '';
  let isSubmitting = false;
  let isSubmitHovered = false;
  let resultMoodLock = '';

  const gazeState = {
    curHeadX: 0,
    curHeadY: 0,
    curHeadRot: 0,
    curEyeX: 0,
    curEyeY: 0,
    targetHeadX: 0,
    targetHeadY: 0,
    targetHeadRot: 0,
    targetEyeX: 0,
    targetEyeY: 0,
  };

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery?.matches);
  }

  function isFinePointer() {
    return finePointerQuery ? finePointerQuery.matches : true;
  }

  function canTrackCursor() {
    const isChatOpen = Boolean(companion?.classList.contains('is-open'));
    return isSettled && isFinePointer() && !prefersReducedMotion() && !isChatOpen && !isSubmitting;
  }

  function bindCompanionNodes() {
    companion = document.querySelector('.ai-companion');
    if (!companion) return false;
    dockEl = companion.querySelector('.ai-dock');
    launcherEl = companion.querySelector('.ai-launcher');
    headGroupEl = companion.querySelector('.ai-robot-head');
    eyesGazeEl = companion.querySelector('.ai-robot-eyes-gaze');
    return Boolean(dockEl && launcherEl);
  }

  function setStageMood(mood) {
    const nextMood = mood || 'idle';
    stageEl.dataset.stageMood = nextMood;
    if (companion) {
      companion.dataset.stageMood = nextMood;
    }
  }

  function cancelBubbleAnimations() {
    if (!bubbleEl || typeof bubbleEl.getAnimations !== 'function') return;
    for (const anim of bubbleEl.getAnimations()) {
      anim.cancel();
    }
  }

  function hideSpeechBubble() {
    bubbleSeq += 1;
    currentBubbleText = '';
    if (bubbleAutoHideTimer) {
      clearTimeout(bubbleAutoHideTimer);
      bubbleAutoHideTimer = null;
    }
    cancelBubbleAnimations();
    if (bubbleEl) {
      bubbleEl.classList.remove('is-visible');
      bubbleEl.setAttribute('aria-hidden', 'true');
    }
  }

  function showSpeechBubble(text, { autoHideMs = 0 } = {}) {
    if (!bubbleEl || !bubbleTextEl || !text || companion?.classList.contains('is-open')) return;

    if (bubbleAutoHideTimer) {
      clearTimeout(bubbleAutoHideTimer);
      bubbleAutoHideTimer = null;
    }

    const scheduleAutoHide = () => {
      if (autoHideMs > 0) {
        bubbleAutoHideTimer = setTimeout(() => {
          bubbleAutoHideTimer = null;
          hideSpeechBubble();
        }, autoHideMs);
      }
    };

    const wasVisible = bubbleEl.classList.contains('is-visible');
    if (wasVisible && currentBubbleText === text) {
      scheduleAutoHide();
      return;
    }

    const seq = ++bubbleSeq;
    currentBubbleText = text;
    cancelBubbleAnimations();

    if (prefersReducedMotion() || typeof bubbleEl.animate !== 'function' || !wasVisible) {
      bubbleTextEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      bubbleEl.setAttribute('aria-hidden', 'false');
      scheduleAutoHide();
      return;
    }

    const outAnim = bubbleEl.animate(
      [
        { opacity: 1, transform: 'translate3d(-50%, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(-50%, -6px, 0) scale(0.96)' },
      ],
      { duration: 150, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    outAnim.onfinish = () => {
      if (seq !== bubbleSeq) return;
      bubbleTextEl.textContent = text;
      bubbleEl.classList.add('is-visible');
      bubbleEl.setAttribute('aria-hidden', 'false');
      bubbleEl.animate(
        [
          { opacity: 0, transform: 'translate3d(-50%, 8px, 0) scale(0.94)' },
          { opacity: 1, transform: 'translate3d(-50%, 0, 0) scale(1)' },
        ],
        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      scheduleAutoHide();
    };
  }

  function triggerWelcomeSequence() {
    if (companion?.classList.contains('is-open')) return;
    setStageMood('idle');
    showSpeechBubble(WELCOME_MESSAGE, { autoHideMs: 6200 });

    if (launcherEl && !prefersReducedMotion()) {
      launcherEl.classList.remove('is-stage-waving');
      void launcherEl.offsetWidth;
      launcherEl.classList.add('is-stage-waving');
      if (waveTimer) clearTimeout(waveTimer);
      waveTimer = setTimeout(() => {
        waveTimer = null;
        launcherEl?.classList.remove('is-stage-waving');
      }, 1450);
    }
  }

  function resolveCurrentReaction() {
    if (!isSettled || companion?.classList.contains('is-open')) {
      setStageMood('idle');
      return;
    }

    if (isSubmitting) {
      setStageMood('submitting');
      return;
    }

    if (resultMoodLock) {
      setStageMood(resultMoodLock);
      return;
    }

    if (isSubmitHovered) {
      setStageMood('excited');
      return;
    }

    const fieldCfg = FIELD_REACTIONS[focusedFieldName];
    if (fieldCfg) {
      setStageMood(fieldCfg.mood);
      return;
    }

    setStageMood('idle');
  }

  function applyGazeTransforms() {
    if (headGroupEl) {
      const zeroHead =
        Math.abs(gazeState.curHeadX) < 0.01 &&
        Math.abs(gazeState.curHeadY) < 0.01 &&
        Math.abs(gazeState.curHeadRot) < 0.02;
      headGroupEl.style.transform = zeroHead
        ? ''
        : `translate3d(${gazeState.curHeadX.toFixed(2)}px, ${gazeState.curHeadY.toFixed(2)}px, 0) rotate(${gazeState.curHeadRot.toFixed(2)}deg)`;
    }
    if (eyesGazeEl) {
      const zeroEyes =
        Math.abs(gazeState.curEyeX) < 0.01 && Math.abs(gazeState.curEyeY) < 0.01;
      eyesGazeEl.style.transform = zeroEyes
        ? ''
        : `translate3d(${gazeState.curEyeX.toFixed(2)}px, ${gazeState.curEyeY.toFixed(2)}px, 0)`;
    }
  }

  function stepGaze() {
    gazeRafId = null;
    const ease = 0.12;

    gazeState.curHeadX = lerp(gazeState.curHeadX, gazeState.targetHeadX, ease);
    gazeState.curHeadY = lerp(gazeState.curHeadY, gazeState.targetHeadY, ease);
    gazeState.curHeadRot = lerp(gazeState.curHeadRot, gazeState.targetHeadRot, ease);
    gazeState.curEyeX = lerp(gazeState.curEyeX, gazeState.targetEyeX, ease * 1.15);
    gazeState.curEyeY = lerp(gazeState.curEyeY, gazeState.targetEyeY, ease * 1.15);

    const settledDelta =
      Math.abs(gazeState.curHeadX - gazeState.targetHeadX) +
      Math.abs(gazeState.curHeadY - gazeState.targetHeadY) +
      Math.abs(gazeState.curHeadRot - gazeState.targetHeadRot) +
      Math.abs(gazeState.curEyeX - gazeState.targetEyeX) +
      Math.abs(gazeState.curEyeY - gazeState.targetEyeY);

    if (settledDelta < 0.03) {
      gazeState.curHeadX = gazeState.targetHeadX;
      gazeState.curHeadY = gazeState.targetHeadY;
      gazeState.curHeadRot = gazeState.targetHeadRot;
      gazeState.curEyeX = gazeState.targetEyeX;
      gazeState.curEyeY = gazeState.targetEyeY;
      applyGazeTransforms();
      return;
    }

    applyGazeTransforms();
    gazeRafId = requestAnimationFrame(stepGaze);
  }

  function scheduleGazeStep() {
    if (gazeRafId !== null) return;
    gazeRafId = requestAnimationFrame(stepGaze);
  }

  function resetGaze() {
    gazeState.targetHeadX = 0;
    gazeState.targetHeadY = 0;
    gazeState.targetHeadRot = 0;
    gazeState.targetEyeX = 0;
    gazeState.targetEyeY = 0;
    scheduleGazeStep();
  }

  function handlePointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    if (!canTrackCursor() || !contactEl) {
      if (
        gazeState.targetHeadX !== 0 ||
        gazeState.targetHeadY !== 0 ||
        gazeState.targetEyeX !== 0 ||
        gazeState.targetEyeY !== 0
      ) {
        resetGaze();
      }
      return;
    }

    const contactRect = contactEl.getBoundingClientRect();
    const insideContact =
      event.clientX >= contactRect.left &&
      event.clientX <= contactRect.right &&
      event.clientY >= contactRect.top &&
      event.clientY <= contactRect.bottom;

    if (!insideContact) {
      resetGaze();
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const headOriginX = stageRect.left + stageRect.width * 0.5;
    const headOriginY = stageRect.top + stageRect.height * 0.44;

    const normX = clamp((event.clientX - headOriginX) / Math.max(260, contactRect.width * 0.45), -1, 1);
    const normY = clamp((event.clientY - headOriginY) / Math.max(220, contactRect.height * 0.48), -1, 1);

    gazeState.targetHeadX = normX * 3.1;
    gazeState.targetHeadY = normY * 2.1;
    gazeState.targetHeadRot = normX * 5.8;

    gazeState.targetEyeX = normX * 4.3;
    gazeState.targetEyeY = normY * 2.7;
    scheduleGazeStep();
  }

  function syncIdlePauseState(stageRect, vh) {
    if (!launcherEl) return;
    const modalOpen = document.documentElement.classList.contains('resume-modal-open');
    const hiddenTab = document.hidden;
    const launcherRect = launcherEl.getBoundingClientRect();
    const offscreen =
      launcherRect.bottom < -40 ||
      launcherRect.top > vh + 40 ||
      (!stageInViewport && isSettled && stageRect.bottom < -40);
    const shouldPause = hiddenTab || modalOpen || offscreen;
    launcherEl.classList.toggle('is-idle-paused', shouldPause);
  }

  function computeScrollProgress(stageRect, vh) {
    if (window.innerWidth <= 700 && isSettled && contactForm?.contains(document.activeElement)) {
      return 1;
    }

    const scrollY = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    const stageDocTop = stageRect.top + scrollY;
    const stageDocCenter = stageDocTop + stageRect.height / 2;

    let endY = stageDocCenter - vh * 0.52;
    let startY = stageDocTop - vh * 0.94;

    const minSpan = Math.max(200, vh * 0.42);
    endY = Math.min(endY, Math.max(vh * 0.25, maxScroll - 6));
    if (endY - startY < minSpan) {
      startY = Math.max(0, endY - minSpan);
    }

    if (endY <= startY) {
      return stageRect.top <= vh * 0.65 ? 1 : 0;
    }

    return clamp((scrollY - startY) / (endY - startY), 0, 1);
  }

  function updateRobotTransform() {
    scrollRafId = null;
    if (!bindCompanionNodes()) return;

    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const stageRect = stageEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    const dockRect = dockEl.getBoundingClientRect();

    if (!dockRect.width || !dockRect.height || !stageRect.width || !stageRect.height) return;

    let rawP = computeScrollProgress(stageRect, vh);
    if (prefersReducedMotion()) {
      rawP = rawP >= 0.65 ? 1 : 0;
    }

    stageEl.style.setProperty('--stage-energy', rawP.toFixed(3));
    const wasSettled = isSettled;
    isSettled = rawP >= 0.96;

    companion.classList.toggle('is-stage-active', rawP > 0.08);
    companion.classList.toggle('is-stage-settled', isSettled);

    // Reset welcome lock when user leaves Contact stage so returning triggers it once per arrival.
    if (rawP < 0.55) {
      hasWelcomedThisArrival = false;
      focusedFieldName = '';
      isSubmitHovered = false;
      resultMoodLock = '';
      companion.classList.remove('is-stage-typing');
      launcherEl.classList.remove('is-stage-waving');
      hideSpeechBubble();
      setStageMood('idle');
    }

    if (!isSettled && wasSettled) {
      resetGaze();
      setStageMood('idle');
    }

    if (isSettled && !hasWelcomedThisArrival) {
      hasWelcomedThisArrival = true;
      if (!focusedFieldName && !isSubmitting && !resultMoodLock) {
        triggerWelcomeSequence();
      }
    }

    const isOpen = companion.classList.contains('is-open');
    if (isOpen) {
      hideSpeechBubble();
      resetGaze();
      setStageMood('idle');
    } else if (isSettled) {
      resolveCurrentReaction();
    }

    if (rawP <= 0.001) {
      launcherEl.classList.remove('is-scroll-moving');
      if (lastAppliedStageTransform !== 'docked') {
        launcherEl.style.transform = '';
        lastAppliedStageTransform = 'docked';
      }
      syncIdlePauseState(stageRect, vh);
      return;
    }

    launcherEl.classList.add('is-scroll-moving');

    const startCenterX = dockRect.left + dockRect.width / 2;
    const startCenterY = dockRect.top + dockRect.height / 2;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;

    const dx = targetCenterX - startCenterX;
    const dy = targetCenterY - startCenterY;

    const isMobile = window.innerWidth <= 700;
    const minStageDim = Math.min(stageRect.width, stageRect.height);
    const maxScale = isMobile ? 1.65 : 2.5;
    const fitRatio = isMobile ? 0.44 : 0.54;
    const targetScale = clamp((minStageDim * fitRatio) / dockRect.height, 1.35, maxScale);

    const t = easeInOutCubic(rawP);
    const scaleT = easeInOutQuad(rawP);

    let x;
    let y;
    let tilt;

    if (prefersReducedMotion()) {
      x = dx;
      y = dy;
      tilt = 0;
    } else {
      const ctrlX = dx * 0.34;
      const ctrlY = Math.min(0, dy) - clamp(Math.abs(dx) * 0.14, 42, 115);
      const omt = 1 - t;
      x = 2 * omt * t * ctrlX + t * t * dx;
      y = 2 * omt * t * ctrlY + t * t * dy;

      const arc = Math.sin(rawP * Math.PI);
      const leanDir = dx < 0 ? -1 : 1;
      tilt = leanDir * 3.5 * arc;
    }

    const baseScale = 1 + (targetScale - 1) * scaleT;
    const openBoost = isOpen ? 1.04 : 1;
    const finalScale = baseScale * openBoost;

    const transformValue = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${finalScale.toFixed(4)}) rotate(${tilt.toFixed(2)}deg)`;
    if (transformValue !== lastAppliedStageTransform) {
      launcherEl.style.transform = transformValue;
      lastAppliedStageTransform = transformValue;
    }
    syncIdlePauseState(stageRect, vh);
  }

  function scheduleSync() {
    if (scrollRafId !== null) return;
    scrollRafId = requestAnimationFrame(updateRobotTransform);
  }

  function bindFormInteractions() {
    if (!contactForm) return;

    const handleFieldFocus = (fieldName) => {
      if (blurResetTimer) {
        clearTimeout(blurResetTimer);
        blurResetTimer = null;
      }
      if (resultMoodLock) {
        if (resultHoldTimer) {
          clearTimeout(resultHoldTimer);
          resultHoldTimer = null;
        }
        resultMoodLock = '';
      }
      focusedFieldName = fieldName;
      if (!isSettled || isSubmitting) return;
      const cfg = FIELD_REACTIONS[fieldName];
      if (!cfg) return;
      resolveCurrentReaction();
      showSpeechBubble(cfg.message);
    };

    const scheduleBlurReset = () => {
      if (blurResetTimer) clearTimeout(blurResetTimer);
      blurResetTimer = setTimeout(() => {
        blurResetTimer = null;
        const active = document.activeElement;
        if (active && contactForm.contains(active) && (active === nameInput || active === emailInput || active === messageInput)) {
          return;
        }
        focusedFieldName = '';
        companion?.classList.remove('is-stage-typing');
        if (!isSubmitting && !resultMoodLock) {
          resolveCurrentReaction();
          if (!isSubmitHovered && isSettled) {
            hideSpeechBubble();
          }
        }
      }, 180);
    };

    nameInput?.addEventListener('focus', () => handleFieldFocus('name'));
    emailInput?.addEventListener('focus', () => handleFieldFocus('email'));
    messageInput?.addEventListener('focus', () => handleFieldFocus('message'));

    [nameInput, emailInput, messageInput].forEach((inputEl) => {
      inputEl?.addEventListener('blur', scheduleBlurReset);
    });

    // Debounced typing state so continuous typing gently animates without restarting per keystroke.
    contactForm.addEventListener('input', (event) => {
      const target = event.target;
      if (target !== nameInput && target !== emailInput && target !== messageInput) return;

      if (resultMoodLock) {
        resultMoodLock = '';
        if (resultHoldTimer) {
          clearTimeout(resultHoldTimer);
          resultHoldTimer = null;
        }
      }

      if (!isSettled || isSubmitting) return;
      if (!companion?.classList.contains('is-stage-typing')) {
        companion?.classList.add('is-stage-typing');
      }
      setStageMood('listening');

      if (typingIdleTimer) clearTimeout(typingIdleTimer);
      typingIdleTimer = setTimeout(() => {
        typingIdleTimer = null;
        companion?.classList.remove('is-stage-typing');
        resolveCurrentReaction();
      }, 1100);
    });

    sendButton?.addEventListener('pointerenter', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (!isFinePointer() || isSubmitting || !isSettled) return;
      isSubmitHovered = true;
      resolveCurrentReaction();
    });

    sendButton?.addEventListener('pointerleave', () => {
      if (!isSubmitHovered) return;
      isSubmitHovered = false;
      resolveCurrentReaction();
    });

    document.addEventListener('yb:contact-state', (event) => {
      const state = event.detail?.state;
      if (!state) return;

      if (resultHoldTimer) {
        clearTimeout(resultHoldTimer);
        resultHoldTimer = null;
      }

      if (state === 'submitting') {
        isSubmitting = true;
        resultMoodLock = '';
        companion?.classList.remove('is-stage-typing');
        resetGaze();
        resolveCurrentReaction();
        showSpeechBubble('Sending your message...');
        return;
      }

      isSubmitting = false;

      if (state === 'success') {
        focusedFieldName = '';
        isSubmitHovered = false;
        resultMoodLock = 'success';
        if (isSettled) {
          resolveCurrentReaction();
          showSpeechBubble('Thank you! Yash will get back to you soon.', { autoHideMs: 6500 });
        }
        resultHoldTimer = setTimeout(() => {
          resultHoldTimer = null;
          resultMoodLock = '';
          resolveCurrentReaction();
        }, 6500);
        return;
      }

      if (state === 'error') {
        resultMoodLock = 'error';
        if (isSettled) {
          resolveCurrentReaction();
          showSpeechBubble("Oops! Something went wrong. Let's try again.", { autoHideMs: 6500 });
        }
        resultHoldTimer = setTimeout(() => {
          resultHoldTimer = null;
          resultMoodLock = '';
          resolveCurrentReaction();
        }, 6500);
      }
    });
  }

  function init() {
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('hashchange', scheduleSync);
    window.addEventListener('load', scheduleSync);
    document.addEventListener('visibilitychange', scheduleSync);
    reducedMotionQuery?.addEventListener?.('change', scheduleSync);
    finePointerQuery?.addEventListener?.('change', () => {
      if (!isFinePointer()) resetGaze();
      scheduleSync();
    });

    if (typeof IntersectionObserver === 'function') {
      const stageVisObserver = new IntersectionObserver(
        (entries) => {
          stageInViewport = Boolean(entries[0]?.isIntersecting);
          scheduleSync();
        },
        { rootMargin: '60px 0px' }
      );
      stageVisObserver.observe(stageEl);
    }

    window.addEventListener('pagehide', () => {
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      if (gazeRafId !== null) cancelAnimationFrame(gazeRafId);
      clearTimeout(waveTimer);
      clearTimeout(bubbleAutoHideTimer);
      clearTimeout(typingIdleTimer);
      clearTimeout(blurResetTimer);
      clearTimeout(resultHoldTimer);
      scrollRafId = null;
      gazeRafId = null;
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', scheduleSync, { passive: true });
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    contactEl?.addEventListener('mouseleave', resetGaze);
    document.addEventListener('mouseleave', resetGaze);

    bindFormInteractions();

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(scheduleSync);
      ro.observe(stageEl);
    }

    const observeClassAndMount = () => {
      if (bindCompanionNodes()) {
        const classObserver = new MutationObserver(scheduleSync);
        classObserver.observe(companion, { attributes: true, attributeFilter: ['class'] });
        scheduleSync();
        return true;
      }
      return false;
    };

    if (!observeClassAndMount()) {
      const bodyObserver = new MutationObserver(() => {
        if (observeClassAndMount()) {
          bodyObserver.disconnect();
        }
      });
      bodyObserver.observe(document.body, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
