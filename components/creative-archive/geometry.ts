/**
 * Single source of truth for the box and the card stack, in scale units (1 unit = --k).
 * archive-box.tsx turns these into CSS variables and into the facets of the rounded walls.
 */
export const G = {
  W: 54,          // box length (x)
  D: 22,          // box depth (z)
  H: 11,        // box height (y)
  T: 1.3,         // wall thickness
  R: 3.6,         // plan-view corner radius (the rounded metal corners)
  LT: 1.5,        // lid thickness
  CW: 48,         // card width: fills the box from side wall to side wall
  CH: 14.8,       // card height
  TH: .8,         // card thickness
  PZ: 3.2,        // card-to-card step in depth (tightly packed, back to front)
  ZC: -1.7,       // depth of the stack centre (the lean brings the lower edges forward)
  PEEK: 2.2,      // how far a resting card stands above the rim
  SINK: 1.1,      // closed: card top sits this far below the rim
  LEAN: 16,       // resting lean of each card, degrees (top leans back)
  LID_OPEN: 104,  // lid opening angle, degrees
  SEG: 7,         // facets per rounded corner
} as const;

export type Facet = { cx: number; cz: number; len: number; theta: number };

/** Facets of a rounded-rectangle outline, listed with outward normal angle `theta` (degrees, about Y). */
export function ring(W: number, D: number, R: number, seg: number): Facet[] {
  const pts: Array<[number, number]> = [];
  const corners: Array<[number, number, number]> = [[1, 1, 0], [1, -1, 90], [-1, -1, 180], [-1, 1, 270]];
  for (const [sx, sz, start] of corners) {
    const cx = sx * (W / 2 - R);
    const cz = sz * (D / 2 - R);
    for (let j = 0; j <= seg; j++) {
      const phi = ((start + (90 * j) / seg) * Math.PI) / 180;
      pts.push([cx + R * Math.sin(phi), cz + R * Math.cos(phi)]);
    }
  }
  const out: Facet[] = [];
  for (let i = 0; i < pts.length; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[(i + 1) % pts.length];
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 1e-6) continue;
    const mx = (ax + bx) / 2;
    const mz = (az + bz) / 2;
    let nx = dz / len;
    let nz = -dx / len;
    if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
    out.push({ cx: mx, cz: mz, len, theta: (Math.atan2(nx, nz) * 180) / Math.PI });
  }
  return out;
}

/** Brushed-metal shading for a surface whose outward normal faces `theta`: a broad sheen plus a tight highlight. */
export function metal(theta: number, lift = 0): { top: string; bottom: string } {
  const light = -38; // key light sits front-left
  const c = Math.max(0, Math.cos(((theta - light) * Math.PI) / 180));
  const l = 5 + 10 * c + 36 * Math.pow(c, 16) + lift;
  return { top: `hsl(214 9% ${Math.min(62, l + 5).toFixed(1)}%)`, bottom: `hsl(214 10% ${Math.max(3, l - 5).toFixed(1)}%)` };
}
