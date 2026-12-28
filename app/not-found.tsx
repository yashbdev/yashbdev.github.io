import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — Yash Bhardwaj Portfolio",
  robots: { index: false, follow: false },
};

// Plain links: this page is served at any address, where client navigation resolves files wrongly.
export default function NotFound() {
  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; min-height: 100vh; background: #111111; color: #eef3f9; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        body { display: grid; place-items: center; padding: 24px; background-image: radial-gradient(circle at 50% 0%, rgba(0, 217, 255, 0.14), transparent 52%); }
        .nf-card { width: 100%; max-width: 520px; padding: 40px 32px; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(18, 22, 30, 0.86); text-align: center; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45); }
        .nf-code { margin: 0 0 8px; font-size: clamp(56px, 12vw, 84px); font-weight: 700; line-height: 1; letter-spacing: 0.04em; color: #00d9ff; }
        h1 { margin: 0 0 12px; font-size: clamp(22px, 4vw, 28px); font-weight: 600; color: #ffffff; }
        p { margin: 0 0 28px; color: #b5c3d3; font-size: 16px; line-height: 1.6; }
        .nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
        .nf-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 12px 22px; border-radius: 12px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, border-color 160ms ease, background 160ms ease; }
        .nf-btn:focus-visible { outline: 2px solid #00d9ff; outline-offset: 3px; }
        .nf-primary { background: linear-gradient(90deg, #2ab7ff, #00e5ff); color: #061018; }
        .nf-primary:hover { transform: translateY(-1px); }
        .nf-secondary { border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(255, 255, 255, 0.05); color: #eef3f9; }
        .nf-secondary:hover { border-color: #00d9ff; transform: translateY(-1px); }
        @media (prefers-reduced-motion: reduce) { .nf-btn, .nf-btn:hover { transition: none; transform: none; } }
      `}</style>
      <main className="nf-card">
        <p className="nf-code" aria-hidden="true">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for may have moved or no longer exists. Head back to explore the portfolio or browse the Creative Archive.</p>
        <div className="nf-actions">
          <a className="nf-btn nf-primary" href="/">Back to Portfolio</a>
          <a className="nf-btn nf-secondary" href="/#projects-title">Creative Archive</a>
        </div>
      </main>
    </>
  );
}
