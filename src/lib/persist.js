/* ---------------------------------------------------------------------------
   persist.js — compact, human-ish serialization of the whole app state into
   the URL hash, so a configured graph can be bookmarked or shared by link.

   Format: #t=cubic&r==&cmp=1&f=1,0,-3,1&g=0,0,-1,2
--------------------------------------------------------------------------- */
const KEYS = ['a', 'b', 'c', 'd']

const coeffsToStr = (c) => KEYS.map((k) => c[k]).join(',')
const strToCoeffs = (s) => {
  const parts = String(s).split(',').map(Number)
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) return null
  return { a: parts[0], b: parts[1], c: parts[2], d: parts[3] }
}

/** Encode state into a URL hash string (without the leading '#'). */
export function encodeState({ type, relation, compare, coeffs, coeffsB }) {
  const params = new URLSearchParams()
  params.set('t', type)
  params.set('r', relation)
  params.set('cmp', compare ? '1' : '0')
  params.set('f', coeffsToStr(coeffs))
  params.set('g', coeffsToStr(coeffsB))
  return params.toString()
}

/** Decode state from the current location hash, returning null if absent. */
export function decodeState(hash) {
  const raw = (hash || '').replace(/^#/, '')
  if (!raw) return null
  const p = new URLSearchParams(raw)
  const f = strToCoeffs(p.get('f'))
  if (!f) return null

  const type = ['linear', 'quadratic', 'cubic'].includes(p.get('t'))
    ? p.get('t')
    : 'cubic'
  const relation = ['=', '<', '≤', '>', '≥'].includes(p.get('r'))
    ? p.get('r')
    : '='

  return {
    type,
    relation,
    compare: p.get('cmp') === '1',
    coeffs: f,
    coeffsB: strToCoeffs(p.get('g')) || { a: 0, b: 0, c: -1, d: 2 },
  }
}
