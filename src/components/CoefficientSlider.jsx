import { motion } from 'framer-motion'

// Clamp a typed value into the allowed slider range.
const clamp = (n) => Math.min(10, Math.max(-10, n))

/**
 * A single labelled control for one coefficient (a, b, c or d): a slider for
 * quick exploration plus an editable numeric field for exact values. Range and
 * step follow the spec: −10 … 10, step 0.1.
 */
export default function CoefficientSlider({ name, label, value, color, onChange }) {
  const handleNumber = (e) => {
    const n = parseFloat(e.target.value)
    if (Number.isFinite(n)) onChange(name, clamp(n))
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-slate-200">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
          {label}
        </span>
        <motion.input
          key={`badge-${name}`}
          type="number"
          min={-10}
          max={10}
          step={0.1}
          value={value}
          aria-label={`Exact value for ${name}`}
          onChange={handleNumber}
          className="w-20 rounded-md bg-white/5 px-2 py-0.5 text-right font-mono text-sm tabular-nums text-white outline-none focus:ring-1 focus:ring-indigo-400"
        />
      </div>
      <input
        type="range"
        min={-10}
        max={10}
        step={0.1}
        value={value}
        aria-label={`Coefficient ${name}`}
        onChange={(e) => onChange(name, parseFloat(e.target.value))}
      />
    </div>
  )
}
