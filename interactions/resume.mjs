export function mountResume(scope) {
  const { listen, setTimeout, clearTimeout, requestAnimationFrame, signal, onDispose } = scope;
  const RESUME_PDF_URL = '/assets/Yash-Bhardwaj-Resume-2026.pdf?v=2';
  const RESUME_FILENAME = 'Yash-Bhardwaj-Resume-2026.pdf';
  const PDFJS_MODULE_URL = '/assets/pdfjs/pdf.min.mjs';
  const PDFJS_WORKER_URL = '/assets/pdfjs/pdf.worker.min.mjs';

  const triggerButton = document.querySelector('.cv-button');
  if (!triggerButton) return;

  let dialog = null;
  let scrollEl = null;
  let loadingEl = null;
  let pagesEl = null;
  let fallbackEl = null;
  let backBtn = null;
  let downloadBtn = null;

  let isRendered = false;
  let isLoading = false;
  let closeTimer = null;
  let pdfBytesPromise;
  let loadingTask;
  let renderTask;
  const downloadUrls = new Set();

  function destroyPdf() {
    renderTask?.cancel();
    renderTask = undefined;
    const task = loadingTask;
    loadingTask = undefined;
    return task?.destroy().catch(() => {});
  }

  onDispose(() => {
    void destroyPdf();
    downloadUrls.forEach((url) => URL.revokeObjectURL(url));
    downloadUrls.clear();
    dialog?.close();
    dialog?.remove();
    document.documentElement.classList.remove('resume-modal-open');
  });

  const backArrowSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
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

  function ensureViewer() {
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.className = 'resume-modal';
    dialog.id = 'resume-modal';
    dialog.tabIndex = -1;
    dialog.setAttribute('aria-label', 'Resume preview');

    dialog.innerHTML = `
      <div class="resume-viewer-shell">
        <nav class="resume-viewer-nav" aria-label="Resume viewer actions">
          <button type="button" class="resume-nav-btn" data-resume-close>
            ${backArrowSvg}
            <span>Back to Portfolio</span>
          </button>
          <button type="button" class="resume-nav-btn resume-nav-download" data-resume-download>
            ${downloadIconSvg}
            <span data-resume-dl-label>Download</span>
          </button>
        </nav>

        <div class="resume-viewer-scroll" data-resume-scroll>
          <div class="resume-viewer-loading" data-resume-loading role="status" aria-live="polite">
            <span class="resume-spinner" aria-hidden="true"></span>
            <span>Loading resume...</span>
          </div>
          <div class="resume-viewer-pages" data-resume-pages hidden></div>
          <div class="resume-viewer-fallback" data-resume-fallback hidden></div>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);

    scrollEl = dialog.querySelector('[data-resume-scroll]');
    loadingEl = dialog.querySelector('[data-resume-loading]');
    pagesEl = dialog.querySelector('[data-resume-pages]');
    fallbackEl = dialog.querySelector('[data-resume-fallback]');
    backBtn = dialog.querySelector('[data-resume-close]');
    downloadBtn = dialog.querySelector('[data-resume-download]');

    listen(backBtn, 'click', closeViewer);
    listen(downloadBtn, 'click', triggerDownload);

    listen(dialog, 'cancel', (event) => {
      event.preventDefault();
      closeViewer();
    });

    listen(dialog, 'close', () => {
      document.documentElement.classList.remove('resume-modal-open');
      dialog.classList.remove('is-visible', 'is-closing');
      triggerButton.focus({ preventScroll: true });
    });

    // Capture Escape before any background listeners (such as the floating chatbot) act on it.
    listen(document,
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || !dialog?.open) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        closeViewer();
      },
      true
    );

    return dialog;
  }

  // Right after an update, the outgoing service worker can still hold the previous résumé under the plain address.
  async function forgetPreviousResume() {
    try {
      const names = (await caches.keys()).filter((name) => name.startsWith('yb-portfolio'));
      await Promise.all(names.map(async (name) => (await caches.open(name)).delete(RESUME_PDF_URL.split('?')[0])));
    } catch {
      // No cache storage here, so there is no old copy either.
    }
  }

  async function getPdfBytes() {
    pdfBytesPromise ??= forgetPreviousResume().then(() => fetch(RESUME_PDF_URL, { signal })).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.arrayBuffer();
    }).catch((error) => {
      pdfBytesPromise = undefined;
      throw error;
    });
    return (await pdfBytesPromise).slice(0);
  }

  function showFallbackViewer() {
    loadingEl.hidden = true;
    pagesEl.hidden = true;
    fallbackEl.hidden = false;

    const isAndroid = /Android/i.test(navigator.userAgent);
    if (!isAndroid) {
      fallbackEl.innerHTML = `
        <object class="resume-fallback-frame" data="${RESUME_PDF_URL}#view=FitH" type="application/pdf">
          <p class="resume-fallback-note">Preview unavailable in this browser view. Tap Download above to open your copy.</p>
        </object>
      `;
    } else {
      fallbackEl.innerHTML = `
        <p class="resume-fallback-note">Inline preview could not be initialized on this device. Tap Download above to open the original resume.</p>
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
        import(/* webpackIgnore: true */ /* turbopackIgnore: true */ PDFJS_MODULE_URL),
        getPdfBytes(),
      ]);

      if (signal.aborted) return;
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(PDFJS_WORKER_URL, window.location.href).href;

      loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
      const pdf = await loadingTask.promise;

      const fragment = document.createDocumentFragment();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const containerWidth = Math.max(scrollEl?.clientWidth ? scrollEl.clientWidth - 48 : 860, 360);
      const isTouchOrApple = /iPad|iPhone|iPod|Macintosh/i.test(navigator.userAgent) || navigator.maxTouchPoints > 0;
      const maxCanvasEdge = isTouchOrApple ? 4096 : 6144;
      const maxCanvasPixels = 13500000;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        if (signal.aborted) return;
        const page = await pdf.getPage(pageNumber);
        if (signal.aborted) return;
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
        renderTask = page.render({ canvasContext: context, viewport });
        await renderTask.promise;
        renderTask = undefined;

        frame.appendChild(canvas);
        fragment.appendChild(frame);
      }

      if (signal.aborted) return;
      pagesEl.replaceChildren(fragment);
      pagesEl.hidden = false;
      loadingEl.hidden = true;
      isRendered = true;
    } catch {
      if (!signal.aborted) showFallbackViewer();
    } finally {
      await destroyPdf();
      isLoading = false;
    }
  }

  async function triggerDownload() {
    const labelEl = downloadBtn?.querySelector('[data-resume-dl-label]');
    const previousLabel = labelEl?.textContent || 'Download';
    if (downloadBtn) downloadBtn.disabled = true;
    if (labelEl) labelEl.textContent = 'Saving...';

    try {
      const pdfBytes = await getPdfBytes();
      if (signal.aborted) return;
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      downloadUrls.add(blobUrl);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = RESUME_FILENAME;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
        downloadUrls.delete(blobUrl);
      }, 10000);
    } catch {
      if (signal.aborted) return;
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

  function openViewer() {
    ensureViewer();
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    dialog.classList.remove('is-closing');
    if (!dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    document.documentElement.classList.add('resume-modal-open');

    if (scrollEl) scrollEl.scrollTop = 0;

    requestAnimationFrame(() => {
      dialog.classList.add('is-visible');
      dialog.focus({ preventScroll: true });
    });

    renderResumePdf();
  }

  function closeViewer() {
    if (!dialog || !dialog.open) return;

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

  listen(triggerButton, 'click', (event) => {
    event.preventDefault();
    openViewer();
  });
}
