/* ---------------------------------------------------------------------------
   insights.js — figures out *which* coefficient changed and in which
   direction. The human-readable copy lives in the i18n string tables, so this
   module stays language-agnostic and just reports a structured result.
--------------------------------------------------------------------------- */

/**
 * Compare the previous and current coefficients and return the most-changed
 * coefficient plus its direction, or null when nothing meaningfully moved.
 * @returns {{ coefficient: 'a'|'b'|'c'|'d', direction: 'up'|'down' } | null}
 */
export function describeChange(prev, next) {
  if (!prev) return null
  const keys = ['a', 'b', 'c', 'd']
  let changed = null
  let maxDelta = 0
  for (const k of keys) {
    const delta = next[k] - prev[k]
    if (Math.abs(delta) > Math.abs(maxDelta)) {
      maxDelta = delta
      changed = k
    }
  }
  if (!changed || Math.abs(maxDelta) < 1e-9) return null
  return { coefficient: changed, direction: maxDelta > 0 ? 'up' : 'down' }
}
