export function caseStudyPreview(project) {
  const defaultModalImage = project.finalDesign?.image || project.applications?.image || project.heroImage;
  const defaultModalAlt = project.finalDesign?.alt || project.applications?.alt || project.heroAlt;
  const defaultModalLabel = project.layout === 'branding' ? 'Brand Applications' : 'Final Design';

  return { defaultModalImage, defaultModalAlt, defaultModalLabel };
}

export function renderCaseStudy(project) {
  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  const APPROACH_ICONS = {
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>',
    pencil: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/>',
    waveform: '<path d="M2 12h3l2-5 3 10 3-14 3 14 2-5h4"/>',
    share: '<rect x="2" y="4" width="20" height="14" rx="2"/><polygon points="10 8 15 11 10 14 10 8"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  };

  const STACK_SVGS = {
    html: '<path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" stroke="#e34f26"/><polyline points="8 8 16 8 15.7 11 9.5 11 9.8 14 12 14.7 14.3 14 14.5 12" stroke="#e34f26"/>',
    css: '<path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" stroke="#2965f1"/><polyline points="8 8 16 8 15.6 12 10 12" stroke="#2965f1"/><polyline points="9.8 15 12 15.8 14.4 15 14.8 12" stroke="#2965f1"/>',
    js: '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#f7df1e"/><path d="M11 10v5a2 2 0 0 1-2 2H8" stroke="#f7df1e"/><path d="M14 16c0 .8.6 1 1.5 1s1.5-.3 1.5-1.2c0-.9-.7-1.1-1.5-1.4-.8-.3-1.5-.6-1.5-1.4 0-.8.6-1.2 1.4-1.2.8 0 1.4.3 1.5 1" stroke="#f7df1e"/>',
    git: '<circle cx="6" cy="6" r="2.2" stroke="#f05033"/><circle cx="18" cy="8" r="2.2" stroke="#f05033"/><circle cx="6" cy="18" r="2.2" stroke="#f05033"/><line x1="6" y1="8.2" x2="6" y2="15.8" stroke="#f05033"/><path d="M18 10.2c0 3-3.5 3.8-12 3.8" stroke="#f05033"/>',
    gemini: '<path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" stroke="#00e5ff"/>',
    chatgpt: '<circle cx="12" cy="12" r="8.5" stroke="#10a37f"/><path d="M9.5 8.5L15 11.7v4.6M14.5 15.5L9 12.3V7.7M8.5 14.5L14 11.3" stroke="#10a37f"/>',
    globe: '<circle cx="12" cy="12" r="9" stroke="#2ab7ff"/><line x1="3" y1="12" x2="21" y2="12" stroke="#2ab7ff"/><path d="M12 3a13.5 13.5 0 0 1 3.5 9 13.5 13.5 0 0 1-3.5 9 13.5 13.5 0 0 1-3.5-9A13.5 13.5 0 0 1 12 3z" stroke="#2ab7ff"/>',
    cloud: '<path d="M6.5 18h11a4.5 4.5 0 0 0 .8-8.9A5.5 5.5 0 0 0 7.6 7.5 4 4 0 0 0 6.5 18z" stroke="#f38020"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" stroke="#00e5ff"/><polyline points="3 7 12 13 21 7" stroke="#00e5ff"/>',
    pwa: '<path d="M4 17l3.5-10h2L13 17M5.2 14h4.6M13.5 17L16 9l2.5 8 2-6" stroke="#00e5ff"/>',
  };

  function renderDevSections() {
    const stackHtml = project.techStack
      .map(
        (cat) => `
        <div class="cs-stack-group">
          <div class="cs-stack-group-head">
            <h3>${escapeHtml(cat.group)}</h3>
            <span class="cs-exploration-note">${escapeHtml(cat.note)}</span>
          </div>
          <ul class="cs-tools-showcase" aria-label="${escapeHtml(cat.group)}">
            ${cat.items
              .map(
                (item) => `
                <li class="cs-tool-pill">
                  ${
                    item.icon
                      ? `<img src="${escapeHtml(item.icon)}" alt="" width="34" height="34" loading="lazy">`
                      : `<svg class="cs-inline-tool-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STACK_SVGS[item.svgKey] || STACK_SVGS.globe}</svg>`
                  }
                  <span>${escapeHtml(item.name)}</span>
                  ${
                    item.badge
                      ? `<span class="cs-level-pill ${item.badge === 'Learning' || item.badge === 'Exploring' ? 'is-learning' : ''}">${escapeHtml(item.badge)}</span>`
                      : ''
                  }
                </li>
              `
              )
              .join('')}
          </ul>
        </div>
      `
      )
      .join('');

    return `
      <section class="cs-section cs-reveal" aria-labelledby="cs-overview-title">
        <h2 id="cs-overview-title"><span class="cs-section-num">01.</span>Project Overview</h2>
        <div class="cs-surface-box">
          <p class="cs-lead">${escapeHtml(project.overview)}</p>
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-journey-title">
        <div class="cs-section-head-stack">
          <h2 id="cs-journey-title"><span class="cs-section-num">02.</span>${escapeHtml(project.journey.heading)}</h2>
          <p class="cs-section-subtitle">${escapeHtml(project.journey.text)}</p>
        </div>
        <div class="cs-features-grid cs-two-by-two">
          ${project.journey.pillars
            .map(
              (pillar) => `
              <article class="cs-brand-step">
                <div class="cs-brand-step-top">
                  <span class="cs-cs-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      ${APPROACH_ICONS[pillar.icon] || APPROACH_ICONS.sparkles}
                    </svg>
                  </span>
                </div>
                <h3>${escapeHtml(pillar.title)}</h3>
                <p>${escapeHtml(pillar.description)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-d2d-title">
        <div class="cs-section-heading">
          <div class="cs-section-head-stack">
            <h2 id="cs-d2d-title"><span class="cs-section-num">03.</span>${escapeHtml(project.designToDev.heading)}</h2>
            <p class="cs-section-subtitle">${escapeHtml(project.designToDev.description)}</p>
          </div>
          <span class="cs-exploration-note">${escapeHtml(project.designToDev.badge)}</span>
        </div>
        <figure>
          <button
            class="cs-landscape-frame cs-clickable-frame"
            type="button"
            data-zoom-trigger
            data-zoom-src="${escapeHtml(project.designToDev.image)}"
            data-zoom-alt="${escapeHtml(project.designToDev.alt)}"
            data-zoom-title="Design to Development"
            aria-label="Zoom Design to Development illustration"
          >
            <img loading="lazy" src="${escapeHtml(project.designToDev.image)}" alt="${escapeHtml(project.designToDev.alt)}">
            <span class="cs-zoom-badge" aria-hidden="true">Click to Zoom ↗</span>
          </button>
        </figure>
        <div class="cs-video-workflow" aria-label="Design to development workflow">
          ${project.designToDev.steps
            .map(
              (step) => `
              <div class="cs-process-step cs-workflow-step">
                <span>${escapeHtml(step.num)}</span>
                <strong>${escapeHtml(step.label)}</strong>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-stack-title">
        <h2 id="cs-stack-title"><span class="cs-section-num">04.</span>My Tech Stack</h2>
        <div class="cs-stack-list">${stackHtml}</div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-ai-title">
        <div class="cs-section-head-stack">
          <h2 id="cs-ai-title"><span class="cs-section-num">05.</span>${escapeHtml(project.aiCapabilities.heading)}</h2>
          <p class="cs-section-subtitle">${escapeHtml(project.aiCapabilities.description)}</p>
        </div>
        <div class="cs-brand-approach-grid">
          ${project.aiCapabilities.items
            .map(
              (item) => `
              <article class="cs-brand-step">
                <div class="cs-brand-step-top">
                  <span class="cs-cs-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      ${APPROACH_ICONS[item.icon] || APPROACH_ICONS.sparkles}
                    </svg>
                  </span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-live-title">
        <div class="cs-section-heading">
          <div class="cs-section-head-stack">
            <h2 id="cs-live-title"><span class="cs-section-num">06.</span>${escapeHtml(project.liveShowcase.heading)}</h2>
            <p class="cs-section-subtitle">${escapeHtml(project.liveShowcase.description)}</p>
          </div>
          <span class="cs-exploration-note">${escapeHtml(project.liveShowcase.badge)}</span>
        </div>
        <figure>
          <button
            class="cs-landscape-frame cs-clickable-frame"
            type="button"
            data-zoom-trigger
            data-zoom-src="${escapeHtml(project.liveShowcase.image)}"
            data-zoom-alt="${escapeHtml(project.liveShowcase.alt)}"
            data-zoom-title="Live Website Showcase (Conceptual Illustration)"
            aria-label="Zoom Live Website Showcase illustration"
          >
            <img loading="lazy" src="${escapeHtml(project.liveShowcase.image)}" alt="${escapeHtml(project.liveShowcase.alt)}">
            <span class="cs-zoom-badge" aria-hidden="true">Click to Zoom ↗</span>
          </button>
          <figcaption class="cs-caption-note">${escapeHtml(project.liveShowcase.caption)}</figcaption>
        </figure>
        <ul class="cs-verified-feature-list" aria-label="Verified live portfolio features">
          ${project.liveShowcase.features
            .map((feat) => `<li class="cs-verified-pill">${escapeHtml(feat)}</li>`)
            .join('')}
        </ul>
        <div class="cs-live-action-row">
          <a class="cs-cta-button" href="${escapeHtml(project.liveShowcase.liveUrl)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(project.liveShowcase.liveLabel)}</span>
          </a>
        </div>
      </section>
    `;
  }

  function renderVideoSections() {
    const videosHtml =
      Array.isArray(project.videos) && project.videos.length > 0
        ? `
      <section class="cs-section cs-reveal" aria-labelledby="cs-video-gallery-title">
        <div class="cs-section-heading">
          <h2 id="cs-video-gallery-title"><span class="cs-section-num">05.</span>Video Showcase</h2>
          <span class="cs-exploration-note">Click Any Edit to Watch</span>
        </div>
        <div class="cs-video-grid">
          ${project.videos
            .map(
              (video) => `
              <article class="cs-video-card ${video.aspect === '9/16' ? 'is-portrait' : 'is-landscape'}">
                <button
                  class="cs-video-thumb"
                  type="button"
                  data-video-trigger
                  data-video-src="${escapeHtml(video.src)}"
                  data-video-poster="${escapeHtml(video.poster || '')}"
                  data-video-title="${escapeHtml(video.title)}"
                  data-video-aspect="${escapeHtml(video.aspect === '9/16' ? '9/16' : '16/9')}"
                  aria-label="Play video: ${escapeHtml(video.title)}"
                >
                  ${video.poster ? `<img loading="lazy" src="${escapeHtml(video.poster)}" alt="${escapeHtml(video.alt || video.title)}">` : ''}
                  <span class="cs-video-play" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="7 4 20 12 7 20 7 4"/>
                    </svg>
                  </span>
                  ${video.duration ? `<span class="cs-video-duration">${escapeHtml(video.duration)}</span>` : ''}
                </button>
                <div class="cs-logo-meta">
                  ${video.category ? `<span class="cs-logo-tag">${escapeHtml(video.category)}</span>` : ''}
                  <h3>${escapeHtml(video.title)}</h3>
                </div>
              </article>
            `
            )
            .join('')}
        </div>
      </section>
    `
        : '';

    const beforeAfterHtml =
      project.beforeAfter?.beforeSrc && project.beforeAfter?.afterSrc
        ? `
      <section class="cs-section cs-reveal" aria-labelledby="cs-ba-title">
        <div class="cs-section-head-stack">
          <h2 id="cs-ba-title"><span class="cs-section-num">06.</span>Before &amp; After</h2>
          <p class="cs-section-subtitle">Drag the handle to compare raw footage with the graded final cut.</p>
        </div>
        <div class="cs-ba-compare" data-ba-compare style="--ba-pos: 50%;">
          <img class="cs-ba-after" src="${escapeHtml(project.beforeAfter.afterSrc)}" alt="${escapeHtml(project.beforeAfter.afterLabel || 'Edited footage')}" loading="lazy">
          <div class="cs-ba-before-wrap">
            <img class="cs-ba-before" src="${escapeHtml(project.beforeAfter.beforeSrc)}" alt="${escapeHtml(project.beforeAfter.beforeLabel || 'Original raw footage')}" loading="lazy">
          </div>
          <div class="cs-ba-divider" aria-hidden="true"><span>↔</span></div>
          <span class="cs-ba-badge is-left">${escapeHtml(project.beforeAfter.beforeLabel || 'Before')}</span>
          <span class="cs-ba-badge is-right">${escapeHtml(project.beforeAfter.afterLabel || 'After')}</span>
          <input class="cs-ba-range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison slider" data-ba-range>
        </div>
      </section>
    `
        : '';

    const visualPreviewsHtml = (project.visualPreviews || [])
      .map(
        (preview) => `
      <section class="cs-section cs-reveal" aria-labelledby="cs-preview-${escapeHtml(preview.num)}">
        <div class="cs-section-head-stack">
          <h2 id="cs-preview-${escapeHtml(preview.num)}"><span class="cs-section-num">${escapeHtml(preview.num)}.</span>${escapeHtml(preview.heading)}</h2>
          <p class="cs-section-subtitle">${escapeHtml(preview.supportingText)}</p>
        </div>
        <figure>
          <button
            class="cs-landscape-frame cs-clickable-frame"
            type="button"
            data-zoom-trigger
            data-zoom-src="${escapeHtml(preview.image)}"
            data-zoom-alt="${escapeHtml(preview.alt)}"
            data-zoom-title="${escapeHtml(preview.modalTitle || preview.heading)}"
            aria-label="Zoom ${escapeHtml(preview.heading)}"
          >
            <img loading="lazy" src="${escapeHtml(preview.image)}" alt="${escapeHtml(preview.alt)}">
            <span class="cs-zoom-badge" aria-hidden="true">Click to Zoom ↗</span>
          </button>
          ${preview.caption ? `<figcaption class="cs-caption-note">${escapeHtml(preview.caption)}</figcaption>` : ''}
        </figure>
      </section>
    `
      )
      .join('');

    return `
      <section class="cs-section cs-reveal" aria-labelledby="cs-overview-title">
        <h2 id="cs-overview-title"><span class="cs-section-num">01.</span>Project Overview</h2>
        <div class="cs-surface-box">
          <p class="cs-lead">${escapeHtml(project.overview)}</p>
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-expertise-title">
        <h2 id="cs-expertise-title"><span class="cs-section-num">02.</span>Core Expertise</h2>
        <div class="cs-expertise-grid">
          ${project.expertise
            .map(
              (item) => `
              <article class="cs-brand-step">
                <div class="cs-brand-step-top">
                  <span class="cs-cs-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      ${APPROACH_ICONS[item.icon] || APPROACH_ICONS.sparkles}
                    </svg>
                  </span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-tools-title">
        <h2 id="cs-tools-title"><span class="cs-section-num">03.</span>Software &amp; Tools</h2>
        <ul class="cs-tools-showcase" aria-label="Editing software and tools">
          ${project.softwareTools
            .map(
              (tool) => `
              <li class="cs-tool-pill">
                <img src="${escapeHtml(tool.icon)}" alt="" width="36" height="36" loading="lazy">
                <span>${escapeHtml(tool.name)}</span>
              </li>
            `
            )
            .join('')}
        </ul>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-workflow-title">
        <h2 id="cs-workflow-title"><span class="cs-section-num">04.</span>Editing Workflow</h2>
        <div class="cs-video-workflow" aria-label="Post-production editing workflow">
          ${project.workflow
            .map(
              (step) => `
              <div class="cs-process-step cs-workflow-step">
                <span>${escapeHtml(step.num)}</span>
                <strong>${escapeHtml(step.label)}</strong>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      ${videosHtml}
      ${beforeAfterHtml}
      ${visualPreviewsHtml}
    `;
  }

  function renderBrandingSections() {
    const approachHtml = `
      <section class="cs-section cs-reveal" aria-labelledby="cs-overview-title">
        <h2 id="cs-overview-title"><span class="cs-section-num">01.</span>Project Overview</h2>
        <div class="cs-surface-box">
          <p class="cs-lead">${escapeHtml(project.overview)}</p>
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-approach-title">
        <h2 id="cs-approach-title"><span class="cs-section-num">02.</span>Design Approach</h2>
        <div class="cs-brand-approach-grid">
          ${project.designApproach
            .map(
              (item, idx) => `
              <article class="cs-brand-step">
                <div class="cs-brand-step-top">
                  <span class="cs-cs-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      ${APPROACH_ICONS[item.icon] || APPROACH_ICONS.sparkles}
                    </svg>
                  </span>
                  <span class="cs-feature-index">0${idx + 1}</span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-sketches-title">
        <div class="cs-section-head-stack">
          <h2 id="cs-sketches-title"><span class="cs-section-num">03.</span>${escapeHtml(project.sketches.heading)}</h2>
          <p class="cs-section-subtitle">${escapeHtml(project.sketches.supportingText)}</p>
        </div>
        <figure>
          <button
            class="cs-landscape-frame cs-clickable-frame"
            type="button"
            data-zoom-trigger
            data-zoom-src="${escapeHtml(project.sketches.image)}"
            data-zoom-alt="${escapeHtml(project.sketches.alt)}"
            data-zoom-title="Concept & Sketches"
            aria-label="Zoom concept and sketches showcase"
          >
            <img loading="lazy" src="${escapeHtml(project.sketches.image)}" alt="${escapeHtml(project.sketches.alt)}">
            <span class="cs-zoom-badge" aria-hidden="true">Click to Zoom ↗</span>
          </button>
          <figcaption class="cs-caption-note">${escapeHtml(project.sketches.caption)}</figcaption>
        </figure>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-logos-title">
        <div class="cs-section-heading">
          <h2 id="cs-logos-title"><span class="cs-section-num">04.</span>Final Logo Collection</h2>
          <span class="cs-exploration-note">Final Identity Showcases · Click Any Logo to Zoom</span>
        </div>
        <div class="cs-logo-gallery">
          ${project.logoCollection
            .map(
              (item) => `
              <article class="cs-logo-card">
                <button
                  class="cs-logo-thumb"
                  type="button"
                  data-zoom-trigger
                  data-zoom-src="${escapeHtml(item.image)}"
                  data-zoom-alt="${escapeHtml(item.alt)}"
                  data-zoom-title="${escapeHtml(item.title)}"
                  aria-label="Zoom ${escapeHtml(item.title)} logo preview"
                >
                  <img
                    loading="lazy"
                    src="${escapeHtml(item.image)}"
                    alt="${escapeHtml(item.alt)}"
                    ${
                      item.focusOrigin
                        ? `style="transform-origin: ${escapeHtml(item.focusOrigin)}; transform: scale(${Number(item.focusScale) || 1});"`
                        : ''
                    }
                  >
                  <span class="cs-zoom-badge" aria-hidden="true">Zoom ↗</span>
                </button>
                <div class="cs-logo-meta">
                  <span class="cs-logo-tag">${escapeHtml(item.tag)}</span>
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.description)}</p>
                </div>
              </article>
            `
            )
            .join('')}
        </div>
      </section>
    `;

    const appsHtml = project.applications?.image
      ? `
      <section class="cs-section cs-reveal" aria-labelledby="cs-final-title">
        <div class="cs-section-head-stack">
          <h2 id="cs-final-title"><span class="cs-section-num">05.</span>${escapeHtml(project.applications.heading)}</h2>
          <p class="cs-section-subtitle">${escapeHtml(project.applications.supportingText)}</p>
        </div>
        <figure>
          <div class="cs-landscape-frame">
            <div class="cs-viewer-toolbar">
              <div class="cs-zoom-controls" aria-label="Image zoom controls">
                <button class="cs-tool-btn" type="button" data-inline-zoom="out" aria-label="Zoom out">−</button>
                <span class="cs-zoom-label" data-inline-zoom-label>100%</span>
                <button class="cs-tool-btn" type="button" data-inline-zoom="in" aria-label="Zoom in">+</button>
                <button class="cs-tool-btn" type="button" data-inline-zoom="reset">Reset</button>
              </div>
              <button class="cs-tool-btn" type="button" data-open-fullscreen>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
                </svg>
                <span>Fullscreen Preview</span>
              </button>
            </div>
            <div class="cs-final-stage" data-final-stage>
              <img src="${escapeHtml(project.applications.image)}" alt="${escapeHtml(project.applications.alt)}" data-final-image>
            </div>
          </div>
          <figcaption class="cs-caption-note">${escapeHtml(project.applications.caption)}</figcaption>
        </figure>
      </section>
    `
      : '';

    return approachHtml + appsHtml;
  }

  // A shorter case study for projects that have written content but no process artwork yet.
  // Image sections appear only when their slot is filled.
  function renderBriefSections() {
    let count = 0;
    const section = (id, heading, body) => `
      <section class="cs-section cs-reveal" aria-labelledby="${id}">
        <h2 id="${id}"><span class="cs-section-num">${String(++count).padStart(2, '0')}.</span>${escapeHtml(heading)}</h2>
        ${body}
      </section>`;
    const pills = (items) => items.map((item) => `<li class="cs-verified-pill">${escapeHtml(item)}</li>`).join('');
    const features = project.featureGroups
      ? `<div class="cs-stack-list">${project.featureGroups
          .map((group) => `
            <div class="cs-stack-group">
              <div class="cs-stack-group-head"><h3>${escapeHtml(group.title)}</h3></div>
              <ul class="cs-verified-feature-list" aria-label="${escapeHtml(group.title)}">${pills(group.items)}</ul>
            </div>`)
          .join('')}</div>`
      : `<div class="cs-features-grid">${project.features
          .map((title, idx) => `
            <article class="cs-feature-item">
              <span class="cs-feature-index">${String(idx + 1).padStart(2, '0')}</span>
              <h3>${escapeHtml(title)}</h3>
            </article>`)
          .join('')}</div>`;
    const zoomable = (image, title) => `
      <figure>
        <button class="cs-landscape-frame cs-clickable-frame" type="button" data-zoom-trigger
          data-zoom-src="${escapeHtml(image.src)}" data-zoom-alt="${escapeHtml(image.alt)}" data-zoom-title="${escapeHtml(title)}" aria-label="Zoom ${escapeHtml(title)}">
          <img loading="lazy" src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}">
          <span class="cs-zoom-badge" aria-hidden="true">Click to Zoom ↗</span>
        </button>
        ${image.caption ? `<figcaption class="cs-caption-note">${escapeHtml(image.caption)}</figcaption>` : ''}
      </figure>`;
    const { wireframes, screenshots, mockup } = project.images;

    return [
      section('cs-overview-title', 'Project Overview', `
        <div class="cs-surface-box"><p class="cs-lead">${escapeHtml(project.overview)}</p></div>
        <article class="cs-cs-card">
          <h3>Design Objective</h3>
          <p>${escapeHtml(project.objective)}</p>
        </article>`),
      section('cs-features-title', project.featuresHeading, features),
      wireframes ? section('cs-wireframes-title', 'Wireframe Exploration', zoomable(wireframes, 'Wireframe Exploration')) : '',
      screenshots?.length ? section('cs-screens-title', 'Screens', screenshots.map((image) => zoomable(image, image.title || 'Screen')).join('')) : '',
      mockup ? section('cs-final-title', 'Final Design', zoomable(mockup, 'Final Design')) : '',
    ].join('');
  }

  function renderCaseStudySections() {
    return `
      <section class="cs-section cs-reveal" aria-labelledby="cs-overview-title">
        <h2 id="cs-overview-title"><span class="cs-section-num">01.</span>Project Overview</h2>
        <div class="cs-surface-box">
          <p class="cs-lead">${escapeHtml(project.overview)}</p>
        </div>

        <div class="cs-two-col">
          <article class="cs-cs-card">
            <div class="cs-cs-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>
              </svg>
            </div>
            <h3>The Challenge</h3>
            <p>${escapeHtml(project.challenge)}</p>
          </article>
          <article class="cs-cs-card">
            <div class="cs-cs-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
              </svg>
            </div>
            <h3>The Solution</h3>
            <p>${escapeHtml(project.solution)}</p>
          </article>
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-features-title">
        <h2 id="cs-features-title"><span class="cs-section-num">02.</span>Key Features</h2>
        <div class="cs-features-grid">
          ${project.features
            .map(
              (feature, idx) => `
              <article class="cs-feature-item">
                <span class="cs-feature-index">0${idx + 1}</span>
                <h3>${escapeHtml(feature.title)}</h3>
                <p>${escapeHtml(feature.description)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-approach-title">
        <h2 id="cs-approach-title"><span class="cs-section-num">03.</span>Design Approach</h2>
        <div class="cs-approach-pillars">
          ${project.approach.pillars
            .map(
              (pillar) => `
              <article class="cs-approach-card">
                <h3>${escapeHtml(pillar.heading)}</h3>
                <p>${escapeHtml(pillar.text)}</p>
              </article>
            `
            )
            .join('')}
        </div>
        <div class="cs-process-flow" aria-label="Design workflow">
          ${project.approach.processSteps
            .map(
              (step) => `
              <div class="cs-process-step">
                <span>${escapeHtml(step.num)}</span>
                <strong>${escapeHtml(step.label)}</strong>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-wireframes-title">
        <div class="cs-section-heading">
          <h2 id="cs-wireframes-title"><span class="cs-section-num">04.</span>Wireframe Exploration</h2>
          <span class="cs-exploration-note">${escapeHtml(project.wireframes.badge)}</span>
        </div>
        <figure>
          <div class="cs-landscape-frame">
            <img loading="lazy" width="1024" height="576" src="${escapeHtml(project.wireframes.image)}" alt="${escapeHtml(project.wireframes.alt)}">
          </div>
          <figcaption class="cs-caption-note">${escapeHtml(project.wireframes.caption)}</figcaption>
        </figure>
      </section>

      <section class="cs-section cs-reveal" aria-labelledby="cs-final-title">
        <h2 id="cs-final-title"><span class="cs-section-num">05.</span>Final Design</h2>
        <figure>
          <div class="cs-landscape-frame">
            <div class="cs-viewer-toolbar">
              <div class="cs-zoom-controls" aria-label="Image zoom controls">
                <button class="cs-tool-btn" type="button" data-inline-zoom="out" aria-label="Zoom out">−</button>
                <span class="cs-zoom-label" data-inline-zoom-label>100%</span>
                <button class="cs-tool-btn" type="button" data-inline-zoom="in" aria-label="Zoom in">+</button>
                <button class="cs-tool-btn" type="button" data-inline-zoom="reset">Reset</button>
              </div>
              <button class="cs-tool-btn" type="button" data-open-fullscreen>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
                </svg>
                <span>Fullscreen Preview</span>
              </button>
            </div>
            <div class="cs-final-stage" data-final-stage>
              <img src="${escapeHtml(project.finalDesign.image)}" alt="${escapeHtml(project.finalDesign.alt)}" data-final-image>
            </div>
          </div>
          <figcaption class="cs-caption-note">${escapeHtml(project.finalDesign.caption)}</figcaption>
        </figure>
      </section>
    `;
  }

  const { defaultModalImage, defaultModalAlt, defaultModalLabel } = caseStudyPreview(project);

  return `
    <header class="cs-topbar">
      <div class="cs-container cs-topbar-inner">
        <a class="cs-back-btn" href="../../#projects-title" data-back-to-portfolio>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          <span>Back to Portfolio</span>
        </a>
        <span class="cs-topbar-index">${escapeHtml(project.indexLabel)}</span>
      </div>
    </header>

    <main class="cs-container cs-main">
      <section class="cs-hero" aria-labelledby="cs-project-title">
        <div class="cs-hero-head">
          <div>
            <p class="cs-eyebrow">${escapeHtml(project.category)}</p>
            <h1 class="cs-title" id="cs-project-title">${escapeHtml(project.title)}</h1>
            <p class="cs-tagline">${escapeHtml(project.tagline)}</p>${project.subtitle ? `<p class="cs-subtitle">${escapeHtml(project.subtitle)}</p>` : ''}
          </div>
          ${
            project.logo
              ? `<img class="cs-hero-logo" src="${escapeHtml(project.logo)}" alt="${escapeHtml(project.logoAlt || project.title)}">`
              : ''
          }
        </div>

        <figure class="cs-showcase-frame${project.logoStage ? ' cs-logo-stage' : ''}"${project.logoStage ? ` style="background: ${escapeHtml(project.logoStage)}"` : ''}>
          <img src="${escapeHtml(project.heroImage)}" alt="${escapeHtml(project.heroAlt)}">
        </figure>

        ${project.layout === 'brief' ? '' : `<div class="cs-meta-strip" aria-label="Project details">
          <div class="cs-meta-item">
            <p class="cs-meta-label">ROLE</p>
            <p class="cs-meta-value">${escapeHtml(project.role)}</p>
          </div>
          <div class="cs-meta-item">
            <p class="cs-meta-label">CATEGORY</p>
            <p class="cs-meta-value">${escapeHtml(project.category)}</p>
          </div>
          <div class="cs-meta-item">
            <p class="cs-meta-label">${escapeHtml(project.metaThirdLabel || 'TOOLS')}</p>
            <p class="cs-meta-value">${escapeHtml(project.tools)}</p>
          </div>
        </div>`}
      </section>

      ${
        project.layout === 'branding'
          ? renderBrandingSections()
          : project.layout === 'video'
            ? renderVideoSections()
            : project.layout === 'dev'
              ? renderDevSections()
              : project.layout === 'brief'
                ? renderBriefSections()
                : renderCaseStudySections()
      }

      ${project.reviewSections.map((section, index) => `
        <section class="cs-section cs-reveal" aria-labelledby="cs-review-${index}">
          <h2 id="cs-review-${index}">${escapeHtml(section.heading)}</h2>
          <div class="cs-surface-box"><p class="cs-lead">${escapeHtml(section.text)}</p></div>
        </section>`).join('')}
      <section class="cs-section cs-reveal" aria-labelledby="cs-cta-title">
        <div class="cs-cta-card">
          <h2 id="cs-cta-title">${escapeHtml(project.cta.heading)}</h2>
          <p>${escapeHtml(project.cta.subheading)}</p>
          <a class="cs-cta-button" href="${escapeHtml(project.cta.href)}" data-cta-contact>
            <span>${escapeHtml(project.cta.label)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>

    <dialog class="cs-lightbox cs-video-lightbox" aria-label="Video player lightbox" data-video-lightbox>
      <div class="cs-lightbox-shell">
        <div class="cs-lightbox-bar">
          <span class="cs-lightbox-title" data-video-modal-title></span>
          <button class="cs-tool-btn" type="button" data-close-video aria-label="Close video player">Close ×</button>
        </div>
        <div class="cs-video-stage">
          <video controls playsinline preload="metadata" data-video-player></video>
        </div>
      </div>
    </dialog>

    <dialog class="cs-lightbox" aria-label="Fullscreen design preview" data-lightbox>
      <div class="cs-lightbox-shell">
        <div class="cs-lightbox-bar">
          <span class="cs-lightbox-title" data-modal-title>${escapeHtml(project.title)} · ${escapeHtml(defaultModalLabel)}</span>
          <div class="cs-zoom-controls">
            <button class="cs-tool-btn" type="button" data-modal-zoom="out" aria-label="Zoom out">−</button>
            <span class="cs-zoom-label" data-modal-zoom-label>100%</span>
            <button class="cs-tool-btn" type="button" data-modal-zoom="in" aria-label="Zoom in">+</button>
            <button class="cs-tool-btn" type="button" data-modal-zoom="reset">Reset</button>
            <button class="cs-tool-btn" type="button" data-close-fullscreen aria-label="Close fullscreen preview">Close ×</button>
          </div>
        </div>
        <div class="cs-lightbox-body">
          <img src="${escapeHtml(defaultModalImage)}" alt="${escapeHtml(defaultModalAlt)}" data-modal-image>
        </div>
      </div>
    </dialog>
  `;
}
