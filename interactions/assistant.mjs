export function mountAssistant(scope) {
  const { listen, setTimeout, clearTimeout, requestAnimationFrame, cancelAnimationFrame, observe, signal, onDispose } = scope;
  const WELCOME_STORAGE_KEY = 'yb_ai_welcome_dismissed';
  const WELCOME_TEXT =
    "Hey! 👋 I'm Yash's AI companion. Let's talk ideas, creativity, or whatever's on your mind.";

  const SMART_ACTION_CARDS = [
    { icon: '💡', label: 'Discuss an Idea', prompt: 'Discuss an Idea' },
    { icon: '🤝', label: 'Explore a Collaboration', prompt: 'Explore a Collaboration' },
    { icon: '💬', label: 'Connect with Yash', prompt: 'Connect with Yash' },
  ];

  const ACTION_LINKS = {
    'discuss-project': {
      type: 'scroll',
      selector: '#contact-title',
      focusSelector: '#name',
      label: 'Discuss My Project',
      primary: true,
    },
    'send-message': {
      type: 'link',
      href: 'mailto:yashbhardwaj.hq@gmail.com?subject=Project%20Inquiry%20for%20Yash%20Bhardwaj',
      label: 'Send a Message',
      primary: true,
    },
    'lets-connect': {
      type: 'link',
      href: 'https://www.linkedin.com/in/yash-bhardwaj-a2453a333',
      external: true,
      label: "Let's Connect",
      primary: true,
    },
    'schedule-call': {
      type: 'link',
      href: 'tel:+919350708106',
      label: 'Connect Over a Call',
    },
    'explore-work': { type: 'scroll', selector: '#projects-title', label: "Explore Yash's Work" },
    projects: { type: 'scroll', selector: '#projects-title', label: "Explore Yash's Work" },
    skills: { type: 'scroll', selector: '#skills-title', label: 'Explore Skills' },
    tools: { type: 'scroll', selector: '#tools-title', label: 'See Tools & Tech' },
    faq: { type: 'scroll', selector: '#faq-title', label: 'Read FAQs' },
    contact: { type: 'scroll', selector: '#contact-title', label: 'Go to Contact' },
    'discuss-opportunity': {
      type: 'link',
      href: 'mailto:yashbhardwaj.hq@gmail.com?subject=Opportunity%20for%20Yash%20Bhardwaj',
      label: 'Send a Message',
      primary: true,
    },
  };

  function createRobotSvg(idPrefix) {
    return `
      <svg class="ai-robot-svg" viewBox="-14 -14 148 154" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="${idPrefix}-auraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.34"/>
            <stop offset="65%" stop-color="#00e5ff" stop-opacity="0.08"/>
            <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="${idPrefix}-bodyGrad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="58%" stop-color="#e5eef8"/>
            <stop offset="100%" stop-color="#9cb2c9"/>
          </radialGradient>
          <radialGradient id="${idPrefix}-headGrad" cx="34%" cy="26%" r="74%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="62%" stop-color="#e8f1fb"/>
            <stop offset="100%" stop-color="#a2b7ce"/>
          </radialGradient>
          <linearGradient id="${idPrefix}-visorGrad" x1="25%" y1="15%" x2="80%" y2="95%">
            <stop offset="0%" stop-color="#192433"/>
            <stop offset="55%" stop-color="#090d14"/>
            <stop offset="100%" stop-color="#04070b"/>
          </linearGradient>
          <radialGradient id="${idPrefix}-shadowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
          </radialGradient>
          <filter id="${idPrefix}-cyanGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <ellipse class="ai-robot-aura" cx="60" cy="60" rx="56" ry="56" fill="url(#${idPrefix}-auraGrad)"/>
        <ellipse class="ai-robot-shadow" cx="60" cy="117" rx="31" ry="6.5" fill="url(#${idPrefix}-shadowGrad)"/>

        <g class="ai-robot-float">
          <g class="ai-robot-tilt">
            <!-- Left Arm -->
            <g class="ai-robot-arm-left">
              <rect x="20" y="72" width="13" height="27" rx="6.5" fill="url(#${idPrefix}-bodyGrad)" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8"/>
              <circle cx="26.5" cy="78" r="2.2" fill="#00e5ff" opacity="0.7"/>
            </g>

            <!-- Right Arm (waves in welcome state) -->
            <g class="ai-robot-arm-right">
              <rect x="87" y="72" width="13" height="27" rx="6.5" fill="url(#${idPrefix}-bodyGrad)" stroke="#ffffff" stroke-opacity="0.65" stroke-width="0.8"/>
              <circle cx="93.5" cy="78" r="2.2" fill="#00e5ff" opacity="0.7"/>
            </g>

            <!-- Rounded 3D Body -->
            <g class="ai-robot-body-breathe">
              <rect x="33" y="68" width="54" height="39" rx="19" fill="url(#${idPrefix}-bodyGrad)" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1"/>
              <path d="M44 74 C53 71, 67 71, 76 74" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
              <circle cx="60" cy="87" r="6.5" fill="#0a1320" stroke="#00e5ff" stroke-width="1.4" stroke-opacity="0.7"/>
              <circle cx="60" cy="87" r="3" fill="#00e5ff" filter="url(#${idPrefix}-cyanGlow)"/>
            </g>

            <g class="ai-robot-head">
              <!-- Antenna -->
              <line x1="60" y1="18" x2="60" y2="9" stroke="#9db2c8" stroke-width="3" stroke-linecap="round"/>
              <circle cx="60" cy="7.5" r="4.2" fill="#00e5ff" filter="url(#${idPrefix}-cyanGlow)"/>
              <circle cx="58.8" cy="6.2" r="1.4" fill="#ffffff" opacity="0.85"/>

              <!-- Side Ear Pods -->
              <rect x="19.5" y="34" width="9" height="20" rx="4.5" fill="#cddae8" stroke="#00e5ff" stroke-opacity="0.5" stroke-width="1"/>
              <rect x="91.5" y="34" width="9" height="20" rx="4.5" fill="#cddae8" stroke="#00e5ff" stroke-opacity="0.5" stroke-width="1"/>

              <!-- Rounded 3D Head -->
              <rect x="24" y="16" width="72" height="54" rx="25" fill="url(#${idPrefix}-headGrad)" stroke="#ffffff" stroke-opacity="0.85" stroke-width="1.2"/>
              <path d="M37 22 C49 18.5, 71 18.5, 83 22" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>

              <!-- Black Digital Visor -->
              <rect x="31" y="25" width="58" height="36" rx="16" fill="url(#${idPrefix}-visorGrad)" stroke="#00e5ff" stroke-opacity="0.55" stroke-width="1.3"/>
              <!-- Glass Specular Reflection -->
              <path d="M37 31 C45 27.5, 58 27.5, 68 29.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.22"/>

              <g class="ai-robot-eyes-gaze">
                <!-- Default Cyan Eyes -->
                <ellipse class="ai-robot-eye ai-robot-eye-left" cx="47.5" cy="41.5" rx="4.8" ry="6.2" fill="#00e5ff" filter="url(#${idPrefix}-cyanGlow)"/>
                <ellipse class="ai-robot-eye ai-robot-eye-right" cx="72.5" cy="41.5" rx="4.8" ry="6.2" fill="#00e5ff" filter="url(#${idPrefix}-cyanGlow)"/>

                <!-- Happy Curved Eyes -->
                <path class="ai-robot-eye-happy" d="M42.5 42.5 Q47.5 36.5 52.5 42.5" stroke="#00e5ff" stroke-width="3" stroke-linecap="round" fill="none" filter="url(#${idPrefix}-cyanGlow)"/>
                <path class="ai-robot-eye-happy" d="M67.5 42.5 Q72.5 36.5 77.5 42.5" stroke="#00e5ff" stroke-width="3" stroke-linecap="round" fill="none" filter="url(#${idPrefix}-cyanGlow)"/>
              </g>

              <!-- Default Smile -->
              <path class="ai-robot-mouth-smile" d="M53.5 50.5 Q60 55 66.5 50.5" stroke="#00e5ff" stroke-width="2.2" stroke-linecap="round" fill="none"/>

              <!-- Speaking Bars -->
              <g class="ai-robot-mouth-speak">
                <rect class="ai-speak-bar" x="53" y="49" width="3" height="6" rx="1.5" fill="#00e5ff"/>
                <rect class="ai-speak-bar" x="58.5" y="48" width="3" height="8" rx="1.5" fill="#00e5ff"/>
                <rect class="ai-speak-bar" x="64" y="49" width="3" height="6" rx="1.5" fill="#00e5ff"/>
              </g>

              <!-- Confused Mouth -->
              <path class="ai-robot-mouth-confused" d="M53 52 Q56.5 49 60 52 Q63.5 55 67 51" stroke="#ffd27d" stroke-width="2.2" stroke-linecap="round" fill="none"/>

              <!-- Hi Greeting Pill (welcome state) -->
              <g class="ai-robot-hi-badge">
                <rect x="76" y="1" width="32" height="17" rx="8.5" fill="#0d1826" stroke="#00e5ff" stroke-width="1.3"/>
                <text x="92" y="12.5" text-anchor="middle" fill="#00e5ff" font-size="9.5" font-weight="700" font-family="Poppins, sans-serif">Hi!</text>
              </g>

              <!-- Thinking Indicator Pill -->
              <g class="ai-robot-thinking-badge">
                <rect x="78" y="4" width="30" height="16" rx="8" fill="#0d1826" stroke="#00e5ff" stroke-width="1.2"/>
                <circle class="ai-think-dot" cx="86" cy="12" r="2.1" fill="#00e5ff"/>
                <circle class="ai-think-dot" cx="93" cy="12" r="2.1" fill="#00e5ff"/>
                <circle class="ai-think-dot" cx="100" cy="12" r="2.1" fill="#00e5ff"/>
              </g>

              <!-- Error / Confused Badge -->
              <g class="ai-robot-error-badge">
                <circle cx="96" cy="14" r="10" fill="#17202e" stroke="#ffd27d" stroke-width="1.3"/>
                <text x="96" y="18" text-anchor="middle" fill="#ffd27d" font-size="12" font-weight="700" font-family="Poppins, sans-serif">?</text>
              </g>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  function initAssistant() {
    if (document.querySelector('.ai-companion')) return;

    const root = document.createElement('aside');
    root.className = 'ai-companion';
    root.dataset.state = 'idle';
    root.setAttribute('aria-label', 'AI Portfolio Assistant');

    root.innerHTML = `
      <div class="ai-panel" role="dialog" aria-modal="false" aria-labelledby="ai-assistant-title" aria-hidden="true">
        <header class="ai-panel-header">
          <div class="ai-header-brand">
            <div class="ai-mini-avatar" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="6" width="16" height="12" rx="6" fill="#09111b" stroke="#00e5ff" stroke-width="1.6"/>
                <circle cx="9.5" cy="11.5" r="1.6" fill="#00e5ff"/>
                <circle cx="14.5" cy="11.5" r="1.6" fill="#00e5ff"/>
                <path d="M9.5 14.8 Q12 16.5 14.5 14.8" stroke="#00e5ff" stroke-width="1.4" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="ai-header-copy">
              <h2 class="ai-header-title" id="ai-assistant-title">Yash's AI Companion</h2>
              <p class="ai-header-status"><span class="ai-status-dot" aria-hidden="true"></span><span class="ai-status-text">Online</span></p>
            </div>
          </div>
          <div class="ai-header-actions">
            <button class="ai-icon-btn" type="button" data-action="restart" aria-label="Restart conversation" title="Restart conversation">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>
              </svg>
            </button>
            <button class="ai-icon-btn" type="button" data-action="minimize" aria-label="Minimize chat" title="Minimize">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <button class="ai-icon-btn" type="button" data-action="close" aria-label="Close chat" title="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>
              </svg>
            </button>
          </div>
        </header>

        <div class="ai-messages" role="log" aria-live="polite" aria-relevant="additions"></div>

        <div class="ai-starter-actions" aria-label="Quick actions" hidden></div>

        <form class="ai-form">
          <input class="ai-input" type="text" maxlength="500" autocomplete="off" placeholder="What's on your mind?" aria-label="What's on your mind?">
          <button class="ai-send-btn" type="submit" aria-label="Send message" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </form>
      </div>

      <div class="ai-welcome">
        <button class="ai-welcome-text" type="button" aria-label="${WELCOME_TEXT} Open chat">${WELCOME_TEXT}</button>
        <button class="ai-welcome-close" type="button" aria-label="Dismiss welcome message">×</button>
      </div>

      <div class="ai-dock">
        <button class="ai-launcher" type="button" aria-label="Open AI portfolio assistant" aria-expanded="false">
          ${createRobotSvg('yb-ai')}
        </button>
      </div>
    `;

    document.body.appendChild(root);

    const panel = root.querySelector('.ai-panel');
    const messagesEl = root.querySelector('.ai-messages');
    const starterEl = root.querySelector('.ai-starter-actions');
    const form = root.querySelector('.ai-form');
    const input = root.querySelector('.ai-input');
    const sendBtn = root.querySelector('.ai-send-btn');
    const welcomeEl = root.querySelector('.ai-welcome');
    const welcomeCloseBtn = root.querySelector('.ai-welcome-close');
    const launcherBtn = root.querySelector('.ai-launcher');
    const statusTextEl = root.querySelector('.ai-status-text');
    const mobileChat = window.matchMedia('(max-width: 700px), (max-width: 1100px) and (pointer: coarse)');
    const visualViewport = window.visualViewport;
    const page = document.documentElement;

    let isOpen = false;
    let isBusy = false;
    let activeRequest = null;
    let stateResetTimer = null;
    let focusTimer = null;
    let welcomeTimer = null;
    let starterHideTimer = null;
    let overlapTimer = null;
    let topDockReady = false;
    let welcomeReady = false;
    let viewportFrame = 0;
    let lockedPageY = null;
    let followLatest = true;
    let history = [];
    let failedTurn = null;
    let lastAnswer = null;
    let retryUntil = 0;
    let fallbackKnowledge;
    const askedLower = new Set();
    onDispose(() => {
      const request = activeRequest;
      activeRequest = null;
      request?.abort();
      isOpen = false;
      syncMobileChat();
      root.remove();
    });

    const STATUS_LABELS = {
      idle: 'Online',
      welcome: 'Hi! Ready to help',
      hover: 'Ready to chat',
      listening: 'Listening...',
      thinking: 'Thinking...',
      answering: 'Replying...',
      error: 'Hmm, try again',
    };

    function setRobotState(nextState, resetAfterMs = 0) {
      clearTimeout(stateResetTimer);
      root.dataset.state = nextState;
      statusTextEl.textContent = STATUS_LABELS[nextState] || 'Online';

      if (resetAfterMs > 0) {
        stateResetTimer = setTimeout(() => {
          if (isBusy) return;
          setRobotState(isOpen && document.activeElement === input ? 'listening' : 'idle');
        }, resetAfterMs);
      }
    }

    function dismissWelcome(persist = true) {
      clearTimeout(welcomeTimer);
      welcomeReady = false;
      welcomeEl.classList.remove('is-visible');
      if (persist) {
        try {
          sessionStorage.setItem(WELCOME_STORAGE_KEY, '1');
        } catch {
          // Ignore storage restrictions.
        }
      }
      if (root.dataset.state === 'welcome') {
        setRobotState('idle');
      }
    }

    function scrollMessagesToBottom() {
      if (mobileChat.matches) {
        followLatest = true;
        messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: 'instant' });
        return;
      }
      messagesEl.scrollTo({ top: messagesEl.scrollHeight, behavior: 'smooth' });
    }

    function syncMobileChat() {
      viewportFrame = 0;
      if (!isOpen || !mobileChat.matches) {
        root.style.removeProperty('--ai-visible-height');
        root.style.removeProperty('--ai-viewport-inset');
        if (lockedPageY !== null) {
          page.classList.remove('ai-chat-scroll-locked');
          page.style.removeProperty('--ai-page-top');
          window.scrollTo({ top: lockedPageY, behavior: 'instant' });
          lockedPageY = null;
        }
        return;
      }

      if (lockedPageY === null) {
        lockedPageY = window.scrollY;
        page.style.setProperty('--ai-page-top', `${-lockedPageY}px`);
        page.classList.add('ai-chat-scroll-locked');
      }

      // Pinch zoom also shrinks the visual viewport. Leave the panel in place while zoomed.
      if (visualViewport && Math.abs(visualViewport.scale - 1) > 0.01) return;

      const visibleHeight = visualViewport?.height ?? window.innerHeight;
      if (visibleHeight <= 0) return;
      const visibleBottom = visibleHeight + (visualViewport?.offsetTop ?? 0);
      const bottomInset = Math.max(0, page.clientHeight - visibleBottom);
      root.style.setProperty('--ai-visible-height', `${visibleHeight}px`);
      root.style.setProperty('--ai-viewport-inset', `${bottomInset}px`);
    }

    function scheduleViewportSync() {
      if (isOpen && !viewportFrame) {
        viewportFrame = requestAnimationFrame(syncMobileChat);
      }
    }

    function triggerAction(actionKey) {
      const targetMeta = ACTION_LINKS[actionKey];
      if (!targetMeta || targetMeta.type !== 'scroll') return;
      const targetEl = document.querySelector(targetMeta.selector);
      if (!targetEl) return;

      if (mobileChat.matches) {
        closePanel(true);
      }
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

      if (targetMeta.focusSelector) {
        const focusEl = document.querySelector(targetMeta.focusSelector);
        if (focusEl) {
          setTimeout(() => focusEl.focus({ preventScroll: true }), 420);
        }
      }
    }

    function clearDynamicSuggestions() {
      messagesEl.querySelectorAll('.ai-dynamic-suggestions').forEach((container) => {
        container.querySelectorAll('button').forEach((b) => { b.disabled = true; });
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          container.remove();
          return;
        }
        container.classList.add('is-fading');
        setTimeout(() => container.remove(), 180);
      });
    }

    function hideStarterActions() {
      if (starterEl.hidden || starterEl.classList.contains('is-hiding')) return;
      starterEl.querySelectorAll('.ai-action-card').forEach((b) => { b.disabled = true; });
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        starterEl.hidden = true;
        return;
      }
      starterEl.classList.add('is-hiding');
      clearTimeout(starterHideTimer);
      starterHideTimer = setTimeout(() => {
        starterEl.hidden = true;
        starterEl.classList.remove('is-hiding');
      }, 200);
    }

    // Besides this site, only these verified work profiles become links.
    const WORK_PROFILES = [
      'https://www.youtube.com/@BharatCapitalClub',
      'https://www.youtube.com/@futurestackacademy',
      'https://www.instagram.com/solariotechglobal/',
      'https://www.instagram.com/bccofficial26/',
    ];

    /** Writes a reply as text, turning https links to this site or those profiles into real links. Never parses HTML. */
    function setReplyText(bubble, text) {
      let done = 0;
      for (const match of text.matchAll(/https:\/\/[^\s<>"'`()\[\]{}]+/g)) {
        const address = match[0].replace(/[.,;:!?*_।]+$/, '');
        let url;
        try { url = new URL(address); } catch { continue; }
        const trusted = url.hostname === 'yashbdev.github.io' || WORK_PROFILES.includes(`${url.origin}${url.pathname.replace(/\/?$/, url.hostname === 'www.instagram.com' ? '/' : '')}`);
        if (url.protocol !== 'https:' || !trusted || url.port || url.username || url.password) continue;
        const link = document.createElement('a');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = address;
        bubble.append(text.slice(done, match.index), link);
        done = match.index + address.length;
      }
      bubble.append(text.slice(done));
    }

    function appendMessage(role, text, options = {}) {
      const { suggestedLinks = [], suggestions = [], isError = false } = options;

      const wrapper = document.createElement('div');
      wrapper.className = `ai-msg is-${role}${isError ? ' is-error' : ''}`;

      const bubble = document.createElement('div');
      bubble.className = 'ai-bubble';
      if (role === 'assistant') setReplyText(bubble, String(text));
      else bubble.textContent = text;
      wrapper.appendChild(bubble);

      if (role === 'assistant' && suggestedLinks.length > 0) {
        const actions = document.createElement('div');
        actions.className = 'ai-msg-actions';
        for (const key of suggestedLinks) {
          const meta = ACTION_LINKS[key];
          if (!meta) continue;
          if (meta.type === 'link') {
            const link = document.createElement('a');
            link.className = `ai-nav-btn${meta.primary ? ' is-primary' : ''}`;
            link.href = meta.href;
            if (meta.external) {
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
            }
            link.textContent = `${meta.label} →`;
            actions.appendChild(link);
          } else {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `ai-nav-btn${meta.primary ? ' is-primary' : ''}`;
            btn.textContent = `${meta.label} →`;
            btn.dataset.chatAction = key;
            actions.appendChild(btn);
          }
        }
        if (actions.children.length > 0) {
          wrapper.appendChild(actions);
        }
      }

      if (role === 'assistant' && suggestions.length > 0) {
        const validSuggestions = suggestions
          .filter((s) => typeof s === 'string' && s.trim() && !askedLower.has(s.trim().toLowerCase()))
          .slice(0, 3);

        if (validSuggestions.length > 0) {
          const sugWrap = document.createElement('div');
          sugWrap.className = 'ai-dynamic-suggestions';
          sugWrap.setAttribute('aria-label', 'Suggested follow-ups');
          for (const label of validSuggestions) {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'ai-chip';
            chip.textContent = label;
            chip.dataset.chatFollowup = label;
            sugWrap.appendChild(chip);
          }
          wrapper.appendChild(sugWrap);
        }
      }

      messagesEl.appendChild(wrapper);
      scrollMessagesToBottom();
      return wrapper;
    }

    function showTypingIndicator() {
      const indicator = document.createElement('div');
      indicator.className = 'ai-msg is-assistant ai-typing-wrap';
      indicator.innerHTML = '<div class="ai-typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>';
      messagesEl.appendChild(indicator);
      scrollMessagesToBottom();
      return indicator;
    }

    function syncComposer() {
      sendBtn.disabled = isBusy || !input.value.trim();
      starterEl.querySelectorAll('.ai-action-card').forEach((card) => {
        card.disabled = isBusy;
      });
      messagesEl.querySelectorAll('.ai-dynamic-suggestions .ai-chip').forEach((chip) => {
        chip.disabled = isBusy;
      });
    }

    function renderStarterActions() {
      clearTimeout(starterHideTimer);
      starterEl.classList.remove('is-hiding');
      const cards = SMART_ACTION_CARDS.map((item) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'ai-action-card';
        button.dataset.prompt = item.prompt;
        button.innerHTML = `<span class="ai-action-icon" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
        return button;
      });
      starterEl.replaceChildren(...cards);
      starterEl.hidden = false;
    }

    function seedInitialGreeting() {
      activeRequest?.abort();
      activeRequest = null;
      isBusy = false;
      input.value = '';
      messagesEl.replaceChildren();
      history = [];
      failedTurn = null;
      lastAnswer = null;
      askedLower.clear();
      appendMessage('assistant', WELCOME_TEXT);
      renderStarterActions();
      syncComposer();
    }

    /** True when page text or a control is visible under any part of this screen area. */
    function coversContent(area) {
      const shows = (el, box) => {
        const left = Math.max(area.left, box.left);
        const right = Math.min(area.right, box.right);
        const top = Math.max(area.top, box.top);
        const bottom = Math.min(area.bottom, box.bottom);
        if (right - left < 2 || bottom - top < 2) return false;
        // Rules out clipped content, such as a closed FAQ answer.
        return document.elementsFromPoint((left + right) / 2, (top + bottom) / 2)
          .some((hit) => !root.contains(hit) && (hit === el || el.contains(hit)));
      };
      const range = document.createRange();
      for (const el of document.querySelectorAll('.site :is(h1,h2,h3,p,li,label,address,a,button,input,textarea,iframe,.tools-marquee)')) {
        const box = el.getBoundingClientRect();
        if (box.bottom <= area.top || box.top >= area.bottom || box.right <= area.left || box.left >= area.right) continue;
        // The tools strip scrolls by itself, so all of it counts.
        if (el.matches('a,button,input,textarea,iframe,.tools-marquee')) {
          if (shows(el, box)) return true;
          continue;
        }
        // Text is measured line by line, so the empty end of a short line stays free.
        range.selectNodeContents(el);
        for (const line of range.getClientRects()) if (shows(el, line)) return true;
      }
      return false;
    }

    /** Keep the bubble and the robot off the page's text and controls. */
    function syncOverlap() {
      if (isOpen) return;
      if (welcomeReady) {
        // Measured from the launcher, because the bubble slides while it appears.
        const dock = root.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = welcomeEl;
        const right = dock.left - 12;
        const bottom = dock.bottom - 14;
        const clear = !root.classList.contains('is-stage-active') &&
          !coversContent({ left: right - width - 6, right, top: bottom - height - 6, bottom: bottom + 6 });
        if (clear && !welcomeEl.classList.contains('is-visible')) setRobotState('welcome', 2400);
        welcomeEl.classList.toggle('is-visible', clear);
      }
      const dock = root.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = launcherBtn;
      // The robot does not fill its button, so a small margin is ignored.
      // Phones and touch tablets: the robot keeps one size while it follows the page.
      if (window.matchMedia('(max-width: 700px), (max-width: 1100px) and (pointer: coarse)').matches) {
        root.classList.remove('is-tucked');
        return;
      }
      root.classList.toggle('is-tucked', coversContent({
        left: dock.right - width + 6, right: dock.right - 4, top: dock.bottom - height + 6, bottom: dock.bottom - 4,
      }));
    }

    function playWelcomeWave() {
      if (isBusy) return;
      if (root.dataset.state === 'welcome') {
        root.dataset.state = 'idle';
        void root.offsetWidth;
      }
      setRobotState('welcome', 2100);
    }

    function openPanel() {
      isOpen = true;
      clearTimeout(focusTimer);
      dismissWelcome(true);
      root.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      launcherBtn.setAttribute('aria-expanded', 'true');
      syncMobileChat();
      if (mobileChat.matches) scrollMessagesToBottom();
      playWelcomeWave();
      focusTimer = setTimeout(() => {
        if (isOpen) {
          input.focus({ preventScroll: true });
        }
      }, 220);
    }

    function closePanel(minimizeOnly = false) {
      isOpen = false;
      clearTimeout(focusTimer);
      clearTimeout(stateResetTimer);
      if (document.activeElement === input || root.contains(document.activeElement)) {
        input.blur();
      }
      root.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      launcherBtn.setAttribute('aria-expanded', 'false');
      cancelAnimationFrame(viewportFrame);
      syncMobileChat();
      syncMobileTopDock?.();
      if (!minimizeOnly) {
        dismissWelcome(true);
      }
      setRobotState(isBusy ? 'thinking' : 'idle');
      syncOverlap();
    }

    function connectionMessage(message) {
      if (/\p{Script=Devanagari}/u.test(message)) return 'अभी Gemini से कनेक्ट नहीं हो पा रहा है। थोड़ी देर में फिर कोशिश करेंगे?';
      if (/\b(kya|kaise|bhai|yaar|chahiye|aap|mujhe|haan|nahi|hai|kitna)\b/i.test(message)) {
        return 'Abhi Gemini se connect nahi ho paa raha. Thodi der mein phir try karoge?';
      }
      return "I can't reach Gemini right now. Could you try again in a bit?";
    }

    class ChatReplyError extends Error {}

    function retryTimeLeft() {
      try {
        retryUntil = Math.max(retryUntil, Number(sessionStorage.getItem('yb-chat-retry-until')) || 0);
      } catch {
        // Keep the cooldown in memory when storage is restricted.
      }
      return Math.max(0, Math.ceil((retryUntil - Date.now()) / 1000));
    }

    async function offlineReply(message, seconds = 0) {
      let notice = connectionMessage(message);
      try {
        const { portfolioFallback, rateLimitMessage } = await import('../chat-fallback.js');
        if (seconds) notice = rateLimitMessage(message, seconds);
        fallbackKnowledge ??= fetch('/portfolio-knowledge.json?v=8', { signal }).then(response => {
          if (!response.ok) throw new Error('Portfolio facts unavailable');
          return response.json();
        });
        const result = portfolioFallback(message, await fallbackKnowledge, notice);
        if (result) return result;
      } catch {
        fallbackKnowledge = undefined;
      }
      throw new ChatReplyError(notice);
    }

    async function requestReply(message, signal) {
      const { protocol, hostname } = window.location;
      const localHost = ['localhost', '127.0.0.1', '[::1]'].includes(hostname) || hostname.endsWith('.localhost');
      const hostedEndpoint = localHost ? '' : document.querySelector('meta[name="portfolio-chat-api"]')?.content.trim();
      const offline = window.YBPWA?.isOffline?.() || navigator.onLine === false;
      if (offline) window.YBPWA?.showToast?.('chatbot');
      const cooldown = retryTimeLeft();
      if (cooldown || offline || protocol === 'file:' || (!hostedEndpoint && hostname.endsWith('.github.io'))) {
        return offlineReply(message, cooldown);
      }

      let response;
      try {
        response = await fetch(hostedEndpoint || '/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, history }),
          credentials: 'omit',
          redirect: 'error',
          signal,
        });
      } catch (error) {
        if (!signal.aborted) await window.YBPWA?.reportNetworkFailure?.('chatbot');
        return offlineReply(message);
      }

      const data = await response.json().catch(() => null);
      if (response.status === 429 || response.status === 503) {
        const fallback = await import('../chat-fallback.js').catch(() => null);
        const header = response.headers.get('Retry-After');
        let seconds = fallback?.retryAfterSeconds(header) || 0;
        if (!seconds && header) {
          const numeric = Number(header);
          if (Number.isFinite(numeric) && numeric > 0) {
            seconds = Math.ceil(numeric);
          } else {
            const parsedDate = Date.parse(header);
            if (Number.isFinite(parsedDate)) {
              seconds = Math.max(1, Math.ceil((parsedDate - Date.now()) / 1000));
            }
          }
        }
        if (response.status === 429 && !seconds) seconds = 60;
        if (seconds > 0) {
          retryUntil = Math.max(retryUntil, Date.now() + seconds * 1000);
          try {
            sessionStorage.setItem('yb-chat-retry-until', String(retryUntil));
          } catch {
            // Keep the cooldown in memory when storage is restricted.
          }
        }
        if (!data?.reply) return offlineReply(message, seconds);
      }
      if ((response.status === 429 || response.status >= 500) && data?.mode === 'fallback' &&
        typeof data.reply === 'string' && data.reply.trim()) {
        return data;
      }
      if (!response.ok && typeof data?.reply === 'string' && data.reply.trim()) {
        throw new ChatReplyError(data.reply);
      }
      if (response.ok && ['gemini', 'clarification'].includes(data?.mode) &&
        typeof data.reply === 'string' && data.reply.trim()) {
        return data;
      }
      return offlineReply(message);
    }

    async function sendMessage(rawText, options = {}) {
      const { sourceButton = null } = options;
      const message = rawText.trim();
      if (!message || isBusy) return;
      const normalized = message.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
      if (lastAnswer?.message === normalized && Date.now() - lastAnswer.at < 8000) {
        syncComposer();
        return;
      }
      if (message.length > 500) {
        appendMessage('assistant', 'Could you shorten that to 500 characters?', { isError: true });
        input.value = message;
        syncComposer();
        return;
      }

      const request = new AbortController();
      activeRequest = request;
      isBusy = true;
      const timeout = setTimeout(() => request.abort(), 14500);

      askedLower.add(message.toLowerCase());

      syncComposer();
      if (failedTurn?.message === message) {
        failedTurn.errorBubble.remove();
      } else {
        appendMessage('user', message);
      }
      failedTurn = null;
      setRobotState('thinking');
      const typingEl = showTypingIndicator();

      try {
        const result = await requestReply(message, request.signal);
        if (activeRequest !== request) return;
        typingEl.remove();

        if (sourceButton?.classList?.contains('ai-action-card')) {
          sourceButton.remove();
          if (starterEl.querySelectorAll('.ai-action-card').length === 0) {
            hideStarterActions();
          }
        } else if (sourceButton?.classList?.contains('ai-chip')) {
          const parent = sourceButton.parentElement;
          sourceButton.remove();
          if (parent && parent.children.length === 0) parent.remove();
        } else {
          hideStarterActions();
          clearDynamicSuggestions();
        }

        const validLinks = Array.isArray(result.suggestedLinks)
          ? result.suggestedLinks.filter((k) => Boolean(ACTION_LINKS[k])).slice(0, 3)
          : [];
        const validSuggestions = Array.isArray(result.suggestions) ? result.suggestions.slice(0, 3) : [];
        if (validSuggestions.length > 0 && sourceButton?.classList?.contains('ai-chip')) {
          clearDynamicSuggestions();
        }

        appendMessage('assistant', result.reply, {
          suggestedLinks: validLinks,
          suggestions: result.mode === 'clarification' ? [] : validSuggestions,
        });

        if (result.mode === 'gemini') {
          history = [...history, { role: 'user', text: message }, { role: 'assistant', text: result.reply.slice(0, 500) }].slice(-12);
        }
        lastAnswer = { message: normalized, at: Date.now() };
        setRobotState('answering', 1800);
      } catch (error) {
        if (activeRequest !== request) return;
        typingEl.remove();
        const reply = error instanceof ChatReplyError ? error.message : connectionMessage(message);
        const errorBubble = appendMessage('assistant', reply, { isError: true });
        failedTurn = { message, errorBubble };
        if (!input.value) input.value = message;
        setRobotState('error', 2600);
      } finally {
        clearTimeout(timeout);
        if (activeRequest === request) {
          activeRequest = null;
          isBusy = false;
          syncComposer();
        }
      }
    }

    listen(window, 'resize', scheduleViewportSync);
    listen(visualViewport, 'resize', scheduleViewportSync);
    listen(visualViewport, 'scroll', scheduleViewportSync);
    listen(mobileChat, 'change', scheduleViewportSync);

    listen(messagesEl, 'click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.chatAction) triggerAction(button.dataset.chatAction);
      if (button.dataset.chatFollowup && !isBusy) {
        sendMessage(button.dataset.chatFollowup, { sourceButton: button });
      }
    });

    listen(messagesEl, 'scroll', () => {
      if (isOpen && mobileChat.matches) {
        followLatest = messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight < 24;
      }
    }, { passive: true });

    if ('ResizeObserver' in window) {
      observe(new ResizeObserver(() => {
        if (isOpen && mobileChat.matches && followLatest) scrollMessagesToBottom();
      })).observe(messagesEl);
    } else {
      listen(panel, 'transitionend', (event) => {
        if (isOpen && mobileChat.matches && followLatest && event.propertyName === 'height') {
          scrollMessagesToBottom();
        }
      });
    }

    seedInitialGreeting();

    // Welcome bubble after 3 seconds unless already dismissed.
    let wasDismissed = false;
    try {
      wasDismissed = sessionStorage.getItem(WELCOME_STORAGE_KEY) === '1';
    } catch {
      wasDismissed = false;
    }

    const isMobileWelcomeSuppressed = () =>
      mobileChat.matches || window.matchMedia('(max-width: 1100px)').matches;

    if (!wasDismissed && !isMobileWelcomeSuppressed()) {
      welcomeTimer = setTimeout(() => {
        if (isOpen || isMobileWelcomeSuppressed()) return;
        welcomeReady = true;
        syncOverlap();
      }, 3000);
    }

    // The robot moves between the contact links and the corner. It glides there instead of jumping.
    const setTopDock = (topPx) => {
      const docked = topPx !== null;
      const changes = docked !== root.classList.contains('is-mobile-top');
      const glide = changes && topDockReady && !isOpen && !root.classList.contains('is-stage-active') &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const before = glide ? launcherBtn.getBoundingClientRect().top : 0;
      if (docked) root.style.setProperty('--ai-mobile-top', `${topPx}px`);
      else root.style.removeProperty('--ai-mobile-top');
      root.classList.toggle('is-mobile-top', docked);
      if (!glide) return;
      const distance = before - launcherBtn.getBoundingClientRect().top;
      // 'backwards' holds the starting place until the animation is under way.
      launcherBtn.animate?.([{ translate: `0 ${distance}px` }, { translate: '0 0' }],
        { duration: 560, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'backwards' });
    };

    const syncMobileTopDock = () => {
      // Two thresholds, so small scrolls around one point do not send it back and forth.
      const limit = root.classList.contains('is-mobile-top') ? 120 : 80;
      const contactLinks = document.querySelector('address.contact-links');
      if (isOpen || !contactLinks || !window.matchMedia('(max-width: 700px)').matches || window.scrollY > limit) {
        setTopDock(null);
        return;
      }
      const rect = contactLinks.getBoundingClientRect();
      const launcherH = launcherBtn.offsetHeight || 66;
      // Under 390px the contact row reaches the robot's side of the screen, so it starts just below the row.
      // The button's empty top edge may overlap the row's lower padding; the drawn robot stays clear.
      const startPx = window.innerWidth < 390 ? rect.bottom - 10 : rect.top + (rect.height - launcherH) / 2;
      setTopDock(Math.max(12, Math.round(startPx)));
    };
    listen(window, 'scroll', syncMobileTopDock, { passive: true });
    listen(window, 'resize', syncMobileTopDock);
    syncMobileTopDock();
    topDockReady = true;

    // Checked a few times a second while scrolling, and once more when it stops.
    const scheduleOverlap = () => {
      if (overlapTimer) return;
      overlapTimer = setTimeout(() => {
        overlapTimer = null;
        syncOverlap();
      }, 120);
    };
    listen(window, 'scroll', scheduleOverlap, { passive: true });
    listen(window, 'resize', scheduleOverlap);
    listen(document, 'transitionend', (event) => {
      if (!root.contains(event.target)) scheduleOverlap();
    });
    scheduleOverlap();

    listen(mobileChat, 'change', () => {
      syncMobileTopDock();
      if (isMobileWelcomeSuppressed()) {
        dismissWelcome(false);
      }
    });

    listen(launcherBtn, 'click', () => {
      if (isOpen) {
        closePanel(true);
      } else {
        openPanel();
      }
    });

    listen(launcherBtn, 'pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (!isBusy && root.dataset.state === 'idle') {
        setRobotState('hover');
      }
    });

    listen(launcherBtn, 'pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (!isBusy && root.dataset.state === 'hover') {
        setRobotState(isOpen && document.activeElement === input ? 'listening' : 'idle');
      }
    });

    listen(welcomeEl, 'click', (event) => {
      if (event.target.closest('.ai-welcome-close')) return;
      openPanel();
    });

    listen(welcomeCloseBtn, 'click', (event) => {
      event.stopPropagation();
      dismissWelcome(true);
    });

    listen(panel.querySelector('[data-action="minimize"]'), 'click', () => closePanel(true));
    listen(panel.querySelector('[data-action="close"]'), 'click', () => closePanel(false));
    listen(panel.querySelector('[data-action="restart"]'), 'click', () => {
      seedInitialGreeting();
      playWelcomeWave();
      input.focus({ preventScroll: true });
    });

    listen(starterEl, 'click', (event) => {
      const card = event.target.closest('.ai-action-card');
      if (!card || isBusy) return;
      sendMessage(card.dataset.prompt || card.textContent, { sourceButton: card });
    });

    listen(input, 'input', () => {
      syncComposer();
      if (input.value.trim().length > 0) {
        hideStarterActions();
      }
      if (!isBusy) {
        setRobotState(input.value.trim().length > 0 ? 'listening' : 'idle');
      }
    });

    listen(input, 'focus', () => {
      if (isOpen && mobileChat.matches) scrollMessagesToBottom();
      if (!isBusy && isOpen && root.dataset.state !== 'welcome') {
        setRobotState('listening');
      }
    });

    listen(input, 'blur', () => {
      if (!isBusy && root.dataset.state === 'listening') {
        setRobotState('idle');
      }
    });

    listen(form, 'submit', (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text || isBusy) return;
      input.value = '';
      sendBtn.disabled = true;
      sendMessage(text);
    });

    listen(document, 'keydown', (event) => {
      if (event.key === 'Escape' && isOpen) {
        closePanel(true);
        launcherBtn.focus({ preventScroll: true });
      }
    });
  }

  function scheduleMount() {
    if ('requestIdleCallback' in window) {
      const idle = window.requestIdleCallback(() => {
        if (!signal.aborted) initAssistant();
      }, { timeout: 600 });
      onDispose(() => window.cancelIdleCallback(idle));
    } else {
      setTimeout(initAssistant, 120);
    }
  }

  if (document.readyState === 'loading') {
    listen(document, 'DOMContentLoaded', scheduleMount, { once: true });
  } else {
    scheduleMount();
  }
}
