import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Toolbar from './components/Toolbar.jsx'
import ControlPanel, { VISIBLE_KEYS } from './components/ControlPanel.jsx'
import AnalysisPanel from './components/AnalysisPanel.jsx'
import EducationalNotes from './components/EducationalNotes.jsx'
import Presets from './components/Presets.jsx'
import { analyze, intersections, round } from './math/cubic.js'
import { describeChange } from './math/insights.js'
import { encodeState, decodeState } from './lib/persist.js'
import { useLang } from './i18n/LanguageContext.jsx'

// Plotly is a heavy dependency; lazy-load it so the UI shell paints instantly
// and the graphing bundle is fetched as a separate chunk.
const FunctionPlot = lazy(() => import('./components/FunctionPlot.jsx'))

// Sensible starting points per function type.
const PRESETS = {
  linear: { a: 0, b: 0, c: 1, d: 0 },
  quadratic: { a: 0, b: 1, c: 0, d: -3 },
  cubic: { a: 1, b: 0, c: -3, d: 1 },
}
const DEFAULT_G = { a: 0, b: 0, c: -1, d: 2 }

const randCoeff = () => Math.round((Math.random() * 20 - 10) * 10) / 10

// Zero out any coefficient that isn't editable for the given type.
function constrain(coeffs, type) {
  const keep = VISIBLE_KEYS[type]
  const out = { ...coeffs }
  for (const k of ['a', 'b', 'c', 'd']) if (!keep.includes(k)) out[k] = 0
  return out
}

// Restore state from the URL hash on first load, else fall back to defaults.
function initialState() {
  const saved = decodeState(typeof window !== 'undefined' ? window.location.hash : '')
  return (
    saved || {
      type: 'cubic',
      relation: '=',
      compare: false,
      coeffs: PRESETS.cubic,
      coeffsB: DEFAULT_G,
    }
  )
}

export default function App() {
  const { t, lang, toggle } = useLang()
  const init = initialState()
  const [type, setType] = useState(init.type)
  const [relation, setRelation] = useState(init.relation)
  const [compare, setCompare] = useState(init.compare)
  const [coeffs, setCoeffs] = useState(init.coeffs)
  const [coeffsB, setCoeffsB] = useState(init.coeffsB)
  const [change, setChange] = useState(null)
  const [copied, setCopied] = useState(false)
  const prevRef = useRef(init.coeffs)

  const analysis = useMemo(() => analyze(coeffs), [coeffs])
  const analysisB = useMemo(() => analyze(coeffsB), [coeffsB])
  const crossings = useMemo(
    () => (compare ? intersections(coeffs, coeffsB) : []),
    [compare, coeffs, coeffsB]
  )

  // Keep the URL hash in sync with state (debounced via rAF-free microtask).
  useEffect(() => {
    const hash = '#' + encodeState({ type, relation, compare, coeffs, coeffsB })
    window.history.replaceState(null, '', hash)
  }, [type, relation, compare, coeffs, coeffsB])

  const apply = (next) => {
    setChange(describeChange(prevRef.current, next))
    prevRef.current = next
    setCoeffs(next)
  }

  const handleSlider = (name, value) => apply({ ...coeffs, [name]: value })
  const handleSliderB = (name, value) => setCoeffsB({ ...coeffsB, [name]: value })

  const handleType = (next) => {
    setType(next)
    prevRef.current = PRESETS[next]
    setChange(null)
    setCoeffs(PRESETS[next])
    setCoeffsB((g) => constrain(g, next))
  }

  const handleRandom = () => {
    const r = {}
    for (const k of ['a', 'b', 'c', 'd'])
      r[k] = VISIBLE_KEYS[type].includes(k) ? randCoeff() : 0
    apply(r)
  }
  const handleReset = () => {
    prevRef.current = PRESETS[type]
    setChange(null)
    setCoeffs(PRESETS[type])
  }

  const handlePreset = (p) => {
    setType(p.type)
    prevRef.current = p.coeffs
    setChange(null)
    setCoeffs(p.coeffs)
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard may be blocked; the URL is shareable from the address bar */
    }
  }

  return (
    <div className="mx-auto flex min-h-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:py-10">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div className="flex flex-col gap-1">
          <h1 className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
            Function Lab
          </h1>
          <p className="text-sm text-slate-400">{t.tagline}</p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={toggle}
            aria-label="Toggle language"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
          >
            {lang === 'en' ? '🇦🇱' : '🇬🇧'} {t.toLanguage}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleShare}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
          >
            {copied ? `✓ ${t.linkCopied}` : `🔗 ${t.share}`}
          </motion.button>
        </div>
      </motion.header>

      <Toolbar
        type={type}
        relation={relation}
        compare={compare}
        onType={handleType}
        onRelation={setRelation}
        onToggleCompare={() => setCompare((v) => !v)}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(280px,360px)_1fr]">
        <div className="flex flex-col gap-6">
          <ControlPanel
            coeffs={coeffs}
            type={type}
            onChange={handleSlider}
            title={t.functionF}
            accent="#a5b4fc"
            showActions
            onRandom={handleRandom}
            onReset={handleReset}
          />

          <AnimatePresence>
            {compare && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <ControlPanel
                  coeffs={coeffsB}
                  type={type}
                  onChange={handleSliderB}
                  title={t.functionG}
                  accent="#fb7185"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          layout
          className="glass min-h-[420px] rounded-3xl p-3 lg:min-h-[520px]"
        >
          <Suspense
            fallback={
              <div className="flex h-full min-h-[400px] items-center justify-center text-sm text-slate-400">
                {t.loadingGraph}
              </div>
            }
          >
            <FunctionPlot
              coeffs={coeffs}
              analysis={analysis}
              relation={relation}
              compareCoeffs={compare ? coeffsB : null}
            />
          </Suspense>
        </motion.div>
      </div>

      <Presets onPick={handlePreset} />

      <AnimatePresence>
        {compare && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="glass rounded-3xl p-5"
          >
            <h2 className="text-sm font-semibold text-white">
              f(x) ∩ g(x){' '}
              <span className="font-normal text-slate-400">
                · {crossings.length}{' '}
                {crossings.length === 1
                  ? t.intersectionSingular
                  : t.intersectionPlural}
              </span>
            </h2>
            <p className="mt-2 font-mono text-sm text-fuchsia-200">
              {crossings.length
                ? crossings
                    .map((p) => `(${round(p.x, 2)}, ${round(p.y, 2)})`)
                    .join('   ')
                : t.noMeet}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {compare ? (
        <>
          {/* Side-by-side analysis of both functions when comparing. */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AnalysisPanel analysis={analysis} fnLabel="f(x)" accent="#a5b4fc" />
            <AnalysisPanel analysis={analysisB} fnLabel="g(x)" accent="#fb7185" />
          </div>
          <EducationalNotes change={change} />
        </>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnalysisPanel analysis={analysis} fnLabel="f(x)" accent="#a5b4fc" />
          <EducationalNotes change={change} />
        </div>
      )}

      <footer className="pt-2 text-center text-xs text-slate-500">
        {t.builtWith}
      </footer>
    </div>
  )
}
