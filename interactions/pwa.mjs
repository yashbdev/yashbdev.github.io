let serviceWorkerRegistration;

export function mountPwa(scope) {
  const { listen, setTimeout, clearTimeout, signal, onDispose } = scope;
  const ROOT_URL = new URL('/', window.location.href).href;

  const TOAST_DEFS = {
    offline: {
      title: "You're currently offline",
      message: 'No worries! You can still explore my portfolio and projects. ✨',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    },
    chatbot: {
      title: 'Internet Connection Required',
      message: 'Reconnect to the internet to chat with my AI companion. 🤖',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="11" rx="4"/><line x1="12" y1="3" x2="12" y2="7"/><circle cx="9.5" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/></svg>',
    },
    map: {
      title: 'Live Map Unavailable',
      message: 'Please connect to the internet to explore the live map. 📍',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    },
    contact: {
      title: "You're Offline",
      message: 'Please reconnect to the internet to send your message.',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    },
    online: {
      title: "You're Back Online! 🎉",
      message: 'All online features are available again.',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    },
  };

  let onlineState = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  let wasOffline = !onlineState;
  const activeToasts = new Map();
  let toastStackEl = null;
  let mapIframe = null;
  let mapOfflineEl = null;
  let mapSrc = '';

  function ensureToastStack() {
    if (toastStackEl) return toastStackEl;
    toastStackEl = document.createElement('div');
    toastStackEl.className = 'yb-toast-stack';
    toastStackEl.setAttribute('aria-live', 'polite');
    toastStackEl.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastStackEl);
    listen(toastStackEl, 'click', (event) => {
      const close = event.target.closest('.yb-toast-close');
      const toast = close?.closest('[data-toast-key]');
      if (toast) removeToast(toast.dataset.toastKey, toast);
    });
    return toastStackEl;
  }

  function removeToast(key, el) {
    const entry = activeToasts.get(key);
    if (!entry) return;
    clearTimeout(entry.timer);
    activeToasts.delete(key);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.remove();
      return;
    }
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 200);
  }

  function showToast(key) {
    const def = TOAST_DEFS[key];
    if (signal.aborted || !def || !document.body) return;

    const existing = activeToasts.get(key);
    if (existing) {
      clearTimeout(existing.timer);
      existing.el.classList.remove('is-pulsing');
      void existing.el.offsetWidth;
      existing.el.classList.add('is-pulsing');
      existing.timer = setTimeout(() => removeToast(key, existing.el), 5000);
      return;
    }

    const stack = ensureToastStack();
    const toast = document.createElement('div');
    toast.className = 'yb-toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <div class="yb-toast-icon">${def.icon}</div>
      <div class="yb-toast-copy">
        <p class="yb-toast-title"></p>
        <p class="yb-toast-message"></p>
      </div>
      <button class="yb-toast-close" type="button" aria-label="Dismiss notification">×</button>
    `;
    toast.querySelector('.yb-toast-title').textContent = def.title;
    toast.querySelector('.yb-toast-message').textContent = def.message;
    toast.dataset.toastKey = key;

    stack.appendChild(toast);
    const timer = setTimeout(() => removeToast(key, toast), 5000);
    activeToasts.set(key, { el: toast, timer });
  }

  function syncMapState(isOnline) {
    if (!mapIframe || !mapOfflineEl) return;
    if (isOnline) {
      mapOfflineEl.hidden = true;
      mapIframe.hidden = false;
      if (mapSrc && mapIframe.dataset.needsReload === '1') {
        mapIframe.src = mapSrc;
        delete mapIframe.dataset.needsReload;
      }
    } else {
      mapIframe.dataset.needsReload = '1';
      mapIframe.hidden = true;
      mapOfflineEl.hidden = false;
    }
  }

  function setOnlineState(nextOnline, { notify = true } = {}) {
    const prev = onlineState;
    onlineState = Boolean(nextOnline);

    if (!onlineState) {
      wasOffline = true;
      syncMapState(false);
      if (notify && prev !== false) {
        showToast('offline');
      }
    } else {
      syncMapState(true);
      if (notify && wasOffline && prev === false) {
        wasOffline = false;
        showToast('online');
      }
    }
  }

  async function probeConnectivity() {
    if (window.location.protocol === 'file:') {
      return navigator.onLine !== false;
    }
    if (navigator.onLine === false) {
      setOnlineState(false, { notify: false });
      return false;
    }
    if (signal.aborted) return false;
    const probe = new AbortController();
    const cancel = () => probe.abort();
    signal.addEventListener('abort', cancel, { once: true });
    const deadline = setTimeout(cancel, 4000);
    try {
      const probeUrl = `${ROOT_URL}manifest.webmanifest?_netcheck=${Date.now()}`;
      const res = await fetch(probeUrl, {
        method: 'HEAD',
        cache: 'no-store',
        signal: probe.signal,
      });
      if (signal.aborted) return false;
      const ok = res.ok;
      setOnlineState(ok, { notify: false });
      return ok;
    } catch {
      if (!signal.aborted) setOnlineState(false, { notify: false });
      return false;
    } finally {
      clearTimeout(deadline);
      signal.removeEventListener('abort', cancel);
    }
  }

  async function reportNetworkFailure(featureKey) {
    const stillOnline = await probeConnectivity();
    if (!stillOnline) {
      showToast(featureKey || 'offline');
      return false;
    }
    return true;
  }

  function initOfflineMapPlaceholder() {
    const iframe = document.querySelector('iframe.contact-map');
    if (!iframe || iframe.closest('.contact-map-wrap')) return;

    mapIframe = iframe;
    mapSrc = iframe.getAttribute('src') || '';

    const wrap = document.createElement('div');
    wrap.className = 'contact-map-wrap';
    iframe.parentNode.insertBefore(wrap, iframe);
    wrap.appendChild(iframe);
    onDispose(() => {
      iframe.hidden = false;
      delete iframe.dataset.needsReload;
      if (wrap.parentNode) wrap.replaceWith(iframe);
    });

    const placeholder = document.createElement('div');
    placeholder.className = 'contact-map-offline';
    placeholder.setAttribute('role', 'button');
    placeholder.setAttribute('tabindex', '0');
    placeholder.setAttribute('aria-label', 'Live map unavailable offline');
    placeholder.hidden = onlineState;
    placeholder.innerHTML = `
      <div class="contact-map-pin" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      </div>
      <h3>Live Map Unavailable Offline</h3>
      <p>SachTech Solution Pvt. Ltd., C-86, Phase 7, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055</p>
      <span class="contact-map-status">Offline · Connect to explore live map</span>
    `;

    const handlePlaceholderInteract = async () => {
      const ok = await probeConnectivity();
      if (ok) {
        setOnlineState(true, { notify: true });
      } else {
        showToast('map');
      }
    };

    listen(placeholder, 'click', handlePlaceholderInteract);
    listen(placeholder, 'keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handlePlaceholderInteract();
      }
    });

    wrap.appendChild(placeholder);
    mapOfflineEl = placeholder;
    syncMapState(onlineState);
  }

  // Suppress automatic install promotion while leaving installation to the browser menu.
  listen(window, 'beforeinstallprompt', (event) => event.preventDefault());

  listen(window, 'offline', () => {
    setOnlineState(false, { notify: true });
  });

  listen(window, 'online', async () => {
    const ok = await probeConnectivity();
    if (ok) {
      setOnlineState(true, { notify: true });
    }
  });

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return;
    }

    const swUrl = `${ROOT_URL}sw.js`;
    serviceWorkerRegistration ??= navigator.serviceWorker.register(swUrl, { scope: ROOT_URL })
      .catch((error) => {
        serviceWorkerRegistration = undefined;
        throw error;
      });
    serviceWorkerRegistration
      .then((registration) => {
        if (signal.aborted) return;
        listen(registration, 'updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          listen(worker, 'statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              worker.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
      })
      .catch(() => {
        // Ignore registration issues on unsupported environments.
      });
  }

  function initPwaUi() {
    document.querySelectorAll('.pwa-install-pill').forEach((node) => node.remove());
    try {
      localStorage.removeItem('yb_pwa_install_dismissed');
    } catch {
      // Ignore storage errors.
    }
    initOfflineMapPlaceholder();
    if (!onlineState) {
      setOnlineState(false, { notify: true });
    }
  }

  if (document.readyState === 'loading') {
    listen(document, 'DOMContentLoaded', initPwaUi, { once: true });
  } else {
    initPwaUi();
  }

  if (document.readyState === 'complete') registerServiceWorker();
  else listen(window, 'load', registerServiceWorker, { once: true });

  const api = {
    isOnline: () => onlineState,
    isOffline: () => !onlineState,
    showToast,
    probeConnectivity,
    reportNetworkFailure,
  };
  window.YBPWA = api;
  onDispose(() => {
    if (window.YBPWA === api) delete window.YBPWA;
    activeToasts.clear();
    toastStackEl?.remove();
  });
}
