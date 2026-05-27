/* ---------------------------------------------------------------------------
   cubic.js — pure mathematics, no React.

   Everything needed to fully analyse a polynomial of the form
       y = a·x³ + b·x² + c·x + d
   is computed here. The module is deliberately framework-agnostic so it can be
   unit-tested or reused on its own. It also gracefully degrades when `a` (and
   then `b`) are ~0, so the same functions describe quadratics and lines too.
--------------------------------------------------------------------------- */

const EPS = 1e-9;

/** Round to a sensible number of decimals for display (avoids -0 and 1e-16). */
export function round(value, decimals = 4) {
  if (!isFinite(value)) return value;
  const f = 10 ** decimals;
  const r = Math.round(value * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

/** Evaluate the cubic at a single x. */
export function evaluate({ a, b, c, d }, x) {
  return ((a * x + b) * x + c) * x + d;
}

/**
 * Real roots of the quadratic A·x² + B·x + C = 0.
 * Returns an array of 0, 1, or 2 real roots (no complex roots).
 */
export function quadraticRoots(A, B, C) {
  if (Math.abs(A) < EPS) {
    // Degenerates to a linear equation B·x + C = 0.
    if (Math.abs(B) < EPS) return [];
    return [-C / B];
  }
  const disc = B * B - 4 * A * C;
  if (disc < -EPS) return [];
  if (Math.abs(disc) <= EPS) return [-B / (2 * A)];
  const s = Math.sqrt(disc);
  return [(-B - s) / (2 * A), (-B + s) / (2 * A)].sort((p, q) => p - q);
}

/**
 * Real roots of a·x³ + b·x² + c·x + d = 0.
 * Uses the closed-form trigonometric / Cardano method for true cubics and
 * falls back to the quadratic / linear solvers when the leading terms vanish.
 */
export function cubicRoots({ a, b, c, d }) {
  if (Math.abs(a) < EPS) return quadraticRoots(b, c, d);

  // Normalise to x³ + px + q via the depressed-cubic substitution x = t - b/3a.
  const a1 = b / a;
  const a2 = c / a;
  const a3 = d / a;
  const p = a2 - (a1 * a1) / 3;
  const q = (2 * a1 ** 3) / 27 - (a1 * a2) / 3 + a3;
  const shift = -a1 / 3;

  const disc = (q * q) / 4 + (p * p * p) / 27;
  let roots;

  if (disc > EPS) {
    // One real root.
    const sqrtD = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sqrtD);
    const v = Math.cbrt(-q / 2 - sqrtD);
    roots = [u + v];
  } else if (Math.abs(disc) <= EPS) {
    // Repeated roots — up to two distinct real values.
    const u = Math.cbrt(-q / 2);
    roots = [2 * u, -u];
  } else {
    // Three distinct real roots (trigonometric solution).
    const m = 2 * Math.sqrt(-p / 3);
    const theta = Math.acos((3 * q) / (p * m)) / 3;
    roots = [0, 1, 2].map(
      (k) => m * Math.cos(theta - (2 * Math.PI * k) / 3)
    );
  }

  // Apply the shift, de-duplicate near-equal roots, and sort.
  const shifted = roots.map((t) => t + shift).sort((x, y) => x - y);
  const unique = [];
  for (const r of shifted) {
    if (!unique.some((u) => Math.abs(u - r) < 1e-6)) unique.push(r);
  }
  return unique;
}

/** First derivative coefficients: y' = 3a·x² + 2b·x + c. */
export function derivative({ a, b, c }) {
  return { A: 3 * a, B: 2 * b, C: c };
}

/** Second derivative value at x: y'' = 6a·x + 2b. */
function secondDerivativeAt({ a, b }, x) {
  return 6 * a * x + 2 * b;
}

/**
 * Critical points (local maxima / minima), found where y' = 0 and classified
 * with the second-derivative test.
 */
export function criticalPoints(coeffs) {
  const { A, B, C } = derivative(coeffs);
  const xs = quadraticRoots(A, B, C);
  return xs.map((x) => {
    const second = secondDerivativeAt(coeffs, x);
    let kind = 'saddle';
    if (second > EPS) kind = 'min';
    else if (second < -EPS) kind = 'max';
    return { x, y: evaluate(coeffs, x), kind };
  });
}

/** Inflection point: where y'' = 0, i.e. x = -b / (3a). Only one for a cubic. */
export function inflectionPoint(coeffs) {
  const { a, b } = coeffs;
  if (Math.abs(a) < EPS) return null; // not a cubic → no inflection
  const x = -b / (3 * a);
  return { x, y: evaluate(coeffs, x) };
}

/**
 * Monotonic intervals. Returns a list of { from, to, trend } segments using
 * ±Infinity for the open ends. `trend` is 'increasing' or 'decreasing'.
 */
export function monotonicity(coeffs) {
  const crit = criticalPoints(coeffs)
    .map((p) => p.x)
    .sort((x, y) => x - y);
  const bounds = [-Infinity, ...crit, Infinity];
  const { A, B, C } = derivative(coeffs);
  const segments = [];

  for (let i = 0; i < bounds.length - 1; i++) {
    const from = bounds[i];
    const to = bounds[i + 1];
    // Sample a point strictly inside the interval to read the slope's sign.
    let sample;
    if (from === -Infinity && to === Infinity) sample = 0;
    else if (from === -Infinity) sample = to - 1;
    else if (to === Infinity) sample = from + 1;
    else sample = (from + to) / 2;

    const slope = (A * sample + B) * sample + C;
    if (Math.abs(slope) < EPS) continue;
    segments.push({ from, to, trend: slope > 0 ? 'increasing' : 'decreasing' });
  }
  return segments;
}

/** The y-intercept is simply the constant term, plotted at x = 0. */
export function yIntercept(coeffs) {
  return { x: 0, y: coeffs.d };
}

/** Human label for the polynomial's effective degree given the coefficients. */
export function degreeLabel({ a, b, c }) {
  if (Math.abs(a) >= EPS) return 'Cubic';
  if (Math.abs(b) >= EPS) return 'Quadratic';
  if (Math.abs(c) >= EPS) return 'Linear';
  return 'Constant';
}

/** A pretty, sign-aware equation string, e.g. "y = 2x³ − x² + 3". */
export function formatEquation({ a, b, c, d }) {
  const term = (coef, suffix) => {
    if (Math.abs(coef) < EPS) return null;
    const mag = round(Math.abs(coef), 2);
    const shown = suffix && mag === 1 ? '' : mag;
    return { sign: coef < 0 ? '−' : '+', text: `${shown}${suffix}` };
  };
  const parts = [
    term(a, 'x³'),
    term(b, 'x²'),
    term(c, 'x'),
    term(d, ''),
  ].filter(Boolean);

  if (parts.length === 0) return 'y = 0';
  let out = `y = ${parts[0].sign === '−' ? '−' : ''}${parts[0].text}`;
  for (let i = 1; i < parts.length; i++) {
    out += ` ${parts[i].sign} ${parts[i].text}`;
  }
  return out;
}

/**
 * Intersection points of two polynomials f and g. The x-values are the real
 * roots of (f − g) = 0, which is itself at most a cubic, so we reuse the
 * cubic solver on the coefficient differences.
 */
export function intersections(f, g) {
  const diff = { a: f.a - g.a, b: f.b - g.b, c: f.c - g.c, d: f.d - g.d }
  // If every coefficient matches the curves are identical — no isolated points.
  if (['a', 'b', 'c', 'd'].every((k) => Math.abs(diff[k]) < EPS)) return []
  return cubicRoots(diff).map((x) => ({ x, y: evaluate(f, x) }))
}

/**
 * One-stop analysis bundle consumed by the UI. Each field is display-ready.
 */
export function analyze(coeffs) {
  return {
    equation: formatEquation(coeffs),
    degree: degreeLabel(coeffs),
    yIntercept: yIntercept(coeffs),
    xIntercepts: cubicRoots(coeffs).map((x) => ({ x, y: 0 })),
    criticalPoints: criticalPoints(coeffs),
    inflection: inflectionPoint(coeffs),
    monotonicity: monotonicity(coeffs),
    derivative: derivative(coeffs),
  };
}
