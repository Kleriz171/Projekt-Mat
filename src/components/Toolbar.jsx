import { motion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext.jsx'

const TYPE_IDS = ['linear', 'quadratic', 'cubic']
// '=' draws a plain curve; the others shade the half-plane satisfying y _ f(x).
const RELATIONS = ['=', '<', '≤', '>', '≥']

/** A pill-style segmented control. `options` is [{ id, label }]. */
function Segmented({ options, value, onChange, layoutId }) {
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
      {options.map((opt) => {
        const active = opt.id === value
        return (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            className="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/80 to-cyan-500/80"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={`relative z-10 ${active ? 'text-white' : 'text-slate-300'}`}
            >
              {opt.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * Top toolbar: function type, relation (for inequalities), and the compare
 * toggle. Stateless — everything is lifted to App.
 */
export default function Toolbar({
  type,
  relation,
  compare,
  onType,
  onRelation,
  onToggleCompare,
}) {
  const { t } = useLang()
  const typeOptions = TYPE_IDS.map((id) => ({ id, label: t.types[id] }))
  const relOptions = RELATIONS.map((r) => ({ id: r, label: r }))

  return (
    <div className="glass flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl px-5 py-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-widest text-slate-400">
          {t.functionType}
        </span>
        <Segmented
          options={typeOptions}
          value={type}
          onChange={onType}
          layoutId="type-pill"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-widest text-slate-400">
          {t.relation}
        </span>
        <Segmented
          options={relOptions}
          value={relation}
          onChange={onRelation}
          layoutId="rel-pill"
        />
      </div>

      <div className="ml-auto flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-widest text-slate-400">
          {t.compare}
        </span>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={onToggleCompare}
          className={`rounded-xl px-4 py-1.5 text-sm font-semibold transition-colors ${
            compare
              ? 'bg-gradient-to-r from-fuchsia-500 to-amber-400 text-white shadow-lg shadow-fuchsia-500/30'
              : 'border border-white/15 bg-white/5 text-slate-200'
          }`}
        >
          {compare ? t.secondFnActive : t.addSecond}
        </motion.button>
      </div>
    </div>
  )
}
