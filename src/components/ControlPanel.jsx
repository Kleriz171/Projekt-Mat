import { motion } from 'framer-motion'
import CoefficientSlider from './CoefficientSlider.jsx'
import { formatEquation } from '../math/cubic.js'
import { useLang } from '../i18n/LanguageContext.jsx'

// Brand colour per coefficient, reused by the sliders and the plot legend.
export const COEFF_COLORS = {
  a: '#818cf8', // indigo
  b: '#22d3ee', // cyan
  c: '#34d399', // emerald
  d: '#fbbf24', // amber
}

const LABELS = { a: 'a · x³', b: 'b · x²', c: 'c · x', d: 'd' }

// Which coefficients are editable for each function type. Hidden ones are
// pinned to 0 by the parent so the math stays correct.
export const VISIBLE_KEYS = {
  linear: ['c', 'd'],
  quadratic: ['b', 'c', 'd'],
  cubic: ['a', 'b', 'c', 'd'],
}

/**
 * A reusable function editor: live equation, the relevant sliders, and
 * (optionally) the Random/Reset actions. Used for both the primary function
 * and the comparison function.
 */
export default function ControlPanel({
  coeffs,
  type,
  onChange,
  title,
  accent = '#a5b4fc',
  showActions = false,
  onRandom,
  onReset,
}) {
  const { t } = useLang()
  const keys = VISIBLE_KEYS[type] ?? VISIBLE_KEYS.cubic

  return (
    <div className="glass flex flex-col gap-5 rounded-3xl p-6">
      <div>
        <p
          className="text-xs uppercase tracking-widest"
          style={{ color: accent }}
        >
          {title}
        </p>
        <motion.p
          key={formatEquation(coeffs)}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 font-mono text-xl text-white"
        >
          {formatEquation(coeffs)}
        </motion.p>
      </div>

      <div className="flex flex-col gap-4">
        {keys.map((k) => (
          <CoefficientSlider
            key={k}
            name={k}
            label={LABELS[k]}
            value={coeffs[k]}
            color={COEFF_COLORS[k]}
            onChange={onChange}
          />
        ))}
      </div>

      {showActions && (
        <div className="flex gap-3 pt-1">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onRandom}
            className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30"
          >
            {t.random}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onReset}
            className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200"
          >
            {t.reset}
          </motion.button>
        </div>
      )}
    </div>
  )
}
