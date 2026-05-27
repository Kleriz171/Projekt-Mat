import { motion } from 'framer-motion'
import { round } from '../math/cubic.js'
import { useLang } from '../i18n/LanguageContext.jsx'

// Format a point as "(x, y)" with friendly rounding.
const pt = (p) => `(${round(p.x, 2)}, ${round(p.y, 2)})`

// Format an interval bound, using ∞ symbols for the open ends.
const bound = (v) =>
  v === Infinity ? '+∞' : v === -Infinity ? '−∞' : round(v, 2)

function Stat({ label, children }) {
  return (
    <div className="glass-strong rounded-2xl p-4">
      <p className="text-[11px] uppercase tracking-widest text-slate-400">
        {label}
      </p>
      <div className="mt-1 text-sm text-white">{children}</div>
    </div>
  )
}

/**
 * The full automatic analysis of one function. `fnLabel` (e.g. "f(x)") and
 * `accent` let the same card identify either the primary or comparison curve.
 */
export default function AnalysisPanel({ analysis, fnLabel = null, accent = '#a5b4fc' }) {
  const { t } = useLang()
  const { yIntercept, xIntercepts, criticalPoints, inflection, monotonicity, derivative, degree } =
    analysis

  const maxima = criticalPoints.filter((p) => p.kind === 'max')
  const minima = criticalPoints.filter((p) => p.kind === 'min')

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass rounded-3xl p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          {t.analysis}
          {fnLabel && (
            <span className="font-mono text-sm" style={{ color: accent }}>
              · {fnLabel}
            </span>
          )}
        </h2>
        <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-200">
          {t.degrees[degree] ?? degree}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Stat label={t.yIntercept}>{pt(yIntercept)}</Stat>

        <Stat label={t.xIntercepts}>
          {xIntercepts.length
            ? xIntercepts.map((p) => round(p.x, 2)).join(',  ')
            : t.none}
        </Stat>

        <Stat label={t.localMax}>
          {maxima.length ? maxima.map(pt).join('  ') : '—'}
        </Stat>

        <Stat label={t.localMin}>
          {minima.length ? minima.map(pt).join('  ') : '—'}
        </Stat>

        <Stat label={t.inflection}>{inflection ? pt(inflection) : '—'}</Stat>

        <Stat label={t.derivative}>
          <span className="font-mono">
            {round(derivative.A, 2)}x² + {round(derivative.B, 2)}x +{' '}
            {round(derivative.C, 2)}
          </span>
        </Stat>
      </div>

      <div className="glass-strong mt-3 rounded-2xl p-4">
        <p className="text-[11px] uppercase tracking-widest text-slate-400">
          {t.incDec}
        </p>
        <ul className="mt-2 space-y-1 text-sm">
          {monotonicity.map((seg, i) => (
            <li key={i} className="flex items-center gap-2">
              <span
                className={
                  seg.trend === 'increasing'
                    ? 'text-emerald-300'
                    : 'text-cyan-300'
                }
              >
                {seg.trend === 'increasing' ? '↗' : '↘'}
              </span>
              <span className="font-mono text-slate-200">
                ({bound(seg.from)}, {bound(seg.to)})
              </span>
              <span className="text-slate-400">
                {seg.trend === 'increasing' ? t.increasing : t.decreasing}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
