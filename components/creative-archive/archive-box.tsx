import type { CSSProperties, ReactNode } from "react";
import { G, metal, ring } from "./geometry";

const u = (n: number) => `calc(var(--k) * ${n.toFixed(3)})`;

/**
 * The physical box: a rounded-corner brushed-metal tray built from facets, a flat rim, a hinged
 * lid with real thickness, a cyan under-glow and a floor reflection. Server markup is the open
 * pose (no JavaScript needed); `ArchiveBehavior` drives `--lid` and `--cards` from scroll.
 */
export function ArchiveBox({ label, children }: { label: readonly [string, string]; children: ReactNode }) {
  const outer = ring(G.W, G.D, G.R, G.SEG);
  const inner = ring(G.W - 2 * G.T, G.D - 2 * G.T, G.R - G.T, G.SEG);

  const wall = (f: (typeof outer)[number], h: number, y: number, dz: number, extra: CSSProperties = {}): CSSProperties => {
    const m = metal(f.theta);
    return {
      width: u(f.len + 0.06),
      height: u(h),
      transform: `translate3d(${u(f.cx)}, ${u(y)}, ${u(f.cz + dz)}) rotateY(${f.theta.toFixed(2)}deg) translate(-50%, -50%)`,
      background: `linear-gradient(180deg, ${m.top}, ${m.bottom})`,
      ...extra,
    };
  };
  const strip = (f: (typeof outer)[number], y: number, dz: number, width: number): CSSProperties => {
    const m = metal(f.theta, 9);
    const nx = Math.sin((f.theta * Math.PI) / 180);
    const nz = Math.cos((f.theta * Math.PI) / 180);
    return {
      width: u(f.len + 0.06),
      height: u(width),
      transform: `translate3d(${u(f.cx - (nx * width) / 2)}, ${u(y)}, ${u(f.cz - (nz * width) / 2 + dz)}) rotateY(${f.theta.toFixed(2)}deg) rotateX(90deg) translate(-50%, -50%)`,
      background: `linear-gradient(180deg, ${m.top}, ${m.bottom})`,
    };
  };

  const brand = (
    <span className="ca-brand">
      <span className="ca-brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 12.5 9 5 9-5" /><path d="m3 16.5 9 5 9-5" /></svg>
      </span>
      <span className="ca-brand-rule" aria-hidden="true" />
      <span>{label[0]}</span>
      <span className="ca-brand-sep">/</span>
      <span>{label[1]}</span>
    </span>
  );

  return (
    <div
      className="ca-scene"
      style={{
        "--gw": G.W, "--gd": G.D, "--gh": G.H, "--gt": G.T, "--gr": G.R, "--glt": G.LT,
        "--gcw": G.CW, "--gch": G.CH, "--gth": G.TH, "--gsx": G.SX, "--gpz": G.PZ, "--gzc": G.ZC,
        "--gpeek": G.PEEK, "--gsink": G.SINK, "--glean": `${G.LEAN}deg`, "--glid": `${G.LID_OPEN}deg`,
      } as CSSProperties}
    >
      <div className="ca-stage" data-open="true">
        <div className="ca-ambient" aria-hidden="true" />
        <div className="ca-shadow" aria-hidden="true" />
        <div className="ca-underglow" aria-hidden="true" />
        <div className="ca-box">
          <div className="ca-reflect" aria-hidden="true">{brand}</div>
          {/* Outer wall: one facet per straight run and per slice of each rounded corner */}
          {outer.map((f, i) => (
            <div key={`o${i}`} className="ca-facet ca-outer" aria-hidden="true" style={wall(f, G.H, 0, 0)} />
          ))}
          {/* Inner wall and floor */}
          {inner.map((f, i) => (
            <div key={`i${i}`} className="ca-facet ca-inner" aria-hidden="true" style={wall(f, G.H - G.T, -G.T / 2, 0, { background: `linear-gradient(180deg, hsl(215 10% 9%), hsl(215 12% 3.5%))` })} />
          ))}
          <div className="ca-floor" aria-hidden="true" />
          <div className="ca-bottom" aria-hidden="true" />
          {/* Cards stand in the tray */}
          <ul className="ca-cards">{children}</ul>
          {/* Brand plate on the front wall (a flat plane just proud of the wall) */}
          <div className="ca-front-plate" aria-hidden="true">{brand}</div>
          {/* Rim: the bevelled top of the wall */}
          <div className="ca-rim" aria-hidden="true">
            {outer.map((f, i) => (
              <div key={`r${i}`} className="ca-facet ca-rim-strip" style={strip(f, -G.H / 2, 0, G.T)} />
            ))}
          </div>
          {/* Hinged lid with real thickness */}
          <div className="ca-lid" aria-hidden="true">
            <div className="ca-lid-plane ca-lid-top" />
            <div className="ca-lid-plane ca-lid-under" />
            {outer.map((f, i) => (
              <div key={`l${i}`} className="ca-facet ca-lid-edge" style={wall(f, G.LT, -G.LT / 2, G.D / 2)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
