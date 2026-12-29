export function mountRobotStage(scope) {
  const { listen, setTimeout, clearTimeout, requestAnimationFrame, cancelAnimationFrame, observe, animate, onDispose } = scope;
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
  onDispose(() => {
    hideSpeechBubble();
    resetGaze();
    setPinned(false);
    clearTimeout(calmTimer);
    delete stageEl.dataset.robotStageInit;
    delete stageEl.dataset.stageMood;
    stageEl.style.removeProperty('--stage-energy');
    stageEl.classList.remove('is-stage-paused');
    stageEl.querySelectorAll('[data-cosmic-stars]').forEach((layer) => layer.replaceChildren());
  });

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
  let shootingStarTimer = null;
  let shootingStarAnim = null;
  let isShootingStarActive = false;

  const shootingStarEl = stageEl.querySelector('[data-shooting-star]');
  const parallaxLayers = {
    far: stageEl.querySelector('[data-parallax-layer="far"]'),
    dust: stageEl.querySelector('[data-parallax-layer="dust"]'),
    nebula: stageEl.querySelector('[data-parallax-layer="nebula"]'),
    near: stageEl.querySelector('[data-parallax-layer="near"]'),
  };

  let lastAppliedStageTransform = '';
  let isSettled = false;
  let isPinned = false;
  const FLIGHT_MS = 700;
  let flightP = 0;
  let flightGoal = 0;
  let flightClock = 0;
  let scrollSpeed = 0;
  let lastScrollY = window.scrollY;
  let lastScrollAt = 0;
  let calmTimer = null;
  const MAX_FLIGHT_PX_PER_MS = 1.8;
  let lagging = false;
  let movedAt = 0;
  let sent = null;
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
    curPx: 0,
    curPy: 0,
    targetHeadX: 0,
    targetHeadY: 0,
    targetHeadRot: 0,
    targetEyeX: 0,
    targetEyeY: 0,
    targetPx: 0,
    targetPy: 0,
  };

  function populateCosmicStars() {
    const farLayer = stageEl.querySelector('[data-cosmic-stars="far"]');
    const nearLayer = stageEl.querySelector('[data-cosmic-stars="near"]');
    const starColors = [
      { color: '#ffffff', glow: 'rgba(180, 244, 255, 0.55)' },
      { color: '#b8f4ff', glow: 'rgba(0, 229, 255, 0.65)' },
      { color: '#cde2ff', glow: 'rgba(130, 178, 255, 0.6)' },
      { color: '#e4d6ff', glow: 'rgba(164, 128, 255, 0.5)' },
    ];

    function buildLayer(container, count, sizeMin, sizeMax, minOpacity, maxOpacity) {
      if (!container || container.childElementCount > 0) return;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < count; i += 1) {
        const star = document.createElement('span');
        star.className = 'cosmic-star';
        const palette = starColors[(i * 7) % starColors.length];
        const size = (sizeMin + ((i * 37) % 100) / 100 * (sizeMax - sizeMin)).toFixed(2);
        const left = (((i * 67 + 13) % 94) + 3).toFixed(2);
        const top = (((i * 43 + 9) % 92) + 4).toFixed(2);
        const dur = (3.4 + ((i * 29) % 34) / 10).toFixed(2);
        const delay = (-0.3 - ((i * 19) % 72) / 10).toFixed(2);
        const minOp = (minOpacity + ((i * 11) % 15) / 100).toFixed(2);
        const maxOp = (maxOpacity - ((i * 7) % 18) / 100).toFixed(2);

        star.style.left = `${left}%`;
        star.style.top = `${top}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.setProperty('--star-color', palette.color);
        star.style.setProperty('--star-glow', palette.glow);
        star.style.setProperty('--twinkle-dur', `${dur}s`);
        star.style.setProperty('--twinkle-delay', `${delay}s`);
        star.style.setProperty('--star-min', minOp);
        star.style.setProperty('--star-max', maxOp);
        frag.appendChild(star);
      }
      container.appendChild(frag);
    }

    buildLayer(farLayer, 28, 1.0, 1.8, 0.16, 0.68);
    buildLayer(nearLayer, 16, 1.6, 2.7, 0.28, 0.94);
  }

  function launchShootingStar() {
    if (
      !shootingStarEl ||
      isShootingStarActive ||
      !stageInViewport ||
      document.hidden ||
      prefersReducedMotion() ||
      typeof shootingStarEl.animate !== 'function'
    ) {
      return;
    }

    isShootingStarActive = true;
    const fromLeft = Math.random() < 0.55;
    const startX = fromLeft ? 8 + Math.random() * 48 : 44 + Math.random() * 46;
    const startY = 8 + Math.random() * 34;
    const distance = 185 + Math.random() * 145;
    const baseAngle = 22 + Math.random() * 22;
    const travelAngleDeg = fromLeft ? baseAngle : 180 - baseAngle;
    const rad = (travelAngleDeg * Math.PI) / 180;
    const dx = Math.cos(rad) * distance;
    const dy = Math.sin(rad) * distance;
    const duration = 850 + Math.random() * 620;

    shootingStarEl.style.left = `${startX.toFixed(1)}%`;
    shootingStarEl.style.top = `${startY.toFixed(1)}%`;

    const anim = animate(shootingStarEl,
      [
        { opacity: 0, transform: `translate3d(0, 0, 0) rotate(${travelAngleDeg.toFixed(1)}deg) scaleX(0.45)` },
        { opacity: 0.95, transform: `translate3d(${(dx * 0.28).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px, 0) rotate(${travelAngleDeg.toFixed(1)}deg) scaleX(1)`, offset: 0.25 },
        { opacity: 0.9, transform: `translate3d(${(dx * 0.72).toFixed(1)}px, ${(dy * 0.72).toFixed(1)}px, 0) rotate(${travelAngleDeg.toFixed(1)}deg) scaleX(1)`, offset: 0.72 },
        { opacity: 0, transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${travelAngleDeg.toFixed(1)}deg) scaleX(0.75)` },
      ],
      { duration, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    shootingStarAnim = anim;
    const finish = () => {
      if (shootingStarAnim === anim) shootingStarAnim = null;
      isShootingStarActive = false;
      syncShootingStarLifecycle(
        document.hidden ||
          document.documentElement.classList.contains('resume-modal-open') ||
          !stageInViewport
      );
    };
    anim.onfinish = finish;
    anim.oncancel = finish;
  }

  function scheduleNextShootingStar(initialDelayMs = null) {
    if (shootingStarTimer) {
      clearTimeout(shootingStarTimer);
      shootingStarTimer = null;
    }
    if (!stageInViewport || document.hidden || prefersReducedMotion()) return;
    const delay = initialDelayMs !== null ? initialDelayMs : 6000 + Math.random() * 6000;
    shootingStarTimer = setTimeout(() => {
      shootingStarTimer = null;
      launchShootingStar();
      scheduleNextShootingStar();
    }, delay);
  }

  function syncShootingStarLifecycle(paused) {
    if (paused || prefersReducedMotion() || !shootingStarEl) {
      if (shootingStarTimer) {
        clearTimeout(shootingStarTimer);
        shootingStarTimer = null;
      }
      if (shootingStarAnim) {
        shootingStarAnim.cancel();
        shootingStarAnim = null;
        isShootingStarActive = false;
      }
      return;
    }
    if (!shootingStarTimer && !isShootingStarActive) {
      scheduleNextShootingStar(2200);
    }
  }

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

  // Touch screens scroll on their own thread, so a fixed robot moved by script trails behind the panel.
  // Once landed it joins the page at the same spot and scrolls with the panel instead.
  function setPinned(pin) {
    if (!companion || pin === isPinned) return;
    isPinned = pin;
    if (!pin) {
      companion.classList.remove('is-pinned');
      companion.style.removeProperty('--ai-pin-top');
      return;
    }
    const wanted = companion.getBoundingClientRect().top;
    companion.style.setProperty('--ai-pin-top', '0px');
    companion.classList.add('is-pinned');
    companion.style.setProperty('--ai-pin-top', `${wanted - companion.getBoundingClientRect().top}px`);
  }

  // Touch screens: scrolling only decides where the robot should be. The flight itself runs on a timer,
  // so stopping or reversing a scroll never leaves it half grown. It starts once the page is nearly still,
  // so the robot never chases a panel that is being flung past.
  function noteScroll() {
    const now = performance.now();
    const y = window.scrollY;
    scrollSpeed = Math.abs(y - lastScrollY) / clamp(now - lastScrollAt, 8, 100);
    lastScrollY = y;
    lastScrollAt = now;
    clearTimeout(calmTimer);
    calmTimer = setTimeout(() => {
      scrollSpeed = 0;
      scheduleSync();
    }, 140);
  }

  function advanceFlight(scrollP) {
    // Landed, and scrolled completely out of sight: there is no flight to watch, so reappear in the corner.
    const panel = targetEl.getBoundingClientRect();
    if (isPinned && scrollP <= 0.35 && (panel.top > window.innerHeight + 80 || panel.bottom < -80)) {
      flightGoal = 0;
      flightP = 0;
      flightClock = 0;
      // Straight to the corner: an eased change from the far-off panel would sweep it across the screen.
      setPinned(false);
      launcherEl.style.transition = 'none';
      launcherEl.style.transform = '';
      lastAppliedStageTransform = 'docked';
      sent = null;
      void launcherEl.offsetWidth;
      launcherEl.style.transition = '';
      launcherEl.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 240 });
      return 0;
    }
    if (scrollSpeed < 0.35) flightGoal = scrollP >= 0.6 ? 1 : scrollP <= 0.35 ? 0 : flightGoal;
    const goal = flightGoal;
    const now = performance.now();
    const step = (flightClock ? Math.min(now - flightClock, 50) : 16) / FLIGHT_MS;
    flightP = goal > flightP ? Math.min(goal, flightP + step) : Math.max(goal, flightP - step);
    flightClock = flightP === goal ? 0 : now;
    if (flightClock) scheduleSync();
    return flightP;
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

    const outAnim = animate(bubbleEl,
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
      animate(bubbleEl,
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

    const zeroParallax = Math.abs(gazeState.curPx) < 0.01 && Math.abs(gazeState.curPy) < 0.01;
    if (parallaxLayers.far) {
      parallaxLayers.far.style.transform = zeroParallax
        ? ''
        : `translate3d(${(gazeState.curPx * 4.5).toFixed(2)}px, ${(gazeState.curPy * 3.2).toFixed(2)}px, 0)`;
    }
    if (parallaxLayers.dust) {
      parallaxLayers.dust.style.transform = zeroParallax
        ? 'rotate(-18deg)'
        : `translate3d(${(gazeState.curPx * 7.5).toFixed(2)}px, ${(gazeState.curPy * 5).toFixed(2)}px, 0) rotate(-18deg)`;
    }
    if (parallaxLayers.nebula) {
      parallaxLayers.nebula.style.transform = zeroParallax
        ? ''
        : `translate3d(${(gazeState.curPx * 10).toFixed(2)}px, ${(gazeState.curPy * 6.5).toFixed(2)}px, 0)`;
    }
    if (parallaxLayers.near) {
      parallaxLayers.near.style.transform = zeroParallax
        ? ''
        : `translate3d(${(gazeState.curPx * 13.5).toFixed(2)}px, ${(gazeState.curPy * 9).toFixed(2)}px, 0)`;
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
    gazeState.curPx = lerp(gazeState.curPx, gazeState.targetPx, 0.085);
    gazeState.curPy = lerp(gazeState.curPy, gazeState.targetPy, 0.085);

    const settledDelta =
      Math.abs(gazeState.curHeadX - gazeState.targetHeadX) +
      Math.abs(gazeState.curHeadY - gazeState.targetHeadY) +
      Math.abs(gazeState.curHeadRot - gazeState.targetHeadRot) +
      Math.abs(gazeState.curEyeX - gazeState.targetEyeX) +
      Math.abs(gazeState.curEyeY - gazeState.targetEyeY) +
      Math.abs(gazeState.curPx - gazeState.targetPx) +
      Math.abs(gazeState.curPy - gazeState.targetPy);

    if (settledDelta < 0.03) {
      gazeState.curHeadX = gazeState.targetHeadX;
      gazeState.curHeadY = gazeState.targetHeadY;
      gazeState.curHeadRot = gazeState.targetHeadRot;
      gazeState.curEyeX = gazeState.targetEyeX;
      gazeState.curEyeY = gazeState.targetEyeY;
      gazeState.curPx = gazeState.targetPx;
      gazeState.curPy = gazeState.targetPy;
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
    gazeState.targetPx = 0;
    gazeState.targetPy = 0;
    scheduleGazeStep();
  }

  function handlePointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    if (!canTrackCursor() || !contactEl) {
      if (
        gazeState.targetHeadX !== 0 ||
        gazeState.targetHeadY !== 0 ||
        gazeState.targetEyeX !== 0 ||
        gazeState.targetEyeY !== 0 ||
        gazeState.targetPx !== 0 ||
        gazeState.targetPy !== 0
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
    const headOriginY = stageRect.top + stageRect.height * 0.5;

    const normX = clamp((event.clientX - headOriginX) / Math.max(260, contactRect.width * 0.45), -1, 1);
    const normY = clamp((event.clientY - headOriginY) / Math.max(220, contactRect.height * 0.48), -1, 1);

    gazeState.targetHeadX = normX * 3.1;
    gazeState.targetHeadY = normY * 2.1;
    gazeState.targetHeadRot = normX * 5.8;

    gazeState.targetEyeX = normX * 4.3;
    gazeState.targetEyeY = normY * 2.7;

    gazeState.targetPx = -normX;
    gazeState.targetPy = -normY;
    scheduleGazeStep();
  }

  function syncIdlePauseState(stageRect, vh) {
    const modalOpen = document.documentElement.classList.contains('resume-modal-open');
    const hiddenTab = document.hidden;

    const stagePaused = hiddenTab || modalOpen || !stageInViewport;
    stageEl.classList.toggle('is-stage-paused', stagePaused);
    syncShootingStarLifecycle(stagePaused);

    if (!launcherEl) return;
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
    if (!stageRect.width || !stageRect.height) return;

    let rawP = computeScrollProgress(stageRect, vh);
    const timed = !isFinePointer() && !prefersReducedMotion();
    if (prefersReducedMotion()) {
      rawP = rawP >= 0.65 ? 1 : 0;
    } else if (timed) {
      rawP = advanceFlight(rawP);
    }

    // A landed robot has scrolled with the page since it was last placed, so note where it is before unpinning.
    if (timed && isPinned && launcherEl) {
      const drawn = launcherEl.getBoundingClientRect();
      sent = { x: drawn.left + drawn.width / 2, y: drawn.top + drawn.height / 2 };
    }

    // Decided before measuring, so the flight below always starts from where the robot really is.
    setPinned(rawP >= 0.96 && (!timed || (flightGoal === 1 && !lagging)) && !isFinePointer() && !companion.classList.contains('is-open'));

    const targetRect = targetEl.getBoundingClientRect();
    const dockRect = dockEl.getBoundingClientRect();
    if (!dockRect.width || !dockRect.height) return;

    const energy = rawP.toFixed(3);
    if (stageEl.style.getPropertyValue('--stage-energy') !== energy) stageEl.style.setProperty('--stage-energy', energy);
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
      lagging = false;
      sent = null;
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
    let targetCenterY = targetRect.top + targetRect.height / 2;
    // A panel left far behind by a fast scroll must not stretch the flight across several screens.
    if (timed && !isPinned) targetCenterY = clamp(targetCenterY, -vh * 0.2, vh * 1.2);

    const dx = targetCenterX - startCenterX;
    const dy = targetCenterY - startCenterY;

    const isMobile = window.innerWidth <= 700;
    const minStageDim = Math.min(stageRect.width, stageRect.height);
    const maxScale = isMobile ? 1.65 : 2.5;
    const fitRatio = isMobile ? 0.44 : 0.54;
    const targetScale = parseFloat(getComputedStyle(companion).getPropertyValue('--ai-flight-scale')) ||
      clamp((minStageDim * fitRatio) / dockRect.height, 1.35, maxScale);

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

    lagging = false;
    if (timed && !isPinned) {
      // Limit how far the flight may move in one frame. Worked from the positions sent so far, not from the
      // drawn robot, which may be carrying another animation such as the corner glide.
      const now = performance.now();
      const reach = MAX_FLIGHT_PX_PER_MS * clamp(now - movedAt, 8, 34);
      const fromX = sent ? sent.x : startCenterX;
      const fromY = sent ? sent.y : startCenterY;
      const gapX = startCenterX + x - fromX;
      const gapY = startCenterY + y - fromY;
      const gap = Math.hypot(gapX, gapY);
      movedAt = now;
      if (gap > reach) {
        x = fromX + (gapX * reach) / gap - startCenterX;
        y = fromY + (gapY * reach) / gap - startCenterY;
        lagging = true;
        scheduleSync();
      }
      sent = { x: startCenterX + x, y: startCenterY + y };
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

    listen(nameInput, 'focus', () => handleFieldFocus('name'));
    listen(emailInput, 'focus', () => handleFieldFocus('email'));
    listen(messageInput, 'focus', () => handleFieldFocus('message'));

    [nameInput, emailInput, messageInput].forEach((inputEl) => {
      listen(inputEl, 'blur', scheduleBlurReset);
    });

    // Debounced typing state so continuous typing gently animates without restarting per keystroke.
    listen(contactForm, 'input', (event) => {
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

    listen(sendButton, 'pointerenter', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (!isFinePointer() || isSubmitting || !isSettled) return;
      isSubmitHovered = true;
      resolveCurrentReaction();
    });

    listen(sendButton, 'pointerleave', () => {
      if (!isSubmitHovered) return;
      isSubmitHovered = false;
      resolveCurrentReaction();
    });

    listen(document, 'yb:contact-state', (event) => {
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
    populateCosmicStars();

    listen(window, 'scroll', scheduleSync, { passive: true });
    listen(window, 'scroll', noteScroll, { passive: true });
    listen(window, 'resize', () => {
      setPinned(false);
      scheduleSync();
    }, { passive: true });
    listen(window, 'hashchange', scheduleSync);
    listen(window, 'load', scheduleSync);
    listen(document, 'visibilitychange', scheduleSync);
    listen(reducedMotionQuery, 'change', scheduleSync);
    listen(finePointerQuery, 'change', () => {
      if (!isFinePointer()) resetGaze();
      scheduleSync();
    });

    if (typeof IntersectionObserver === 'function') {
      const stageVisObserver = observe(new IntersectionObserver(
        (entries) => {
          stageInViewport = Boolean(entries[0]?.isIntersecting);
          scheduleSync();
        },
        { rootMargin: '60px 0px' }
      ));
      stageVisObserver.observe(stageEl);
    }

    listen(window, 'pagehide', () => {
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      if (gazeRafId !== null) cancelAnimationFrame(gazeRafId);
      clearTimeout(waveTimer);
      clearTimeout(bubbleAutoHideTimer);
      clearTimeout(typingIdleTimer);
      clearTimeout(blurResetTimer);
      clearTimeout(resultHoldTimer);
      clearTimeout(shootingStarTimer);
      shootingStarTimer = null;
      if (shootingStarAnim) {
        shootingStarAnim.cancel();
        shootingStarAnim = null;
      }
      isShootingStarActive = false;
      scrollRafId = null;
      gazeRafId = null;
    });

    listen(window, 'pageshow', () => {
      scheduleSync();
    });

    if (window.visualViewport) {
      listen(window.visualViewport, 'resize', scheduleSync, { passive: true });
    }

    listen(document, 'pointermove', handlePointerMove, { passive: true });
    listen(contactEl, 'mouseleave', resetGaze);
    listen(document, 'mouseleave', resetGaze);

    bindFormInteractions();

    if (typeof ResizeObserver === 'function') {
      const ro = observe(new ResizeObserver(scheduleSync));
      ro.observe(stageEl);
    }

    const observeClassAndMount = () => {
      if (bindCompanionNodes()) {
        const classObserver = observe(new MutationObserver(scheduleSync));
        classObserver.observe(companion, { attributes: true, attributeFilter: ['class'] });
        scheduleSync();
        return true;
      }
      return false;
    };

    if (!observeClassAndMount()) {
      const bodyObserver = observe(new MutationObserver(() => {
        if (observeClassAndMount()) {
          bodyObserver.disconnect();
        }
      }));
      bodyObserver.observe(document.body, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    listen(document, 'DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
}
