export function mountCaseStudy(scope) {
  const { listen, setTimeout, observe, onDispose } = scope;
  const SCROLL_KEY = 'yb_portfolio_scroll';
  const RETURN_KEY = 'yb_return_from_case_study';

  const root = document.querySelector('[data-case-study]');
  if (!root) return;

  const previewImage = root.querySelector('[data-modal-image]');
  const projectTitle = root.querySelector('#cs-project-title')?.textContent;
  if (!previewImage || !projectTitle) return;

  const defaultModalImage = previewImage.getAttribute('src');
  const defaultModalAlt = previewImage.alt;
  const defaultModalLabel = root.dataset.caseStudy === 'logo-design' ? 'Brand Applications' : 'Final Design';

  // Scroll-reveal animation
  const reveals = root.querySelectorAll('.cs-reveal');
  if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const observer = observe(new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -36px 0px' }
    ));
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
      // Phones start with a smaller copy; use the full picture once it is enlarged.
      if (inlineScale > 100) finalImg.removeAttribute('srcset');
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

    listen(finalStage, 'pointerdown', (event) => {
      if (inlineScale <= 100 || event.button !== 0) return;
      isPanning = true;
      panMoved = false;
      panStartX = event.clientX;
      panStartY = event.clientY;
      panScrollLeft = finalStage.scrollLeft;
      panScrollTop = finalStage.scrollTop;
    });

    listen(window, 'pointermove', (event) => {
      if (!isPanning) return;
      const dx = event.clientX - panStartX;
      const dy = event.clientY - panStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panMoved = true;
      finalStage.scrollLeft = panScrollLeft - dx;
      finalStage.scrollTop = panScrollTop - dy;
    });

    listen(window, 'pointerup', () => {
      isPanning = false;
    });

    root.querySelectorAll('[data-inline-zoom]').forEach((btn) => {
      listen(btn, 'click', () => {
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
  const maxModalScale = projectTitle === 'FYLEMYSTYLE' ? 400 : 250;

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
      modalTitle.textContent = `${projectTitle} · ${customTitle || defaultModalLabel}`;
    }
    lightbox.showModal();
    if (modalImg.complete) {
      applyModalZoom(100);
    } else {
      applyModalZoom(100);
      listen(modalImg, 'load', () => applyModalZoom(100), { once: true });
    }
  }

  if (openFsBtn) listen(openFsBtn, 'click', () => openLightbox());
  if (finalStage) {
    listen(finalStage, 'click', () => {
      if (inlineScale === 100 && !panMoved) {
        openLightbox();
      }
    });
  }
  root.querySelectorAll('[data-zoom-trigger]').forEach((trigger) => {
    listen(trigger, 'click', () => {
      openLightbox(
        trigger.dataset.zoomSrc,
        trigger.dataset.zoomAlt,
        trigger.dataset.zoomTitle
      );
    });
  });
  listen(closeFsBtn, 'click', () => lightbox.close());

  listen(lightbox, 'click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('cs-lightbox-body')) {
      lightbox.close();
    }
  });

  root.querySelectorAll('[data-modal-zoom]').forEach((btn) => {
    listen(btn, 'click', () => {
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
  const videoError = root.querySelector('[data-video-error]');

  function closeVideoPlayer() {
    if (videoPlayer) {
      videoPlayer.pause();
      videoPlayer.replaceChildren();
      videoPlayer.removeAttribute('poster');
      videoPlayer.load();
    }
  }

  function showVideoError() {
    if (!videoLightbox.open) return;
    videoPlayer.hidden = true;
    videoError.textContent = navigator.onLine
      ? 'This video could not be played. Please try again later.'
      : 'You are offline. Reconnect to the internet to watch this video.';
    videoError.hidden = false;
  }

  if (videoLightbox && videoPlayer) {
    listen(videoPlayer, 'error', showVideoError);
    root.querySelectorAll('[data-video-trigger]').forEach((trigger) => {
      listen(trigger, 'click', () => {
        const { videoSrc, videoWebm, videoPoster, videoCaptions, videoAspect, videoTitle } = trigger.dataset;
        if (!videoSrc || typeof videoLightbox.showModal !== 'function') return;
        const sources = [videoWebm, videoSrc].filter(Boolean).map((src) => {
          const source = document.createElement('source');
          source.src = src;
          if (/\.(?:webm|mp4)$/i.test(src)) source.type = src.toLowerCase().endsWith('.webm') ? 'video/webm' : 'video/mp4';
          return source;
        });
        // The browser reports "nothing playable" on the last source, or on the player while loading.
        listen(sources.at(-1), 'error', showVideoError, { once: true });
        if (videoCaptions) {
          const track = document.createElement('track');
          Object.assign(track, { kind: 'captions', src: videoCaptions, srclang: 'en', label: 'English', default: true });
          sources.push(track);
        }
        videoError.hidden = true;
        videoPlayer.hidden = false;
        if (videoPoster) videoPlayer.poster = videoPoster;
        videoPlayer.dataset.aspect = videoAspect || '16/9';
        videoModalTitle.textContent = videoTitle || projectTitle;
        videoPlayer.replaceChildren(...sources);
        videoPlayer.load();
        videoLightbox.showModal();
        // Opened by a click, so sound is allowed; if the browser still refuses, the controls remain.
        videoPlayer.play().catch(() => {});
      });
    });

    if (closeVideoBtn) {
      listen(closeVideoBtn, 'click', () => videoLightbox.close());
    }
    listen(videoLightbox, 'click', (event) => {
      if (event.target === videoLightbox || event.target.classList.contains('cs-video-stage')) {
        videoLightbox.close();
      }
    });
    listen(videoLightbox, 'close', closeVideoPlayer);
  }

  // Featured Video Projects: filters, and a player that is only created when a visitor presses play.
  const embedBox = root.querySelector('[data-embed-lightbox]');
  if (embedBox) {
    const part = (name) => embedBox.querySelector(`[data-embed-${name}]`);
    const [stage, message, original, fullscreenBtn] = ['stage', 'message', 'original', 'fullscreen'].map(part);
    const cards = [...root.querySelectorAll('[data-fv-kind]')];
    const filterBtns = [...root.querySelectorAll('[data-fv-filter]')];
    const status = root.querySelector('[data-fv-status]');
    let current;

    filterBtns.forEach((button) => {
      listen(button, 'click', () => {
        const kind = button.dataset.fvFilter;
        filterBtns.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        cards.forEach((card) => { card.hidden = kind !== 'all' && card.dataset.fvKind !== kind; });
        const shown = cards.filter((card) => !card.hidden).length;
        status.textContent = `Showing ${shown} of ${cards.length} videos`;
      });
    });

    // Artwork that cannot load (offline, or removed by the platform) leaves the plain platform panel.
    root.querySelectorAll('[data-fv-cover]').forEach((image) => {
      const drop = () => image.remove();
      if (image.complete && image.currentSrc && !image.naturalWidth) drop();
      else listen(image, 'error', drop, { once: true });
    });

    const removePlayer = () => stage.querySelector('iframe')?.remove();

    const loadPlayer = () => {
      removePlayer();
      message.hidden = navigator.onLine;
      if (!navigator.onLine) return;
      const { fvPlay, fvTitle, fvPlatform, fvShape } = current;
      const frame = document.createElement('iframe');
      frame.className = 'cs-embed-frame';
      frame.dataset.shape = fvShape;
      frame.title = `${fvPlatform} player: ${fvTitle}`;
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = fvPlay;
      stage.append(frame);
    };

    root.querySelectorAll('[data-fv-play]').forEach((trigger) => {
      listen(trigger, 'click', () => {
        current = trigger.dataset;
        if (typeof embedBox.showModal !== 'function') {
          window.open(current.fvUrl, '_blank', 'noopener');
          return;
        }
        part('title').textContent = current.fvTitle;
        original.href = current.fvUrl;
        original.textContent = `Watch on ${current.fvPlatform} ↗`;
        embedBox.showModal();
        loadPlayer();
      });
    });

    if (document.fullscreenEnabled) {
      fullscreenBtn.hidden = false;
      listen(fullscreenBtn, 'click', () => stage.requestFullscreen().catch(() => {}));
    }

    listen(part('close'), 'click', () => embedBox.close());
    listen(embedBox, 'click', (event) => {
      if (event.target === embedBox || event.target === stage) embedBox.close();
    });
    // Taking the player out of the page is what stops playback, however the box was closed.
    listen(embedBox, 'close', () => {
      removePlayer();
      message.hidden = true;
    });
    listen(window, 'online', () => {
      if (embedBox.open && !stage.querySelector('iframe')) loadPlayer();
    });
    // Instagram's player reports its own height.
    listen(window, 'message', (event) => {
      const frame = stage.querySelector('iframe');
      if (!frame || event.source !== frame.contentWindow || event.origin !== 'https://www.instagram.com') return;
      try {
        const { type, details } = JSON.parse(event.data);
        if (type === 'MEASURE' && details.height > 200) frame.style.height = `${Math.min(details.height, 1400)}px`;
      } catch {
        // Some other message.
      }
    });
    onDispose(() => {
      if (embedBox.open) embedBox.close();
      removePlayer();
    });
  }

  const baWrap = root.querySelector('[data-ba-compare]');
  const baRange = root.querySelector('[data-ba-range]');
  if (baWrap && baRange) {
    listen(baRange, 'input', () => {
      baWrap.style.setProperty('--ba-pos', `${baRange.value}%`);
    });
  }

  // Back to Portfolio navigation + scroll restoration
  const backBtn = root.querySelector('[data-back-to-portfolio]');
  listen(backBtn, 'click', (event) => {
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
  onDispose(() => {
    lightbox?.close();
    if (videoLightbox?.open) {
      videoLightbox.close();
      closeVideoPlayer();
    }
    document.documentElement.classList.remove('is-leaving');
  });
  const contactCta = root.querySelector('[data-cta-contact]');
  listen(contactCta, 'click', () => {
    try {
      sessionStorage.removeItem(RETURN_KEY);
      sessionStorage.removeItem(SCROLL_KEY);
    } catch {
      // Ignore storage errors.
    }
  });
}
