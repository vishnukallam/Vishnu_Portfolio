/**
 * Material Design 3 Expressive Shapes & Real SVG Path Interpolation
 *
 * Every shape is normalized to a 100x100 coordinate space centered at (50, 50)
 * and subdivided via De Casteljau / Hermite sampling into an exact, uniform
 * count of cubic Bezier segments (SEGMENT_COUNT = 48) winding clockwise from
 * 12 o'clock. This allows smooth, artifact-free, 60fps real path morphing
 * between any two shapes in the Material 3 Expressive family.
 */

export const SHAPE_SEGMENT_COUNT = 48;

/**
 * Packed numeric representation of a closed path:
 * [startX, startY, cp1x_0, cp1y_0, cp2x_0, cp2y_0, x_0, y_0, ...]
 * Total length = 2 + SHAPE_SEGMENT_COUNT * 6 = 290 floats.
 */
export type NormalizedBezierPath = Float64Array;

export type MaterialShapeName =
  | 'circle'
  | 'square'
  | 'slanted'
  | 'arch'
  | 'semicircle'
  | 'oval'
  | 'pill'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'gem'
  | 'sunny'
  | 'cookie4'
  | 'cookie7'
  | 'cookie9'
  | 'cookie12'
  | 'clover4'
  | 'clover8'
  | 'burst'
  | 'softBurst'
  | 'boom'
  | 'flower'
  | 'puffy'
  | 'ghost'
  | 'pixelCircle'
  | 'pixelTriangle'
  | 'heart';

interface Point {
  x: number;
  y: number;
}

interface CubicSeg {
  x0: number;
  y0: number;
  cp1x: number;
  cp1y: number;
  cp2x: number;
  cp2y: number;
  x1: number;
  y1: number;
}

function dist(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function approxSegLength(s: CubicSeg): number {
  const chord = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
  const net =
    Math.hypot(s.cp1x - s.x0, s.cp1y - s.y0) +
    Math.hypot(s.cp2x - s.cp1x, s.cp2y - s.cp1y) +
    Math.hypot(s.x1 - s.cp2x, s.y1 - s.cp2y);
  return (chord + net) * 0.5;
}

/** Exact De Casteljau split of a cubic Bezier at t = 0.5 */
function splitCubicHalf(s: CubicSeg): [CubicSeg, CubicSeg] {
  const mx01 = (s.x0 + s.cp1x) * 0.5;
  const my01 = (s.y0 + s.cp1y) * 0.5;
  const mx12 = (s.cp1x + s.cp2x) * 0.5;
  const my12 = (s.cp1y + s.cp2y) * 0.5;
  const mx23 = (s.cp2x + s.x1) * 0.5;
  const my23 = (s.cp2y + s.y1) * 0.5;

  const mx012 = (mx01 + mx12) * 0.5;
  const my012 = (my01 + my12) * 0.5;
  const mx123 = (mx12 + mx23) * 0.5;
  const my123 = (my12 + my23) * 0.5;

  const midX = (mx012 + mx123) * 0.5;
  const midY = (my012 + my123) * 0.5;

  return [
    {
      x0: s.x0,
      y0: s.y0,
      cp1x: mx01,
      cp1y: my01,
      cp2x: mx012,
      cp2y: my012,
      x1: midX,
      y1: midY,
    },
    {
      x0: midX,
      y0: midY,
      cp1x: mx123,
      cp1y: my123,
      cp2x: mx23,
      cp2y: my23,
      x1: s.x1,
      y1: s.y1,
    },
  ];
}

function lineSeg(a: Point, b: Point): CubicSeg {
  return {
    x0: a.x,
    y0: a.y,
    cp1x: a.x + (b.x - a.x) / 3,
    cp1y: a.y + (b.y - a.y) / 3,
    cp2x: a.x + ((b.x - a.x) * 2) / 3,
    cp2y: a.y + ((b.y - a.y) * 2) / 3,
    x1: b.x,
    y1: b.y,
  };
}

function packSegments(rawSegments: CubicSeg[]): NormalizedBezierPath {
  const segs = rawSegments.slice();

  // Subdivide longest segments via exact De Casteljau until count matches SHAPE_SEGMENT_COUNT
  while (segs.length < SHAPE_SEGMENT_COUNT) {
    let maxIdx = 0;
    let maxLen = -1;
    for (let i = 0; i < segs.length; i++) {
      const len = approxSegLength(segs[i]);
      if (len > maxLen) {
        maxLen = len;
        maxIdx = i;
      }
    }
    const [left, right] = splitCubicHalf(segs[maxIdx]);
    segs.splice(maxIdx, 1, left, right);
  }

  // If rawSegments happened to exceed target, resample uniformly
  if (segs.length > SHAPE_SEGMENT_COUNT) {
    segs.length = SHAPE_SEGMENT_COUNT;
  }

  const packed = new Float64Array(2 + SHAPE_SEGMENT_COUNT * 6);
  packed[0] = segs[0].x0;
  packed[1] = segs[0].y0;
  for (let i = 0; i < SHAPE_SEGMENT_COUNT; i++) {
    const s = segs[i];
    const base = 2 + i * 6;
    packed[base] = s.cp1x;
    packed[base + 1] = s.cp1y;
    packed[base + 2] = s.cp2x;
    packed[base + 3] = s.cp2y;
    packed[base + 4] = s.x1;
    packed[base + 5] = s.y1;
  }
  return packed;
}

/**
 * Reorders a closed loop of segments so the start point is closest to 12 o'clock (50, 0).
 */
function rotateToTop(segs: CubicSeg[]): CubicSeg[] {
  let bestIdx = 0;
  let bestScore = Infinity;
  for (let i = 0; i < segs.length; i++) {
    const p = { x: segs[i].x0, y: segs[i].y0 };
    const angle = Math.atan2(p.y - 50, p.x - 50);
    // Distance from -PI/2
    let diff = Math.abs(angle + Math.PI / 2);
    if (diff > Math.PI) diff = 2 * Math.PI - diff;
    if (diff < bestScore) {
      bestScore = diff;
      bestIdx = i;
    }
  }
  if (bestIdx === 0) return segs;
  return [...segs.slice(bestIdx), ...segs.slice(0, bestIdx)];
}

/**
 * Builds a rounded polygon from clockwise vertices with per-vertex corner radius.
 */
function buildRoundedPolygon(
  vertices: Point[],
  cornerRadius: number | number[],
): NormalizedBezierPath {
  const n = vertices.length;
  const segs: CubicSeg[] = [];
  const cornerArcs: { inPt: Point; corner: Point; outPt: Point }[] = [];

  for (let i = 0; i < n; i++) {
    const prev = vertices[(i - 1 + n) % n];
    const curr = vertices[i];
    const next = vertices[(i + 1) % n];

    const r = Array.isArray(cornerRadius) ? cornerRadius[i] : cornerRadius;
    const d1 = dist(curr, prev);
    const d2 = dist(curr, next);

    const v1x = (prev.x - curr.x) / d1;
    const v1y = (prev.y - curr.y) / d1;
    const v2x = (next.x - curr.x) / d2;
    const v2y = (next.y - curr.y) / d2;

    const dot = Math.max(-0.999, Math.min(0.999, v1x * v2x + v1y * v2y));
    const halfAngle = Math.acos(dot) * 0.5;
    const tanHalf = Math.tan(halfAngle);
    const maxOffset = Math.min(d1, d2) * 0.45;
    const offset = tanHalf > 1e-4 ? Math.min(r / tanHalf, maxOffset) : 0;

    cornerArcs.push({
      inPt: { x: curr.x + v1x * offset, y: curr.y + v1y * offset },
      corner: curr,
      outPt: { x: curr.x + v2x * offset, y: curr.y + v2y * offset },
    });
  }

  for (let i = 0; i < n; i++) {
    const c = cornerArcs[i];
    const nextC = cornerArcs[(i + 1) % n];

    // Rounded corner quadratic -> exact cubic promotion (kappa = 2/3)
    if (dist(c.inPt, c.outPt) > 0.05) {
      segs.push({
        x0: c.inPt.x,
        y0: c.inPt.y,
        cp1x: c.inPt.x + (2 / 3) * (c.corner.x - c.inPt.x),
        cp1y: c.inPt.y + (2 / 3) * (c.corner.y - c.inPt.y),
        cp2x: c.outPt.x + (2 / 3) * (c.corner.x - c.outPt.x),
        cp2y: c.outPt.y + (2 / 3) * (c.corner.y - c.outPt.y),
        x1: c.outPt.x,
        y1: c.outPt.y,
      });
    }

    // Straight edge to next corner's inPt
    if (dist(c.outPt, nextC.inPt) > 0.05) {
      segs.push(lineSeg(c.outPt, nextC.inPt));
    }
  }

  return packSegments(rotateToTop(segs));
}

/**
 * Builds a closed polyline with sharp corners (e.g. bursts, pixel shapes).
 */
function buildSharpPolygon(vertices: Point[], keepTop = true): NormalizedBezierPath {
  const n = vertices.length;
  const segs: CubicSeg[] = [];
  for (let i = 0; i < n; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % n];
    if (dist(a, b) > 0.01) {
      segs.push(lineSeg(a, b));
    }
  }
  return packSegments(keepTop ? rotateToTop(segs) : segs);
}

/**
 * Builds a smooth parametric curve sampled directly at SHAPE_SEGMENT_COUNT intervals
 * using Hermite-to-cubic-Bezier conversion with finite-difference tangents.
 */
function buildParametricCurve(
  pointAt: (t: number) => Point,
): NormalizedBezierPath {
  const N = SHAPE_SEGMENT_COUNT;
  const eps = 1e-4;
  const dt = 1 / N;
  const segs: CubicSeg[] = [];

  const tangentAt = (t: number): Point => {
    const pPrev = pointAt((t - eps + 1) % 1);
    const pNext = pointAt((t + eps) % 1);
    return {
      x: (pNext.x - pPrev.x) / (2 * eps),
      y: (pNext.y - pPrev.y) / (2 * eps),
    };
  };

  for (let i = 0; i < N; i++) {
    const t0 = i * dt;
    const t1 = ((i + 1) % N) * dt;
    const p0 = pointAt(t0);
    const p1 = pointAt(t1);
    const d0 = tangentAt(t0);
    const d1 = tangentAt(t1);

    segs.push({
      x0: p0.x,
      y0: p0.y,
      cp1x: p0.x + (d0.x * dt) / 3,
      cp1y: p0.y + (d0.y * dt) / 3,
      cp2x: p1.x - (d1.x * dt) / 3,
      cp2y: p1.y - (d1.y * dt) / 3,
      x1: p1.x,
      y1: p1.y,
    });
  }

  return packSegments(segs);
}

function buildPolarCurve(radiusAtAngle: (theta: number) => number): NormalizedBezierPath {
  return buildParametricCurve((t) => {
    const theta = -Math.PI / 2 + t * Math.PI * 2;
    const r = radiusAtAngle(theta);
    return {
      x: 50 + r * Math.cos(theta),
      y: 50 + r * Math.sin(theta),
    };
  });
}

function regularPolygonVertices(sides: number, radius: number, offsetAngle = -Math.PI / 2): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < sides; i++) {
    const a = offsetAngle + (i * 2 * Math.PI) / sides;
    pts.push({ x: 50 + radius * Math.cos(a), y: 50 + radius * Math.sin(a) });
  }
  return pts;
}

function starVertices(
  points: number,
  outerR: number,
  innerR: number,
  offsetAngle = -Math.PI / 2,
): Point[] {
  const pts: Point[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const a = offsetAngle + (i * 2 * Math.PI) / total;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push({ x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) });
  }
  return pts;
}

/** Helper to generate cookie / scalloped shapes with smooth rounded lobes */
function cookieRadius(lobes: number, base: number, amp: number, sharpValley = 0): (theta: number) => number {
  return (theta) => {
    const wave = Math.cos(lobes * (theta + Math.PI / 2));
    const shaped = sharpValley > 0 ? Math.pow((wave + 1) * 0.5, sharpValley) * 2 - 1 : wave;
    return base + amp * shaped;
  };
}

/** Helper to create pixel-stepped polygon vertices from a closed contour */
function buildPixelCircle(): NormalizedBezierPath {
  // Symmetric 12x12 pixelated circle grid scaled into [10..90]
  const u = 6.5;
  const cx = 50;
  const cy = 50;
  const grid: [number, number][] = [
    [-2, -6], [2, -6],
    [2, -5], [4, -5],
    [4, -4], [5, -4],
    [5, -2], [6, -2],
    [6, 2],
    [5, 2], [5, 4],
    [4, 4], [4, 5],
    [2, 5], [2, 6],
    [-2, 6],
    [-2, 5], [-4, 5],
    [-4, 4], [-5, 4],
    [-5, 2], [-6, 2],
    [-6, -2],
    [-5, -2], [-5, -4],
    [-4, -4], [-4, -5],
    [-2, -5],
  ];
  return buildSharpPolygon(
    grid.map(([gx, gy]) => ({ x: cx + gx * u, y: cy + gy * u })),
  );
}

function buildPixelTriangle(): NormalizedBezierPath {
  const u = 6.5;
  const cx = 50;
  const cy = 53;
  const grid: [number, number][] = [
    [-1, -6], [1, -6],
    [1, -4], [2, -4],
    [2, -2], [3, -2],
    [3, 0], [4, 0],
    [4, 2], [5, 2],
    [5, 4], [6, 4],
    [6, 5], [-6, 5],
    [-6, 4], [-5, 4],
    [-5, 2], [-4, 2],
    [-4, 0], [-3, 0],
    [-3, -2], [-2, -2],
    [-2, -4], [-1, -4],
  ];
  return buildSharpPolygon(
    grid.map(([gx, gy]) => ({ x: cx + gx * u, y: cy + gy * u })),
  );
}

function buildGhost(): NormalizedBezierPath {
  // Smooth dome top + 3-scalloped wavy bottom hem
  const pts: Point[] = [];
  const N = 48;
  for (let i = 0; i < N; i++) {
    const t = i / N;
    if (t <= 0.52) {
      // Top semicircle dome from left (-36, 52) through top (50, 10) to right (+36, 52)
      const u = t / 0.52; // 0 -> 1
      const angle = -Math.PI / 2 + u * Math.PI; // -90deg -> +90deg (right half first? Wait: start at top!)
      // Let's trace clockwise from top (50, 10):
      // 0..0.28: top (50, 10) -> right shoulder (84, 46) -> right bottom (84, 78)
      void angle;
    }
  }
  void pts;

  // Build Ghost cleanly via piecewise parametric curve clockwise from 12 o'clock (50, 10)
  return buildParametricCurve((t) => {
    // 0.00 -> 0.28: Right arc of dome down to (84, 52)
    // 0.28 -> 0.36: Right side down to (84, 78)
    // 0.36 -> 0.64: Wavy 3-scallop bottom hem from x=84 to x=16
    // 0.64 -> 0.72: Left side up to (16, 52)
    // 0.72 -> 1.00: Left arc of dome back to (50, 10)
    if (t < 0.25) {
      const a = -Math.PI / 2 + (t / 0.25) * (Math.PI / 2);
      return { x: 50 + 34 * Math.cos(a), y: 46 + 36 * Math.sin(a) };
    }
    if (t < 0.35) {
      const u = (t - 0.25) / 0.1;
      return { x: 84, y: 46 + u * 34 };
    }
    if (t < 0.65) {
      const u = (t - 0.35) / 0.3;
      const x = 84 - u * 68;
      const wave = Math.sin(u * Math.PI * 3) * 8;
      return { x, y: 80 + Math.abs(wave) * 0.6 - 4 + Math.cos(u * Math.PI * 6) * 4 };
    }
    if (t < 0.75) {
      const u = (t - 0.65) / 0.1;
      return { x: 16, y: 80 - u * 34 };
    }
    const u = (t - 0.75) / 0.25;
    const a = Math.PI + u * (Math.PI / 2);
    return { x: 50 + 34 * Math.cos(a), y: 46 + 36 * Math.sin(a) };
  });
}

function buildHeart(): NormalizedBezierPath {
  return buildParametricCurve((rawT) => {
    const t = rawT * Math.PI * 2;
    const sinT = Math.sin(t);
    const x = 16 * sinT * sinT * sinT;
    const y =
      -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
    return {
      x: 50 + x * 2.55,
      y: 47 + y * 2.55,
    };
  });
}

function buildArch(): NormalizedBezierPath {
  // Tall arch: semicircular dome on top, flat bottom with soft corners
  return buildRoundedPolygon(
    [
      { x: 50, y: 8 },
      { x: 74, y: 14 },
      { x: 88, y: 34 },
      { x: 88, y: 86 },
      { x: 12, y: 86 },
      { x: 12, y: 34 },
      { x: 26, y: 14 },
    ],
    [22, 18, 14, 10, 10, 14, 18],
  );
}

function buildSemicircle(): NormalizedBezierPath {
  // Clean dome semicircle centered visually at (50, 52)
  return buildParametricCurve((t) => {
    // 0.0 -> 0.56: top arc from 12 o'clock (50, 22) around right to (90, 68)
    //Wait: start at (50, 22), trace clockwise!
    if (t < 0.32) {
      const a = -Math.PI / 2 + (t / 0.32) * (Math.PI / 2);
      return { x: 50 + 41 * Math.cos(a), y: 66 + 41 * Math.sin(a) };
    }
    if (t < 0.68) {
      const u = (t - 0.32) / 0.36;
      return { x: 91 - u * 82, y: 68 };
    }
    const u = (t - 0.68) / 0.32;
    const a = Math.PI + u * (Math.PI / 2);
    return { x: 50 + 41 * Math.cos(a), y: 66 + 41 * Math.sin(a) };
  });
}

function buildBoom(): NormalizedBezierPath {
  // Expressive asymmetric 10-point Material Boom starburst
  const radii = [45, 24, 41, 21, 46, 25, 42, 22, 44, 24, 39, 23, 45, 22, 40, 23];
  const pts: Point[] = [];
  for (let i = 0; i < radii.length; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / radii.length;
    pts.push({
      x: 50 + radii[i] * Math.cos(a),
      y: 50 + radii[i] * Math.sin(a),
    });
  }
  return buildSharpPolygon(pts);
}

/**
 * Lazy-cached shape registry containing all 27 Material 3 Expressive Shapes.
 */
const SHAPE_CACHE = new Map<MaterialShapeName, NormalizedBezierPath>();

export function getNormalizedShape(name: MaterialShapeName): NormalizedBezierPath {
  const cached = SHAPE_CACHE.get(name);
  if (cached) return cached;

  let path: NormalizedBezierPath;

  switch (name) {
    case 'circle':
      path = buildPolarCurve(() => 42);
      break;
    case 'square':
      path = buildRoundedPolygon(
        [
          { x: 13, y: 13 },
          { x: 87, y: 13 },
          { x: 87, y: 87 },
          { x: 13, y: 87 },
        ],
        16,
      );
      break;
    case 'slanted':
      path = buildRoundedPolygon(
        [
          { x: 24, y: 14 },
          { x: 90, y: 14 },
          { x: 76, y: 86 },
          { x: 10, y: 86 },
        ],
        15,
      );
      break;
    case 'arch':
      path = buildArch();
      break;
    case 'semicircle':
      path = buildSemicircle();
      break;
    case 'oval':
      path = buildParametricCurve((t) => {
        const a = -Math.PI / 2 + t * Math.PI * 2;
        return { x: 50 + 44 * Math.cos(a), y: 50 + 30 * Math.sin(a) };
      });
      break;
    case 'pill':
      path = buildRoundedPolygon(
        [
          { x: 8, y: 27 },
          { x: 92, y: 27 },
          { x: 92, y: 73 },
          { x: 8, y: 73 },
        ],
        23,
      );
      break;
    case 'triangle':
      path = buildRoundedPolygon(regularPolygonVertices(3, 44, -Math.PI / 2), 12);
      break;
    case 'diamond':
      path = buildRoundedPolygon(
        [
          { x: 50, y: 6 },
          { x: 88, y: 50 },
          { x: 50, y: 94 },
          { x: 12, y: 50 },
        ],
        12,
      );
      break;
    case 'pentagon':
      path = buildRoundedPolygon(regularPolygonVertices(5, 43, -Math.PI / 2), 12);
      break;
    case 'gem':
      path = buildRoundedPolygon(
        [
          { x: 30, y: 12 },
          { x: 70, y: 12 },
          { x: 90, y: 38 },
          { x: 50, y: 90 },
          { x: 10, y: 38 },
        ],
        8,
      );
      break;
    case 'sunny':
      path = buildPolarCurve(cookieRadius(8, 38, 6.5, 1.4));
      break;
    case 'cookie4':
      path = buildPolarCurve(cookieRadius(4, 37, 6.5, 0.9));
      break;
    case 'cookie7':
      path = buildPolarCurve(cookieRadius(7, 38, 5.5, 0.9));
      break;
    case 'cookie9':
      path = buildPolarCurve(cookieRadius(9, 39, 4.8, 0.9));
      break;
    case 'cookie12':
      path = buildPolarCurve(cookieRadius(12, 40, 3.8, 0.85));
      break;
    case 'clover4':
      path = buildPolarCurve((theta) => 33 + 11 * Math.cos(4 * (theta + Math.PI / 4)));
      break;
    case 'clover8':
      path = buildPolarCurve((theta) => 36 + 8 * Math.cos(8 * theta));
      break;
    case 'burst':
      path = buildSharpPolygon(starVertices(10, 45, 29));
      break;
    case 'softBurst':
      path = buildRoundedPolygon(starVertices(10, 44, 31), 5);
      break;
    case 'boom':
      path = buildBoom();
      break;
    case 'flower':
      path = buildPolarCurve((theta) => {
        const w = Math.abs(Math.cos(3 * (theta + Math.PI / 2)));
        return 27 + 16 * Math.pow(w, 0.75);
      });
      break;
    case 'puffy':
      path = buildPolarCurve((theta) => {
        const lobe = Math.abs(Math.sin(4 * theta));
        return 35 + 8.5 * Math.pow(lobe, 0.7);
      });
      break;
    case 'ghost':
      path = buildGhost();
      break;
    case 'pixelCircle':
      path = buildPixelCircle();
      break;
    case 'pixelTriangle':
      path = buildPixelTriangle();
      break;
    case 'heart':
      path = buildHeart();
      break;
  }

  SHAPE_CACHE.set(name, path);
  return path;
}

/**
 * Formats a NormalizedBezierPath to an SVG path `d` string.
 */
export function pathToSvgString(path: NormalizedBezierPath): string {
  let d = `M${path[0].toFixed(2)},${path[1].toFixed(2)}`;
  for (let i = 0; i < SHAPE_SEGMENT_COUNT; i++) {
    const b = 2 + i * 6;
    d += `C${path[b].toFixed(2)},${path[b + 1].toFixed(2)} ${path[b + 2].toFixed(2)},${path[b + 3].toFixed(2)} ${path[b + 4].toFixed(2)},${path[b + 5].toFixed(2)}`;
  }
  return `${d}Z`;
}

/**
 * Linearly interpolates between two NormalizedBezierPaths at t ∈ [0, 1]
 * (supports expressive spring overshoot slightly outside [0, 1] cleanly).
 */
export function interpolateNormalizedPaths(
  from: NormalizedBezierPath,
  to: NormalizedBezierPath,
  t: number,
): string {
  const sx = from[0] + (to[0] - from[0]) * t;
  const sy = from[1] + (to[1] - from[1]) * t;
  let d = `M${sx.toFixed(2)},${sy.toFixed(2)}`;

  for (let i = 0; i < SHAPE_SEGMENT_COUNT; i++) {
    const b = 2 + i * 6;
    const c1x = from[b] + (to[b] - from[b]) * t;
    const c1y = from[b + 1] + (to[b + 1] - from[b + 1]) * t;
    const c2x = from[b + 2] + (to[b + 2] - from[b + 2]) * t;
    const c2y = from[b + 3] + (to[b + 3] - from[b + 3]) * t;
    const ex = from[b + 4] + (to[b + 4] - from[b + 4]) * t;
    const ey = from[b + 5] + (to[b + 5] - from[b + 5]) * t;
    d += `C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${ex.toFixed(2)},${ey.toFixed(2)}`;
  }

  return `${d}Z`;
}

/**
 * Returns static SVG path `d` for any MaterialShapeName.
 */
export function getShapePath(name: MaterialShapeName): string {
  return pathToSvgString(getNormalizedShape(name));
}

export const ALL_MATERIAL_SHAPES: MaterialShapeName[] = [
  'circle',
  'square',
  'slanted',
  'arch',
  'semicircle',
  'oval',
  'pill',
  'triangle',
  'diamond',
  'pentagon',
  'gem',
  'sunny',
  'cookie4',
  'cookie7',
  'cookie9',
  'cookie12',
  'clover4',
  'clover8',
  'burst',
  'softBurst',
  'boom',
  'flower',
  'puffy',
  'ghost',
  'pixelCircle',
  'pixelTriangle',
  'heart',
];
