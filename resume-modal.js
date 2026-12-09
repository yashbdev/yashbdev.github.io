(() => {
  const RESUME_PDF_URL = 'assets/Yash_Bhardwaj_Resume.pdf';
  const RESUME_FILENAME = 'Yash_Bhardwaj_Resume.pdf';
  const PDFJS_MODULE_URL = './assets/pdfjs/pdf.min.mjs';
  const PDFJS_WORKER_URL = './assets/pdfjs/pdf.worker.min.mjs';

  const ZOOM_STEP = 0.25;
  const MIN_ZOOM = 0.75;
  const MAX_ZOOM = 2.0;

  const triggerButton = document.querySelector('.cv-button');
  if (!triggerButton) return;

  let dialog = null;
  let shell = null;
  let bodyEl = null;
  let loadingEl = null;
  let pagesEl = null;
  let fallbackEl = null;
  let metaEl = null;
  let fullscreenBtn = null;
  let downloadBtn = null;
  let closeBtn = null;
  let zoomOutBtn = null;
  let zoomInBtn = null;
  let zoomLabel = null;

  let currentZoom = 1;
  let isRendered = false;
  let isLoading = false;
  let closeTimer = null;
  let cachedPdfBytes = null;

  const docIconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="8" y1="13" x2="16" y2="13"></line>
      <line x1="8" y1="17" x2="13" y2="17"></line>
    </svg>
  `;

  const closeIconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `;

  const expandIconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="15 3 21 3 21 9"></polyline>
      <polyline points="9 21 3 21 3 15"></polyline>
      <line x1="21" y1="3" x2="14" y2="10"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
  `;

  const compressIconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="4 14 10 14 10 20"></polyline>
      <polyline points="20 10 14 10 14 4"></polyline>
      <line x1="14" y1="10" x2="21" y2="3"></line>
      <line x1="3" y1="21" x2="10" y2="14"></line>
    </svg>
  `;

  const downloadIconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  `;

  function prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }

  function ensureModal() {
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.className = 'resume-modal';
    dialog.id = 'resume-modal';
    dialog.tabIndex = -1;
    dialog.setAttribute('aria-labelledby', 'resume-modal-title');
    dialog.setAttribute('aria-describedby', 'resume-modal-subtitle');

    dialog.innerHTML = `
      <div class="resume-modal-shell">
        <header class="resume-modal-header">
          <div class="resume-modal-identity">
            <span class="resume-modal-doc-icon">${docIconSvg}</span>
            <div class="resume-modal-headings">
              <h2 class="resume-modal-title" id="resume-modal-title">My Resume</h2>
              <p class="resume-modal-subtitle" id="resume-modal-subtitle">Yash Bhardwaj</p>
            </div>
          </div>
          <div class="resume-modal-header-actions">
            <div class="resume-zoom-controls" aria-label="Zoom controls">
              <button type="button" class="resume-zoom-btn" data-resume-zoom="out" aria-label="Zoom out">-</button>
              <span class="resume-zoom-value" data-resume-zoom-value>100%</span>
              <button type="button" class="resume-zoom-btn" data-resume-zoom="in" aria-label="Zoom in">+</button>
            </div>
            <button type="button" class="resume-modal-close" data-resume-close aria-label="Close resume preview">
              ${closeIconSvg}
            </button>
          </div>
        </header>

        <div class="resume-modal-body">
          <div class="resume-modal-loading" data-resume-loading role="status" aria-live="polite">
            <span class="resume-spinner" aria-hidden="true"></span>
            <span>Loading resume...</span>
          </div>
          <div class="resume-modal-pages" data-resume-pages hidden></div>
          <div class="resume-modal-fallback" data-resume-fallback hidden></div>
        </div>

        <footer class="resume-modal-footer">
          <span class="resume-modal-meta" data-resume-meta>Original PDF</span>
          <div class="resume-modal-actions">
            <button type="button" class="resume-btn resume-btn-secondary" data-resume-fullscreen>
              <span class="resume-btn-icon" data-resume-fs-icon>${expandIconSvg}</span>
              <span data-resume-fs-label>Full Screen</span>
            </button>
            <button type="button" class="resume-btn resume-btn-primary" data-resume-download>
              ${downloadIconSvg}
              <span data-resume-dl-label>Download PDF</span>
            </button>
          </div>
        </footer>
      </div>
    `;

    document.body.appendChild(dialog);

    shell = dialog.querySelector('.resume-modal-shell');
    bodyEl = dialog.querySelector('.resume-modal-body');
    loadingEl = dialog.querySelector('[data-resume-loading]');
    pagesEl = dialog.querySelector('[data-resume-pages]');
    fallbackEl = dialog.querySelector('[data-resume-fallback]');
    metaEl = dialog.querySelector('[data-resume-meta]');
    fullscreenBtn = dialog.querySelector('[data-resume-fullscreen]');
    downloadBtn = dialog.querySelector('[data-resume-download]');
    closeBtn = dialog.querySelector('[data-resume-close]');
    zoomOutBtn = dialog.querySelector('[data-resume-zoom="out"]');
    zoomInBtn = dialog.querySelector('[data-resume-zoom="in"]');
    zoomLabel = dialog.querySelector('[data-resume-zoom-value]');

    closeBtn.addEventListener('click', closeModal);
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    downloadBtn.addEventListener('click', triggerDownload);
    zoomOutBtn.addEventListener('click', () => setZoom(currentZoom - ZOOM_STEP));
    zoomInBtn.addEventListener('click', () => setZoom(currentZoom + ZOOM_STEP));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        closeModal();
      }
    });

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeModal();
    });

    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('resume-modal-open');
      dialog.classList.remove('is-visible', 'is-closing', 'is-fullscreen');
      syncFullscreenButton();
      triggerButton.focus({ preventScroll: true });
    });

    document.addEventListener('fullscreenchange', () => {
      if (!dialog) return;
      const activeFs = document.fullscreenElement === shell || document.fullscreenElement === dialog;
      if (!activeFs) {
        dialog.classList.remove('is-fullscreen');
      }
      syncFullscreenButton();
    });

    // Capture Escape before any background listeners (such as the floating chatbot) act on it.
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || !dialog?.open) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (document.fullscreenElement === shell || document.fullscreenElement === dialog) {
          document.exitFullscreen?.().catch(() => {});
          return;
        }
        closeModal();
      },
      true
    );

    setZoom(1);
    return dialog;
  }

  function setZoom(nextZoom) {
    currentZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(nextZoom * 100) / 100));
    if (pagesEl) {
      pagesEl.style.setProperty('--resume-zoom', String(currentZoom));
    }
    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(currentZoom * 100)}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = currentZoom <= MIN_ZOOM;
    if (zoomInBtn) zoomInBtn.disabled = currentZoom >= MAX_ZOOM;
  }

  function syncFullscreenButton() {
    if (!fullscreenBtn || !dialog) return;
    const isFs =
      dialog.classList.contains('is-fullscreen') ||
      document.fullscreenElement === shell ||
      document.fullscreenElement === dialog;
    const iconSlot = fullscreenBtn.querySelector('[data-resume-fs-icon]');
    const textSlot = fullscreenBtn.querySelector('[data-resume-fs-label]');
    if (iconSlot) iconSlot.innerHTML = isFs ? compressIconSvg : expandIconSvg;
    if (textSlot) textSlot.textContent = isFs ? 'Exit Full Screen' : 'Full Screen';
    fullscreenBtn.setAttribute('aria-pressed', isFs ? 'true' : 'false');
  }

  async function toggleFullscreen() {
    if (!dialog || !shell) return;
    const isNativeFs = document.fullscreenElement === shell || document.fullscreenElement === dialog;
    const isCssFs = dialog.classList.contains('is-fullscreen');

    if (isNativeFs) {
      await document.exitFullscreen?.().catch(() => {});
      dialog.classList.remove('is-fullscreen');
      syncFullscreenButton();
      return;
    }

    if (isCssFs) {
      dialog.classList.remove('is-fullscreen');
      syncFullscreenButton();
      return;
    }

    dialog.classList.add('is-fullscreen');
    if (typeof shell.requestFullscreen === 'function') {
      try {
        await shell.requestFullscreen();
      } catch {
        // Keep CSS fullscreen class active for browsers (e.g. iOS Safari) without Element fullscreen.
      }
    }
    syncFullscreenButton();
  }

  async function getPdfBytes() {
    if (cachedPdfBytes) {
      return cachedPdfBytes.slice(0);
    }
    const response = await fetch(RESUME_PDF_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    cachedPdfBytes = await response.arrayBuffer();
    return cachedPdfBytes.slice(0);
  }

  function showFallbackViewer() {
    loadingEl.hidden = true;
    pagesEl.hidden = true;
    fallbackEl.hidden = false;

    const isAndroid = /Android/i.test(navigator.userAgent);
    if (!isAndroid) {
      fallbackEl.innerHTML = `
        <object class="resume-fallback-frame" data="${RESUME_PDF_URL}#view=FitH" type="application/pdf">
          <p class="resume-fallback-note">Preview unavailable in this browser view. Use Download PDF below to open your copy.</p>
        </object>
      `;
    } else {
      fallbackEl.innerHTML = `
        <p class="resume-fallback-note">Inline preview could not be initialized on this device. Tap Download PDF below to open the original resume.</p>
      `;
    }
  }

  async function renderResumePdf() {
    if (isRendered || isLoading) return;
    isLoading = true;
    loadingEl.hidden = false;
    pagesEl.hidden = true;
    fallbackEl.hidden = true;

    try {
      const [pdfjsLib, pdfBytes] = await Promise.all([
        import(PDFJS_MODULE_URL),
        getPdfBytes(),
      ]);

      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(PDFJS_WORKER_URL, window.location.href).href;

      const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
      const pdf = await loadingTask.promise;

      const fragment = document.createDocumentFragment();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const containerWidth = Math.max(bodyEl?.clientWidth ? bodyEl.clientWidth - 44 : 820, 360);
      const isTouchOrApple = /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent) || navigator.maxTouchPoints > 0;
      const maxCanvasEdge = isTouchOrApple ? 4096 : 6144;
      const maxCanvasPixels = 13500000;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });

        let renderScale = (Math.max(820, Math.min(containerWidth, 960)) * dpr) / baseViewport.width;
        const maxEdgeScale = maxCanvasEdge / Math.max(baseViewport.width, baseViewport.height);
        const maxAreaScale = Math.sqrt(maxCanvasPixels / (baseViewport.width * baseViewport.height));
        renderScale = Math.min(renderScale, maxEdgeScale, maxAreaScale);
        renderScale = Math.max(renderScale, 0.75);

        const viewport = page.getViewport({ scale: renderScale });
        const frame = document.createElement('div');
        frame.className = 'resume-page-frame';

        const canvas = document.createElement('canvas');
        canvas.className = 'resume-page-canvas';
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        canvas.setAttribute('aria-label', `Resume page ${pageNumber} of ${pdf.numPages}`);

        const context = canvas.getContext('2d', { alpha: false });
        await page.render({ canvasContext: context, viewport }).promise;

        frame.appendChild(canvas);
        fragment.appendChild(frame);
      }

      pagesEl.replaceChildren(fragment);
      pagesEl.hidden = false;
      loadingEl.hidden = true;
      isRendered = true;

      if (metaEl) {
        metaEl.textContent = `${pdf.numPages} ${pdf.numPages === 1 ? 'Page' : 'Pages'} · Original PDF`;
      }
    } catch {
      showFallbackViewer();
    } finally {
      isLoading = false;
    }
  }

  async function triggerDownload() {
    const labelEl = downloadBtn?.querySelector('[data-resume-dl-label]');
    const previousLabel = labelEl?.textContent || 'Download PDF';
    if (downloadBtn) downloadBtn.disabled = true;
    if (labelEl) labelEl.textContent = 'Preparing...';

    try {
      const pdfBytes = await getPdfBytes();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = RESUME_FILENAME;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch {
      const link = document.createElement('a');
      link.href = RESUME_PDF_URL;
      link.download = RESUME_FILENAME;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      if (downloadBtn) downloadBtn.disabled = false;
      if (labelEl) labelEl.textContent = previousLabel;
    }
  }

  function openModal() {
    ensureModal();
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    dialog.classList.remove('is-closing');
    setZoom(1);
    if (!dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    document.documentElement.classList.add('resume-modal-open');

    if (bodyEl) bodyEl.scrollTop = 0;

    requestAnimationFrame(() => {
      dialog.classList.add('is-visible');
      dialog.focus({ preventScroll: true });
    });

    renderResumePdf();
  }

  function closeModal() {
    if (!dialog || !dialog.open) return;

    if (document.fullscreenElement === shell || document.fullscreenElement === dialog) {
      document.exitFullscreen?.().catch(() => {});
    }

    dialog.classList.remove('is-visible');
    dialog.classList.add('is-closing');

    const delay = prefersReducedMotion() ? 0 : 200;
    closeTimer = setTimeout(() => {
      closeTimer = null;
      if (dialog.open) {
        dialog.close();
      }
    }, delay);
  }

  triggerButton.addEventListener('click', (event) => {
    event.preventDefault();
    openModal();
  });
})();
