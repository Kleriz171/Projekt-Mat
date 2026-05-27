import { AnimatePresence, motion } from 'framer-motion'
import { COEFF_COLORS } from './ControlPanel.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

/**
 * Bottom card: a live "what just changed" banner plus a reference grid that
 * explains the role of every coefficient. Pure teaching aid.
 *
 * `change` is the structured result from describeChange:
 *   { coefficient: 'a'|'b'|'c'|'d', direction: 'up'|'down' } | null
 */
export default function EducationalNotes({ change }) {
  const { t } = useLang()
  const changeText = change
    ? t.change[change.coefficient][change.direction]
    : null

  return (
    <div className="glass rounded-3xl p-6">
      <h2 className="mb-3 text-lg font-semibold text-white">{t.whyChanges}</h2>

      <div className="min-h-[3.25rem]">
        <AnimatePresence mode="wait">
          {change ? (
            <motion.div
              key={changeText}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
            >
              <span
                className="mt-0.5 rounded-md px-2 py-0.5 font-mono text-sm font-bold text-slate-900"
                style={{ background: COEFF_COLORS[change.coefficient] }}
              >
                {change.coefficient}
              </span>
              <p className="text-sm text-slate-200">{changeText}</p>
            </motion.div>
          ) : (
            <motion.p
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-400"
            >
              {t.idleHint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Object.entries(t.coeffRoles).map(([key, role]) => (
          <div key={key} className="rounded-2xl bg-white/[0.03] p-3">
            <p
              className="text-sm font-semibold"
              style={{ color: COEFF_COLORS[key] }}
            >
              {role.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {role.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
