/* ---------------------------------------------------------------------------
   presets.js — a small gallery of instructive example functions. Each preset
   carries a stable `id` (used to look up its translated name/note) plus the
   function type and coefficients.
--------------------------------------------------------------------------- */
export const PRESETS = [
  { id: 'three-roots', type: 'cubic', coeffs: { a: 1, b: 0, c: -3, d: 0 } },
  { id: 'repeated-root', type: 'cubic', coeffs: { a: 1, b: -3, c: 0, d: 4 } },
  { id: 'one-root', type: 'cubic', coeffs: { a: 1, b: 0, c: 1, d: 1 } },
  { id: 'steep-s', type: 'cubic', coeffs: { a: 2, b: 1, c: -5, d: 0 } },
  { id: 'parabola', type: 'quadratic', coeffs: { a: 0, b: 1, c: -2, d: -3 } },
  { id: 'down-parabola', type: 'quadratic', coeffs: { a: 0, b: -1, c: 0, d: 4 } },
  { id: 'line', type: 'linear', coeffs: { a: 0, b: 0, c: 2, d: -1 } },
]
