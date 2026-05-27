import { motion } from 'framer-motion'
import { PRESETS } from '../math/presets.js'
import { useLang } from '../i18n/LanguageContext.jsx'

/**
 * A gallery of instructive example functions. Clicking one loads its type and
 * coefficients into the app. Names/notes come from the active language.
 */
export default function Presets({ onPick }) {
  const { t } = useLang()
  return (
    <div className="glass rounded-3xl p-5">
      <p className="mb-3 text-[11px] uppercase tracking-widest text-slate-400">
        {t.examples}
      </p>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => {
          const label = t.presets[p.id]
          return (
            <motion.button
              key={p.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onPick(p)}
              title={label.note}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-slate-200 hover:border-indigo-400/50 hover:bg-indigo-500/10"
            >
              <span className="block font-semibold text-white">{label.name}</span>
              <span className="text-slate-400">{label.note}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
