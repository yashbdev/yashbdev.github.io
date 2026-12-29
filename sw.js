const CACHE_VERSION = 'yb-portfolio-next-v77';
const CORE_CACHE = `${CACHE_VERSION}-core`;
const ASSET_CACHE = `${CACHE_VERSION}-assets`;

const CORE_PRECACHE = [
  "./projects/case-study.js?v=8",
  "./__next.!KGhvbWUp.__PAGE__.txt",
  "./__next._tree.txt",
  "./_next/static/chunks/056h2gyemjg4i.css",
  "./_next/static/chunks/08awjy6zvbx-k.js",
  "./_next/static/chunks/0cz1d0mv5g_q7.js",
  "./_next/static/chunks/0qscpvz81yi9s.js",
  "./_next/static/chunks/12zzghlqdi8c5.js",
  "./_next/static/chunks/23na3f0xne5cc.js",
  "./_next/static/chunks/29fxa1gbpd88_.js",
  "./_next/static/chunks/32os30amv4g19.js",
  "./_next/static/chunks/3ecpogktuq5yl.js",
  "./_next/static/chunks/3kcejs_-z-sp_.js",
  "./_next/static/chunks/41uk0p_stmmti.js",
  "./_next/static/chunks/42by27kj3p1ym.js",
  "./_next/static/chunks/turbopack-2lihmh2pdnr2x.js",
  "./_next/static/mzKA32-sOH33O078z2YqA/_buildManifest.js",
  "./_next/static/mzKA32-sOH33O078z2YqA/_clientMiddlewareManifest.js",
  "./_next/static/mzKA32-sOH33O078z2YqA/_ssgManifest.js",
  "./_not-found/__next._not-found.__PAGE__.txt",
  "./_not-found/__next._tree.txt",
  "./_not-found/index.txt",
  "./archive/development/__next.!KGhvbWUp.archive.$d$category.__PAGE__.txt",
  "./archive/development/__next._tree.txt",
  "./archive/development/index.txt",
  "./archive/graphic/__next.!KGhvbWUp.archive.$d$category.__PAGE__.txt",
  "./archive/graphic/__next._tree.txt",
  "./archive/graphic/gallery/__next.!KGhvbWUp.archive.graphic.gallery.__PAGE__.txt",
  "./archive/graphic/gallery/__next._tree.txt",
  "./archive/graphic/gallery/index.txt",
  "./archive/graphic/index.txt",
  "./archive/ui-ux/__next.!KGhvbWUp.archive.$d$category.__PAGE__.txt",
  "./archive/ui-ux/__next._tree.txt",
  "./archive/ui-ux/index.txt",
  "./archive/video/__next.!KGhvbWUp.archive.$d$category.__PAGE__.txt",
  "./archive/video/__next._tree.txt",
  "./archive/video/index.txt",
  "./index.txt",
  "./projects/apex-agency/__next._tree.txt",
  "./projects/apex-agency/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/apex-agency/index.txt",
  "./projects/chronoville/__next._tree.txt",
  "./projects/chronoville/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/chronoville/index.txt",
  "./projects/design-development/__next._tree.txt",
  "./projects/design-development/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/design-development/index.txt",
  "./projects/free420/__next._tree.txt",
  "./projects/free420/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/free420/index.txt",
  "./projects/fyle-my-style/__next._tree.txt",
  "./projects/fyle-my-style/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/fyle-my-style/index.txt",
  "./projects/helpella/__next._tree.txt",
  "./projects/helpella/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/helpella/index.txt",
  "./projects/logo-design/__next._tree.txt",
  "./projects/logo-design/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/logo-design/index.txt",
  "./projects/macro-tech-titan/__next._tree.txt",
  "./projects/macro-tech-titan/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/macro-tech-titan/index.txt",
  "./projects/motopacker/__next._tree.txt",
  "./projects/motopacker/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/motopacker/index.txt",
  "./projects/questboard/__next._tree.txt",
  "./projects/questboard/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/questboard/index.txt",
  "./projects/therapy/__next._tree.txt",
  "./projects/therapy/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/therapy/index.txt",
  "./projects/verde-springs/__next._tree.txt",
  "./projects/verde-springs/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/verde-springs/index.txt",
  "./projects/video-editing/__next._tree.txt",
  "./projects/video-editing/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/video-editing/index.txt",
  "./projects/vionix/__next._tree.txt",
  "./projects/vionix/__next.projects.$d$slug.__PAGE__.txt",
  "./projects/vionix/index.txt",
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.css?v=10',
  './assistant.css?v=10',
  './pwa.css?v=2',
  './resume-modal.css?v=3',
  './faq-navigator.css?v=3',
  './robot-stage.css?v=11',
  './script.js?v=8',
  './assistant.js?v=16',
  './chat-fallback.js?v=8',
  './portfolio-knowledge.json?v=8',
  './pwa.js?v=2',
  './interactions/assistant.mjs',
  './interactions/case-study.mjs',
  './interactions/faq.mjs',
  './interactions/home.mjs',
  './interactions/legacy-entry.mjs',
  './interactions/pwa.mjs',
  './interactions/resume.mjs',
  './interactions/robot.mjs',
  './interactions/scope.mjs',
  './resume-modal.js?v=3',
  './faq-navigator.js?v=2',
  './robot-stage.js?v=7',
  './projects/logo-design/',
  './projects/video-editing/',
  './projects/design-development/',
  './projects/therapy/',
  './projects/apex-agency/',
  './projects/fyle-my-style/',
  './projects/helpella/',
  './projects/motopacker/',
  './projects/free420/',
  './projects/verde-springs/',
  './projects/questboard/',
  './projects/macro-tech-titan/',
  './projects/vionix/',
  './projects/chronoville/',
  './archive/ui-ux/',
  './archive/graphic/',
  './archive/graphic/gallery/',
  './archive/video/',
  './archive/development/',
  './projects/case-study.css?v=17',
  './projects/case-study-data.js?v=10',
  './projects/case-study.js?v=7',
  './projects/case-study-render.mjs',
];

const ASSET_PRECACHE = [
  "./assets/ai-development-showcase-800.webp",
  "./assets/apex-agency-hero-800.webp",
  "./assets/apex-final-design-800.webp",
  "./assets/apex-wireframes-800.webp",
  "./assets/design-dev-hero-800.webp",
  "./assets/design-to-development-800.webp",
  "./assets/fylemystyle-showcase-800.webp",
  "./assets/fylemystyle-wireframes-800.webp",
  "./assets/graphic-design-showcase-800.webp",
  "./assets/graphic/brand-identity-800.webp",
  "./assets/graphic/social-media-design-800.webp",
  "./assets/graphic/thumbnail-design-800.webp",
  "./assets/live-website-showcase-800.webp",
  "./assets/logo-brand-applications-800.webp",
  "./assets/logo-sketches-showcase-800.webp",
  "./assets/projects/chronoville/header-800.webp",
  "./assets/projects/chronoville/wireframes-800.webp",
  "./assets/projects/free420/header-800.webp",
  "./assets/projects/free420/wireframes-800.webp",
  "./assets/projects/helpella/header-800.webp",
  "./assets/projects/helpella/wireframes-800.webp",
  "./assets/projects/macro-tech-titan/header-800.webp",
  "./assets/projects/macro-tech-titan/wireframes-800.webp",
  "./assets/projects/motopacker/header-800.webp",
  "./assets/projects/motopacker/wireframes-800.webp",
  "./assets/projects/questboard/header-800.webp",
  "./assets/projects/questboard/wireframes-800.webp",
  "./assets/projects/verde-springs/header-800.webp",
  "./assets/projects/verde-springs/wireframes-800.webp",
  "./assets/projects/vionix/header-800.webp",
  "./assets/projects/vionix/wireframes-800.webp",
  "./assets/therapy-showcase-800.webp",
  "./assets/therapy-wireframes-800.webp",
  "./assets/video-editing-hero-800.webp",
  "./assets/video-editing-showcase-800.webp",
  "./assets/videos/reel-DbGCdBOhmhl.webp",
  "./assets/videos/reel-Dd8-RY8hajX.webp",
  "./assets/videos/reel-Dd8cGESJy60.webp",
  "./assets/videos/reel-DeDs0XLphFf.webp",
  "./assets/videos/reel-DeTVllpx62p.webp",
  "./assets/videos/reel-DeYkO8rptk_.webp",
  './favicon.ico?v=2',
  './assets/favicon-16x16.png?v=2',
  './assets/favicon-32x32.png?v=2',
  './assets/favicon-48x48.png?v=2',
  './assets/favicon-192x192.png?v=2',
  './assets/apple-touch-icon.png?v=2',
  './assets/pwa-icon-192.png',
  './assets/pwa-icon-512.png',
  './assets/pwa-icon-maskable-512.png',
  './assets/orbitron.woff2',
  './assets/lato-bold.woff2',
  './assets/lato-medium.woff2',
  './assets/poppins-regular.woff2',
  './assets/poppins-medium.woff2',
  './assets/poppins-medium-italic.woff2',
  './assets/hero-star.svg',
  './assets/hero-orbit.svg',
  './assets/hero-backdrop.svg',
  './assets/hero-mask.svg',
  './assets/hero-glow-top.svg',
  './assets/hero-glow-bottom.svg',
  './assets/hero-designer.webp',
  './assets/hero-planet.webp',
  './assets/hero-texture.webp',
  './assets/hero-texture-small.webp',
  './assets/background-orb.svg',
  './assets/background-orb-top.svg',
  './assets/background-orb-small.svg',
  './assets/icon-download.svg',
  './assets/icon-email.svg',
  './assets/icon-phone.svg',
  './assets/faq-plus.svg',
  './assets/faq-minus.svg',
  './assets/social-ring.svg',
  './assets/social-instagram%20old.svg',
  './assets/social-linkedin.svg',
  './assets/social-email.png',
  './assets/logo-stylistic.webp',
  './assets/logo-travelmedvault.webp',
  './assets/logo-primepet-looks.webp',
  './assets/logo-trophy-qr.webp',
  './assets/therapy-logo.png',
  './assets/apex-logo.png',
  './assets/fylemystyle-logo.png',
  './assets/tool-figma.svg',
  './assets/tool-xd.svg',
  './assets/tool-photoshop.svg',
  './assets/tool-illustrator.svg',
  './assets/tool-premiere-pro.svg',
  './assets/tool-after-effects.svg',
  './assets/tool-react.svg',
  './assets/tool-vscode.svg',
  './assets/tool-codex.svg',
  './assets/tool-claude.svg',
  './assets/tool-antigravity.svg',
  './assets/projects/helpella/logo.webp',
  './assets/projects/motopacker/logo.webp',
  './assets/projects/free420/logo.webp',
  './assets/projects/verde-springs/logo.webp',
  './assets/projects/questboard/logo.webp',
  './assets/projects/macro-tech-titan/logo-banner.webp',
  './assets/projects/vionix/logo.jpg',
  './assets/projects/chronoville/logo.png',
  './assets/video-grade-before.webp',
  './assets/video-grade-after.webp',
  // scripts/static-files.mjs adds the 800px copy of every showcase picture (*-800.webp).
];

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Offline | Yash Bhardwaj Portfolio</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #111; color: #eef3f9; font-family: system-ui, -apple-system, sans-serif; }
    .card { max-width: 440px; padding: 28px; border-radius: 18px; border: 1px solid rgba(0, 229, 255, 0.35); background: rgba(18, 24, 34, 0.92); text-align: center; }
    h1 { margin: 0 0 10px; font-size: 22px; color: #fff; }
    p { margin: 0 0 20px; color: #b7c8da; line-height: 1.6; }
    a { display: inline-block; padding: 11px 20px; border-radius: 10px; background: linear-gradient(90deg, #2ab7ff, #00e5ff); color: #061018; font-weight: 600; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <h1>You're currently offline</h1>
    <p>This page wasn't cached yet, but you can return to the portfolio and explore the projects offline.</p>
    <a href="/">Back to Portfolio</a>
  </div>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const core = await caches.open(CORE_CACHE);
      // Bypass the HTTP cache so a new worker never precaches a copy from the previous release.
      await core.addAll(CORE_PRECACHE.map((url) => new Request(url, { cache: 'reload' })));
      const assets = await caches.open(ASSET_CACHE);
      await Promise.allSettled(
        ASSET_PRECACHE.map((url) => assets.add(new Request(url, { cache: 'reload' })))
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => /^yb-portfolio-(?:next-)?v\d+-(?:core|assets)$/.test(name) && name !== CORE_CACHE && name !== ASSET_CACHE)
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isCacheableSameOrigin(requestUrl) {
  if (requestUrl.origin !== self.location.origin) return false;
  const pathname = requestUrl.pathname;
  // Never cache API endpoints, env files, server internals, crawler metadata, or large video files.
  if (
    pathname.includes('/api/') ||
    pathname.startsWith('/chronoville/') ||
    pathname.endsWith('/.env') ||
    pathname.endsWith('/server.mjs') ||
    pathname.includes('/lib/') ||
    pathname.endsWith('/robots.txt') ||
    pathname.endsWith('/sitemap.xml') ||
    /\.(mp4|webm|mov|m4v)$/i.test(pathname)
  ) {
    return false;
  }
  return true;
}

async function handleNavigation(request) {
  const core = await caches.open(CORE_CACHE);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      core.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    const reqUrl = new URL(request.url);
    const exactMatch = await core.match(request);
    if (exactMatch) return exactMatch;

    // Handle /projects/therapy without trailing slash when cached as /projects/therapy/
    if (!reqUrl.pathname.endsWith('/')) {
      const slashMatch = await core.match(`${reqUrl.origin}${reqUrl.pathname}/`);
      if (slashMatch) return slashMatch;
    }

    // The home page, also when opened with a query string (?utm_source=…).
    const rootUrl = new URL('./', self.registration.scope);
    if (reqUrl.pathname === rootUrl.pathname || reqUrl.pathname === `${rootUrl.pathname}index.html`) {
      const home = await core.match(rootUrl.href);
      if (home) return home;
    }
    const samePage = await core.match(request, { ignoreSearch: true });
    if (samePage) return samePage;

    // Any other address: say so. Showing the home page there would break its relative links.
    return new Response(OFFLINE_FALLBACK_HTML, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }
}

async function handleStaticAsset(request) {
  const reqUrl = new URL(request.url);
  const targetCacheName = reqUrl.pathname.includes('/assets/') ? ASSET_CACHE : CORE_CACHE;
  const cache = await caches.open(targetCacheName);

  // A new versioned script, stylesheet or résumé must never resolve to an older cached version.
  const isVersionedAsset = Boolean(reqUrl.search) && /\.(?:js|css|pdf)$/.test(reqUrl.pathname);
  const cached = (await cache.match(request)) || (isVersionedAsset
    ? undefined
    : await cache.match(request, { ignoreSearch: true }));

  const networkFetch = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    // Stale-while-revalidate: serve immediately offline/online, update silently when online.
    return cached;
  }

  const networkResponse = await networkFetch;
  if (networkResponse) return networkResponse;

  // Offline: showcase pictures come in two sizes, so use whichever one is stored.
  const { pathname } = reqUrl;
  const otherSize = pathname.endsWith('-800.webp')
    ? pathname.replace(/-800\.webp$/, '.jpg')
    : pathname.replace(/\.jpg$/, '-800.webp');
  const stored = otherSize !== pathname && (await cache.match(otherSize, { ignoreSearch: true }));
  if (stored) return stored;

  return new Response('', { status: 504, statusText: 'Offline' });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!isCacheableSameOrigin(url)) return;

  // Allow explicit connectivity probe requests to bypass SW cache.
  if (url.searchParams.has('_netcheck')) return;

  if (request.mode === 'navigate' && !url.pathname.includes('/assets/')) {
    event.respondWith(handleNavigation(request));
    return;
  }

  event.respondWith(handleStaticAsset(request));
});
