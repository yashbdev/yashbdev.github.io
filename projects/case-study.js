(async () => {
  const SCROLL_KEY = 'yb_portfolio_scroll';
  const RETURN_KEY = 'yb_return_from_case_study';

  const root = document.querySelector('[data-case-study]');
  if (!root) return;

  const slug = root.dataset.caseStudy;
  const project = window.PORTFOLIO_CASE_STUDIES?.[slug];
  if (!project) return;

  let defaultModalImage;
  let defaultModalAlt;
  let defaultModalLabel;
  if (root.hasAttribute('data-static-case-study')) {
    const previewImage = root.querySelector('[data-modal-image]');
    defaultModalImage = previewImage.getAttribute('src');
    defaultModalAlt = previewImage.alt;
    defaultModalLabel = project.layout === 'branding' ? 'Brand Applications' : 'Final Design';
  } else {
    const { caseStudyPreview, renderCaseStudy } = await import('./case-study-render.mjs');
    ({ defaultModalImage, defaultModalAlt, defaultModalLabel } = caseStudyPreview(project));
    root.innerHTML = renderCaseStudy(project);
  }

  // Smooth entry transition
  requestAnimationFrame(() => {
    document.documentElement.classList.remove('is-entering');
  });

  // Scroll-reveal animation
  const reveals = root.querySelectorAll('.cs-reveal');
  if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-revealed'));
  }

  // Inline zoom controls (when final-stage section exists)
  const finalStage = root.querySelector('[data-final-stage]');
  const finalImg = root.querySelector('[data-final-image]');
  const inlineLabel = root.querySelector('[data-inline-zoom-label]');
  const inlineOutBtn = root.querySelector('[data-inline-zoom="out"]');
  const inlineInBtn = root.querySelector('[data-inline-zoom="in"]');
  let inlineScale = 100;
  let isPanning = false;
  let panMoved = false;
  let panStartX = 0;
  let panStartY = 0;
  let panScrollLeft = 0;
  let panScrollTop = 0;

  if (finalStage && finalImg) {
    const applyInlineZoom = (next) => {
      inlineScale = Math.min(250, Math.max(100, next));
      finalImg.style.width = `${inlineScale}%`;
      finalStage.classList.toggle('is-zoomed', inlineScale > 100);
      inlineLabel.textContent = `${inlineScale}%`;
      inlineOutBtn.disabled = inlineScale <= 100;
      inlineInBtn.disabled = inlineScale >= 250;
      if (inlineScale === 100) {
        finalStage.scrollTo({ top: 0, left: 0 });
      }
    };

    applyInlineZoom(100);

    finalStage.addEventListener('pointerdown', (event) => {
      if (inlineScale <= 100 || event.button !== 0) return;
      isPanning = true;
      panMoved = false;
      panStartX = event.clientX;
      panStartY = event.clientY;
      panScrollLeft = finalStage.scrollLeft;
      panScrollTop = finalStage.scrollTop;
    });

    window.addEventListener('pointermove', (event) => {
      if (!isPanning) return;
      const dx = event.clientX - panStartX;
      const dy = event.clientY - panStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panMoved = true;
      finalStage.scrollLeft = panScrollLeft - dx;
      finalStage.scrollTop = panScrollTop - dy;
    });

    window.addEventListener('pointerup', () => {
      isPanning = false;
    });

    root.querySelectorAll('[data-inline-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.inlineZoom;
        if (action === 'in') applyInlineZoom(inlineScale + 25);
        else if (action === 'out') applyInlineZoom(inlineScale - 25);
        else applyInlineZoom(100);
      });
    });
  }

  // Fullscreen lightbox & zoom
  const lightbox = root.querySelector('[data-lightbox]');
  const modalImg = root.querySelector('[data-modal-image]');
  const modalTitle = root.querySelector('[data-modal-title]');
  const modalLabel = root.querySelector('[data-modal-zoom-label]');
  const modalOutBtn = root.querySelector('[data-modal-zoom="out"]');
  const modalInBtn = root.querySelector('[data-modal-zoom="in"]');
  const openFsBtn = root.querySelector('[data-open-fullscreen]');
  const closeFsBtn = root.querySelector('[data-close-fullscreen]');
  let modalScale = 100;
  const maxModalScale = project.title === 'FYLEMYSTYLE' ? 400 : 250;

  function getModalBaseWidth() {
    const ratio =
      modalImg.naturalWidth && modalImg.naturalHeight
        ? modalImg.naturalWidth / modalImg.naturalHeight
        : 16 / 9;
    const maxByWidth = Math.min(window.innerWidth * 0.92, 1340);
    const maxByHeight = Math.max(240, window.innerHeight - 130) * ratio;
    return Math.round(Math.min(maxByWidth, maxByHeight));
  }

  function applyModalZoom(next) {
    modalScale = Math.min(maxModalScale, Math.max(100, next));
    const baseWidth = getModalBaseWidth();
    modalImg.style.width = `${Math.round(baseWidth * (modalScale / 100))}px`;
    modalLabel.textContent = `${modalScale}%`;
    modalOutBtn.disabled = modalScale <= 100;
    modalInBtn.disabled = modalScale >= maxModalScale;
  }

  function openLightbox(customSrc = null, customAlt = null, customTitle = null) {
    if (typeof lightbox.showModal !== 'function') return;
    if (customSrc) modalImg.src = customSrc;
    else modalImg.src = defaultModalImage;
    modalImg.alt = customAlt || defaultModalAlt;
    if (modalTitle) {
      modalTitle.textContent = `${project.title} · ${customTitle || defaultModalLabel}`;
    }
    lightbox.showModal();
    if (modalImg.complete) {
      applyModalZoom(100);
    } else {
      applyModalZoom(100);
      modalImg.addEventListener('load', () => applyModalZoom(100), { once: true });
    }
  }

  if (openFsBtn) openFsBtn.addEventListener('click', () => openLightbox());
  if (finalStage) {
    finalStage.addEventListener('click', () => {
      if (inlineScale === 100 && !panMoved) {
        openLightbox();
      }
    });
  }
  root.querySelectorAll('[data-zoom-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(
        trigger.dataset.zoomSrc,
        trigger.dataset.zoomAlt,
        trigger.dataset.zoomTitle
      );
    });
  });
  closeFsBtn.addEventListener('click', () => lightbox.close());

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('cs-lightbox-body')) {
      lightbox.close();
    }
  });

  root.querySelectorAll('[data-modal-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.modalZoom;
      if (action === 'in') applyModalZoom(modalScale + 25);
      else if (action === 'out') applyModalZoom(modalScale - 25);
      else applyModalZoom(100);
    });
  });

  // Video gallery lightbox & Before/After comparison interactions
  const videoLightbox = root.querySelector('[data-video-lightbox]');
  const videoPlayer = root.querySelector('[data-video-player]');
  const videoModalTitle = root.querySelector('[data-video-modal-title]');
  const closeVideoBtn = root.querySelector('[data-close-video]');

  function closeVideoPlayer() {
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.removeAttribute('src');
      videoPlayer.removeAttribute('poster');
      videoPlayer.load();
    }
  }

  if (videoLightbox && videoPlayer) {
    root.querySelectorAll('[data-video-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.dataset.videoSrc;
        if (!src || typeof videoLightbox.showModal !== 'function') return;
        videoPlayer.src = src;
        if (trigger.dataset.videoPoster) videoPlayer.poster = trigger.dataset.videoPoster;
        videoPlayer.dataset.aspect = trigger.dataset.videoAspect || '16/9';
        if (videoModalTitle) videoModalTitle.textContent = trigger.dataset.videoTitle || project.title;
        videoLightbox.showModal();
        videoPlayer.muted = true;
        videoPlayer.play().catch(() => {});
      });
    });

    if (closeVideoBtn) {
      closeVideoBtn.addEventListener('click', () => videoLightbox.close());
    }
    videoLightbox.addEventListener('click', (event) => {
      if (event.target === videoLightbox || event.target.classList.contains('cs-video-stage')) {
        videoLightbox.close();
      }
    });
    videoLightbox.addEventListener('close', closeVideoPlayer);
  }

  const baWrap = root.querySelector('[data-ba-compare]');
  const baRange = root.querySelector('[data-ba-range]');
  if (baWrap && baRange) {
    baRange.addEventListener('input', () => {
      baWrap.style.setProperty('--ba-pos', `${baRange.value}%`);
    });
  }

  // Back to Portfolio navigation + scroll restoration
  const backBtn = root.querySelector('[data-back-to-portfolio]');
  backBtn.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    try {
      if (sessionStorage.getItem(SCROLL_KEY)) {
        sessionStorage.setItem(RETURN_KEY, '1');
      }
    } catch {
      // Ignore storage errors.
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const goBack = () => {
      try {
        const ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.origin === window.location.origin && ref.pathname !== window.location.pathname) {
          window.history.back();
          return;
        }
      } catch {
        // Fallback to direct portfolio link.
      }
      window.location.href = backBtn.href;
    };

    if (reducedMotion) {
      goBack();
      return;
    }

    document.documentElement.classList.add('is-leaving');
    setTimeout(goBack, 180);
  });

  // Clear gallery scroll restore when clicking Contact CTA
  const contactCta = root.querySelector('[data-cta-contact]');
  contactCta.addEventListener('click', () => {
    try {
      sessionStorage.removeItem(RETURN_KEY);
      sessionStorage.removeItem(SCROLL_KEY);
    } catch {
      // Ignore storage errors.
    }
  });
})();
