export function HomeContent() {
  return (
    <div className="site">
      <header className="site-header container">
        <div className="header-main">
          <p className="brand">Design by <span className="accent">Yash Bhardwaj</span></p>
          <a className="cv-button glass" href="assets/Yash-Bhardwaj-Resume-2026.pdf" download="Yash-Bhardwaj-Resume-2026.pdf">
            <span className="download-icon"><img src="assets/icon-download.svg" alt="" /></span>
            Get Resume
          </a>
        </div>
        <nav className="socials" aria-label="Social profiles">
          <a className="social-link" href="https://www.instagram.com/yashbhardwaj.001?hvrq=MTB4dXVrc3h6a3p0NA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram Yash Bhardwaj"><img src="assets/social-instagram old.svg" alt="" /></a>
          <a className="social-link linkedin" href="https://www.linkedin.com/in/yash-bhardwaj-a2453a333?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Yash Bhardwaj"><img src="assets/social-ring.svg" alt="" /><img className="linkedin-icon" src="assets/social-linkedin.svg" alt="" /></a>
          <a className="social-link" href="mailto:yb500789@gmail.com" aria-label="Email Yash Bhardwaj"><img src="assets/social-email.png" alt="" /></a>
        </nav>
      </header>

      <main className="container">
        <section className="intro" aria-labelledby="page-title">
          <div className="hero">
            <div className="hero-panel" aria-hidden="true">
              <img className="hero-texture" src="assets/hero-texture.png" alt="" />
              <img className="hero-glow hero-glow-top" src="assets/hero-glow-top.svg" alt="" />
              <img className="hero-glow hero-glow-bottom" src="assets/hero-glow-bottom.svg" alt="" />
            </div>
            <p className="hero-kicker">DESIGN <span>/</span> Figma <span>/</span> Premiere Pro &amp; After Effects</p>
            <p className="hero-year">2021–Present</p>
            <h1 id="page-title">Yash Bhardwaj</h1>
            <img className="hero-orbit" src="assets/hero-orbit.svg" alt="" />
            <img className="hero-star" src="assets/hero-star.svg" alt="" />
            <img className="hero-designer" src="assets/hero-designer.png" alt="3D illustration representing UI/UX designer Yash Bhardwaj working on digital interfaces" />
            <img className="hero-planet" src="assets/hero-planet.png" alt="" />
            <div className="hero-tools">
              <p>UI Design Project Organization</p>
              <ul aria-label="Design tools">
                <li className="figma-tool"><img src="assets/tool-figma.svg" alt="Figma" /></li>
                <li><img src="assets/tool-photoshop.svg" alt="Adobe Photoshop" /></li>
                <li><img src="assets/tool-illustrator.svg" alt="Adobe Illustrator" /></li>
                <li><img src="assets/tool-premiere-pro.svg" alt="Adobe Premiere Pro" /></li>
                <li><img src="assets/tool-after-effects.svg" alt="Adobe After Effects" /></li>
              </ul>
            </div>
            <div className="slashes slashes-top" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div className="slashes slashes-bottom" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          </div>
          <address className="contact-links">
            <a href="tel:+919350708106"><img src="assets/icon-phone.svg" alt="" />+91 93507 08106</a>
            <a href="mailto:yb500789@gmail.com"><img src="assets/icon-email.svg" alt="" />yb500789@gmail.com</a>
          </address>
        </section>

        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title">About <span>Me</span></h2>
          <p>I'm Yash Bhardwaj, a multidisciplinary designer with 5+ years of professional experience in UI/UX design, graphic design, and video editing.</p>
          <p>I've contributed to approximately 28 projects, creating intuitive digital interfaces, distinctive brand identities, and engaging visual content. Alongside my design expertise, I'm exploring AI-assisted development to transform creative ideas into functional digital experiences.</p>
        </section>

        <section className="section projects" aria-labelledby="projects-title">
          <h2 className="section-title" id="projects-title">Highlights from <span className="accent">recent projects</span></h2>
          <div className="project-grid glass">
            <figure className="project-workspace">
              <div className="project-image"><img loading="lazy" src="assets/highlight-therapy.webp" alt="THERAPY health and wellness mobile app UI/UX mockups by Yash Bhardwaj" /></div>
              <a className="project-trigger project-case-study-link" href="projects/therapy/" aria-label="View Case Study: Therapy">
                <span className="project-caption">
                  <span className="project-category">Mobile UI Design</span>
                  <span className="project-name">Therapy</span>
                  <span className="project-cta">View Case Study ↗</span>
                </span>
              </a>
            </figure>
            <figure className="project-wireframes">
              <div className="project-image"><img loading="lazy" src="assets/highlight-apex.png" alt="APEX Agency luxury black and gold mobile app UI/UX mockups by Yash Bhardwaj" /></div>
              <a className="project-trigger project-case-study-link" href="projects/apex-agency/" aria-label="View Case Study: Apex Agency">
                <span className="project-caption">
                  <span className="project-category">Mobile UI Design</span>
                  <span className="project-name">Apex Agency</span>
                  <span className="project-cta">View Case Study ↗</span>
                </span>
              </a>
            </figure>
            <figure className="project-screen">
              <div className="project-image"><img loading="lazy" src="assets/highlight-fyle-my-style.webp" alt="FyleMyStyle fashion and e-commerce web UI/UX design mockups by Yash Bhardwaj" /></div>
              <a className="project-trigger project-case-study-link" href="projects/fyle-my-style/" aria-label="View Case Study: Fyle My Style">
                <span className="project-caption">
                  <span className="project-category">Web UI Design</span>
                  <span className="project-name">Fyle My Style</span>
                  <span className="project-cta">View Case Study ↗</span>
                </span>
              </a>
            </figure>
            <figure className="project-branding">
              <div className="project-image"><img loading="lazy" src="assets/highlight-sketches.webp?v=2" alt="Brand identity pencil sketches by Yash Bhardwaj for Stylistic, TravelMedVault, and Trophy QR concepts" /></div>
              <a className="project-trigger project-case-study-link" href="projects/logo-design/" aria-label="View Project: Logo &amp; Brand Identity">
                <span className="project-caption">
                  <span className="project-category">GRAPHIC DESIGN</span>
                  <span className="project-name">Logo &amp; Brand Identity</span>
                  <span className="project-cta">View Project</span>
                </span>
              </a>
            </figure>
            <figure className="project-board">
              <div className="project-image"><img loading="lazy" src="assets/highlight-video-editing.webp" alt="Video editing workstation featuring timeline and color grading controls by Yash Bhardwaj" /></div>
              <a className="project-trigger project-case-study-link" href="projects/video-editing/" aria-label="View Project: Video Editing &amp; Motion Graphics">
                <span className="project-caption">
                  <span className="project-category">VIDEO EDITING</span>
                  <span className="project-name">Video Editing &amp; Motion Graphics</span>
                  <span className="project-cta">View Project</span>
                </span>
              </a>
            </figure>
            <figure className="project-studio">
              <div className="project-image"><img loading="lazy" src="assets/highlight-development-workspace.webp" alt="Dual-monitor UI/UX design and AI-assisted development workspace showcase by Yash Bhardwaj" /></div>
              <a className="project-trigger project-case-study-link" href="projects/design-development/" aria-label="View Project: Design &amp; Development Workspace">
                <span className="project-caption">
                  <span className="project-category">DESIGN &amp; DEVELOPMENT</span>
                  <span className="project-name">Design &amp; Development Workspace</span>
                  <span className="project-cta">View Project</span>
                </span>
              </a>
            </figure>
          </div>
          <dialog className="project-dialog" aria-labelledby="project-detail-title" aria-describedby="project-detail-description">
            <div className="project-dialog-panel">
              <form method="dialog">
                <button className="project-dialog-close" type="submit" aria-label="Close project details" autoFocus>×</button>
              </form>
              <div className="project-dialog-copy">
                <p className="project-category" id="project-detail-category"></p>
                <h2 id="project-detail-title"></h2>
                <p id="project-detail-description"></p>
              </div>
              <img className="project-dialog-image" alt="" />
            </div>
          </dialog>
        </section>

        <section className="section skills" aria-labelledby="skills-title">
          <h2 className="section-title" id="skills-title">Skills &amp; <span className="accent">Expertise</span></h2>
          <div className="skill-grid">
            <article className="skill-card glass">
              <h3>UI/UX DESIGN</h3>
              <p>User interfaces, wireframes, prototyping &amp; design systems.</p>
            </article>
            <article className="skill-card glass">
              <h3>GRAPHIC DESIGN</h3>
              <p>Brand identities, logos &amp; visual communication.</p>
            </article>
            <article className="skill-card glass">
              <h3>VIDEO EDITING</h3>
              <p>Video production, motion graphics &amp; visual storytelling.</p>
            </article>
            <article className="skill-card glass">
              <h3>AI-ASSISTED DEVELOPMENT</h3>
              <p>Building functional websites using AI-powered workflows.</p>
            </article>
          </div>
        </section>

        <section className="section tools-section" aria-labelledby="tools-title">
          <h2 className="section-title" id="tools-title">Tools &amp; <span className="accent">Technologies</span></h2>
          <div className="tools-marquee glass">
            <div className="tools-viewport">
              <div className="tools-track">
                <ul className="tools-list" aria-label="Portfolio tools">
                <li><img src="assets/tool-figma.svg" alt="" width="36" height="36" loading="lazy" /><span>Figma</span></li>
                <li><img src="assets/tool-xd.svg" alt="" width="36" height="36" loading="lazy" /><span>Adobe XD</span></li>
                <li><img src="assets/tool-photoshop.svg" alt="" width="36" height="36" loading="lazy" /><span>Photoshop</span></li>
                <li><img src="assets/tool-illustrator.svg" alt="" width="36" height="36" loading="lazy" /><span>Illustrator</span></li>
                <li><img src="assets/tool-premiere-pro.svg" alt="" width="36" height="36" loading="lazy" /><span>Premiere Pro</span></li>
                <li><img src="assets/tool-after-effects.svg" alt="" width="36" height="36" loading="lazy" /><span>After Effects</span></li>
                <li><img src="assets/tool-react.svg" alt="" width="36" height="36" loading="lazy" /><span>React</span></li>
                <li><img src="assets/tool-vscode.svg" alt="" width="36" height="36" loading="lazy" /><span>VS Code</span></li>
                <li><img src="assets/tool-codex.svg" alt="" width="36" height="36" loading="lazy" /><span>Codex</span></li>
                <li><img src="assets/tool-claude.svg" alt="" width="36" height="36" loading="lazy" /><span>Claude</span></li>
                <li><img src="assets/tool-antigravity.svg" alt="" width="36" height="36" loading="lazy" /><span>Google Antigravity</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq" aria-labelledby="faq-title">
          <h2 className="section-title" id="faq-title">Frequently Asked <span className="accent">Questions</span></h2>
          <div className="faq-navigator" data-faq-navigator="" tabIndex={-1}>
            <div className="faq-nav-list" data-faq-list="" role="tablist" aria-label="Frequently asked questions">
              <div className="faq-active-pill glass" data-faq-pill="" aria-hidden="true"></div>
              <button type="button" className="faq-q-btn is-active" id="faq-tab-0" role="tab" aria-selected="true" aria-controls="faq-panel-0" data-faq-index="0">
                <span className="faq-q-num">01</span>
                <span className="faq-q-label">What services do you offer?</span>
              </button>
              <button type="button" className="faq-q-btn" id="faq-tab-1" role="tab" aria-selected="false" aria-controls="faq-panel-1" data-faq-index="1">
                <span className="faq-q-num">02</span>
                <span className="faq-q-label">How do you start a new project?</span>
              </button>
              <button type="button" className="faq-q-btn" id="faq-tab-2" role="tab" aria-selected="false" aria-controls="faq-panel-2" data-faq-index="2">
                <span className="faq-q-num">03</span>
                <span className="faq-q-label">How long does a project take?</span>
              </button>
              <button type="button" className="faq-q-btn" id="faq-tab-3" role="tab" aria-selected="false" aria-controls="faq-panel-3" data-faq-index="3">
                <span className="faq-q-num">04</span>
                <span className="faq-q-label">Can you redesign an existing app or website?</span>
              </button>
              <button type="button" className="faq-q-btn" id="faq-tab-4" role="tab" aria-selected="false" aria-controls="faq-panel-4" data-faq-index="4">
                <span className="faq-q-num">05</span>
                <span className="faq-q-label">Do you use AI in your creative and development process?</span>
              </button>
            </div>

            <div className="faq-answer-card glass">
              <div className="faq-card-top">
                <div className="faq-counter" aria-live="off">
                  <span className="faq-counter-slot"><span className="faq-counter-num" data-faq-counter="">01</span></span>
                  <span className="faq-counter-sep">/</span>
                  <span className="faq-counter-total">05</span>
                </div>
                <span className="faq-kbd-hint" aria-hidden="true">↑ ↓ Browse</span>
              </div>

              <div className="faq-timeline" data-faq-rail="" aria-label="FAQ progress">
                <div className="faq-timeline-rail" aria-hidden="true">
                  <span className="faq-timeline-progress"></span>
                </div>
                <span className="faq-timeline-active-gem" aria-hidden="true"></span>
                <button type="button" className="faq-diamond-btn is-active is-passed" data-faq-step="0" aria-current="step" aria-label="Question 01: What services do you offer?">
                  <span className="faq-diamond-dot"></span>
                </button>
                <button type="button" className="faq-diamond-btn" data-faq-step="1" aria-label="Question 02: How do you start a new project?">
                  <span className="faq-diamond-dot"></span>
                </button>
                <button type="button" className="faq-diamond-btn" data-faq-step="2" aria-label="Question 03: How long does a project take?">
                  <span className="faq-diamond-dot"></span>
                </button>
                <button type="button" className="faq-diamond-btn" data-faq-step="3" aria-label="Question 04: Can you redesign an existing app or website?">
                  <span className="faq-diamond-dot"></span>
                </button>
                <button type="button" className="faq-diamond-btn" data-faq-step="4" aria-label="Question 05: Do you use AI in your creative and development process?">
                  <span className="faq-diamond-dot"></span>
                </button>
              </div>

              <div className="faq-stage" aria-live="polite">
                <article className="faq-panel is-active" id="faq-panel-0" role="tabpanel" aria-labelledby="faq-tab-0" data-faq-panel="0">
                  <h3 className="faq-panel-question">What services do you offer?</h3>
                  <p className="faq-panel-answer">I offer UI/UX design, graphic design, video editing, and AI-assisted development, creating visually engaging and user-focused digital experiences.</p>
                </article>
                <article className="faq-panel" id="faq-panel-1" role="tabpanel" aria-labelledby="faq-tab-1" aria-hidden="true" data-faq-panel="1">
                  <h3 className="faq-panel-question">How do you start a new project?</h3>
                  <p className="faq-panel-answer">I begin by understanding your goals, target audience, and requirements. Then, I explore creative directions and develop a solution tailored to your needs.</p>
                </article>
                <article className="faq-panel" id="faq-panel-2" role="tabpanel" aria-labelledby="faq-tab-2" aria-hidden="true" data-faq-panel="2">
                  <h3 className="faq-panel-question">How long does a project take?</h3>
                  <p className="faq-panel-answer">Project timelines depend on complexity, requirements, and feedback. I establish a clear timeline before starting to ensure a smooth workflow.</p>
                </article>
                <article className="faq-panel" id="faq-panel-3" role="tabpanel" aria-labelledby="faq-tab-3" aria-hidden="true" data-faq-panel="3">
                  <h3 className="faq-panel-question">Can you redesign an existing app or website?</h3>
                  <p className="faq-panel-answer">Yes, I can redesign existing digital products to improve usability, visual appeal, accessibility, and overall user experience.</p>
                </article>
                <article className="faq-panel" id="faq-panel-4" role="tabpanel" aria-labelledby="faq-tab-4" aria-hidden="true" data-faq-panel="4">
                  <h3 className="faq-panel-question">Do you use AI in your creative and development process?</h3>
                  <p className="faq-panel-answer">Yes, I integrate AI-powered tools into design, video editing, and development workflows to improve efficiency, explore creative possibilities, and build functional digital solutions.</p>
                </article>
              </div>

              <div className="faq-card-footer">
                <button type="button" className="faq-next-preview" data-faq-next-preview="" data-target-index="1">
                  <span className="faq-next-prefix">Next:</span> How do you start a new project?
                </button>
                <div className="faq-nav-arrows">
                  <button type="button" className="faq-arrow-btn" data-faq-prev="" aria-label="Previous question" disabled>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="12" y1="19" x2="12" y2="5"></line>
                      <polyline points="5 12 12 5 19 12"></polyline>
                    </svg>
                  </button>
                  <button type="button" className="faq-arrow-btn is-primary" data-faq-next="" aria-label="Next question">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <polyline points="19 12 12 19 5 12"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section contact" aria-labelledby="contact-title">
          <div className="contact-robot-stage glass" data-robot-stage="" aria-label="Interactive AI companion showcase">
            <div className="cosmic-space" aria-hidden="true">
              <div className="cosmic-backdrop"></div>
              <div className="cosmic-nebula" data-parallax-layer="nebula"></div>
              <div className="cosmic-dust" data-parallax-layer="dust"></div>
              <div className="cosmic-stars cosmic-stars-far" data-parallax-layer="far" data-cosmic-stars="far"></div>
              <div className="cosmic-stars cosmic-stars-near" data-parallax-layer="near" data-cosmic-stars="near"></div>
              <div className="cosmic-shooting-star" data-shooting-star=""></div>
            </div>

            <div className="cosmic-orbit-stage" aria-hidden="true">
              <svg className="cosmic-orbit-svg" viewBox="0 0 420 420" fill="none">
                <defs>
                  <filter id="cosmicCyanGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="cosmicEnergyGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8cf9ff" stopOpacity="0.72" />
                    <stop offset="45%" stopColor="#00e5ff" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#00b4ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Outer Ambient Guide */}
                <circle cx="210" cy="210" r="192" stroke="rgba(110, 175, 255, 0.1)" strokeWidth="1" />

                {/* Ring 03: Outer Segmented Ring (35s CCW) + 2 Orbiting Satellite Particles */}
                <g className="cosmic-orbit-outer">
                  <circle cx="210" cy="210" r="172" stroke="rgba(0, 229, 255, 0.14)" strokeWidth="1" />
                  <circle cx="210" cy="210" r="172" pathLength="360" stroke="rgba(0, 229, 255, 0.68)" strokeWidth="1.6" strokeDasharray="56 124 38 142" strokeLinecap="round" filter="url(#cosmicCyanGlow)" />
                  <circle cx="210" cy="210" r="178" pathLength="360" stroke="rgba(130, 176, 255, 0.55)" strokeWidth="1.3" strokeDasharray="22 158 14 166" strokeDashoffset="48" strokeLinecap="round" />
                  <circle cx="382" cy="210" r="3" fill="#b8ffff" filter="url(#cosmicCyanGlow)" />
                  <circle cx="38" cy="210" r="2.5" fill="#89b8ff" filter="url(#cosmicCyanGlow)" />
                </g>

                {/* Ring 02: Middle Energy Pulse Ring (4.2s expand + fade) */}
                <g className="cosmic-orbit-pulse">
                  <circle cx="210" cy="210" r="134" stroke="rgba(0, 229, 255, 0.62)" strokeWidth="1.5" filter="url(#cosmicCyanGlow)" />
                </g>

                {/* Ring 01: Inner Dotted Ring (25s CW) + Satellite Particle */}
                <g className="cosmic-orbit-inner">
                  <circle cx="210" cy="210" r="102" stroke="rgba(0, 229, 255, 0.48)" strokeWidth="1.4" strokeDasharray="2.2 5.6" strokeLinecap="round" />
                  <circle cx="210" cy="210" r="102" pathLength="360" stroke="rgba(175, 250, 255, 0.8)" strokeWidth="1.6" strokeDasharray="16 344" strokeLinecap="round" />
                  <circle cx="210" cy="108" r="2.7" fill="#b4fcff" filter="url(#cosmicCyanGlow)" />
                </g>
              </svg>

              <div className="cosmic-energy-glow" aria-hidden="true"></div>
              <div className="cosmic-portal-particles" aria-hidden="true">
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
              </div>
            </div>

            <div className="stage-welcome-bubble" data-stage-welcome="" aria-hidden="true" role="status" aria-live="polite">
              <p>Hey! 👋 Have a project in mind? Let's create something amazing together.</p>
            </div>
            <div className="robot-stage-celebration" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <div className="robot-stage-target" data-robot-stage-target="" aria-hidden="true"></div>
          </div>
          <div className="contact-content">
            <h2 id="contact-title">Let’s work <span className="accent">together</span></h2>
            <p>Have a Project in Mind? Send me a Message.</p>
            <form className="contact-form" aria-describedby="form-status" noValidate>
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website-honeypot">Leave this field empty</label>
                <input id="website-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="field glass">
                <label className="sr-only" htmlFor="name">Name</label>
                <input id="name" name="name" maxLength={80} autoComplete="name" placeholder="Name*" required />
                <p className="sr-only" id="name-error" role="alert"></p>
              </div>
              <div className="field glass">
                <label className="sr-only" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" maxLength={120} autoComplete="email" placeholder="Email*" required />
                <p className="sr-only" id="email-error" role="alert"></p>
              </div>
              <div className="field glass message-field">
                <label className="sr-only" htmlFor="message">Message</label>
                <textarea id="message" name="message" maxLength={1500} placeholder="Message*" required></textarea>
                <p className="sr-only" id="message-error" role="alert"></p>
              </div>
              <button className="send-button" type="submit" disabled>
                <span className="send-spinner" aria-hidden="true"></span>
                <span className="send-button-label">Send Message</span>
              </button>
              <div className="form-status" id="form-status" role="status" aria-live="polite"></div>
              <noscript><p>Please enable JavaScript or email <a href="mailto:yb500789@gmail.com">yb500789@gmail.com</a> directly.</p></noscript>
            </form>
          </div>
        </section>

        <section className="section location-section" aria-label="Studio Location Map">
          <iframe
            className="contact-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4992.8260975827!2d76.69890092468904!3d30.719641903193487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb713d3a3e26a89c1!2sSachTech+Solution+Pvt.+Ltd.!5e0!3m2!1sen!2sin!4v1501505872203"
            title="Google Maps: SachTech Solution Pvt. Ltd., C-86, Phase 7, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055, India"
            width="780"
            height="640"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen></iframe>
        </section>
      </main>
    </div>
  );
}
