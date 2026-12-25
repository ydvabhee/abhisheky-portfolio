// Tiny SVG path helpers shared by the hand-drawn scenes.

export type Pt = [number, number];

/** One stroked/filled path in a scene. */
export type Prop = { d: string; fill: string; s: string; sw: number; dash: string };

export const INK = '#1B1B1B';
export const MUTED = '#8A857A';
export const GREEN = '#1F7A4D';
export const RED = '#C2410C';
export const BLUE = '#2D5BD7';

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function circ(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;
}

export function P(d: string, fill?: string, s?: string, sw?: number, dash?: string): Prop {
  return { d, fill: fill || 'none', s: s || INK, sw: sw ?? 2.2, dash: dash || 'none' };
}

export function BOX(x1: number, y1: number, x2: number, y2: number) {
  return `M${x1} ${y1} L${x2} ${y1} L${x2} ${y2} L${x1} ${y2} Z`;
}

export function DESK(x1: number, x2: number) {
  return P(`M${x1} 340 L${x2} 340 M${x1 + 10} 340 L${x1 + 10} 420 M${x2 - 10} 340 L${x2 - 10} 420`);
}

export function MON(x1: number, x2: number, top = 282) {
  const c = (x1 + x2) / 2;
  return P(`${BOX(x1, top, x2, 334)} M${c} 334 L${c} 340`, '#FFFFFF');
}

/** Point at fraction `f` along a polyline. */
export function along(pts: Pt[], f: number): Pt {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
    const l = Math.hypot(dx, dy);
    segs.push(l);
    total += l;
  }
  let d = f * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) {
      const t = d / segs[i];
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
}

export function gear(cx: number, cy: number, r: number, a: number) {
  let d = `${circ(cx, cy, r)} ${circ(cx, cy, r * 0.35)}`;
  for (let k = 0; k < 8; k++) {
    const t = a + (k * Math.PI) / 4;
    d += ` M${(cx + Math.cos(t) * r).toFixed(1)} ${(cy + Math.sin(t) * r).toFixed(1)} L${(cx + Math.cos(t) * (r + 8)).toFixed(1)} ${(cy + Math.sin(t) * (r + 8)).toFixed(1)}`;
  }
  return d;
}

export const tick = (x: number, y: number) => P(`M${x} ${y} l5 5 l10 -11`, 'none', GREEN, 3);
export const cross = (x: number, y: number) =>
  P(`M${x - 6} ${y - 6} l12 12 M${x + 6} ${y - 6} l-12 12`, 'none', RED, 3);

/** A messy stack of papers. */
export const MESS =
  'M326 418 L374 412 L370 400 L330 404 Z M322 402 L372 396 L364 384 L326 388 Z M330 386 L378 384 L370 370 L334 372 Z M326 372 L366 364 L360 352 L324 358 Z';
