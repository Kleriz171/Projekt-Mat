import { useMemo, useRef, useState } from 'react'
import createPlotlyComponent from 'react-plotly.js/factory'
import Plotly from 'plotly.js-dist-min'
import { evaluate, intersections } from '../math/cubic.js'
import { useLang } from '../i18n/LanguageContext.jsx'

// react-plotly.js ships against the full plotly build; we wire it to the
// lighter `dist-min` bundle ourselves to keep the app smaller.
const Plot = createPlotlyComponent(Plotly)

const X_MIN = -10
const X_MAX = 10
const SAMPLES = 400

// Densely sample any function f(x) across the visible x-range.
function sample(fn) {
  const xs = []
  const ys = []
  const step = (X_MAX - X_MIN) / SAMPLES
  for (let i = 0; i <= SAMPLES; i++) {
    const x = X_MIN + i * step
    xs.push(x)
    ys.push(fn(x))
  }
  return { xs, ys }
}

/**
 * The graphing surface. Renders the primary curve and its notable points; can
 * also overlay the derivative, shade an inequality region, and draw a second
 * curve with its intersection points. Exposes a small floating control bar for
 * the derivative toggle and PNG export.
 */
export default function FunctionPlot({
  coeffs,
  analysis,
  relation = '=',
  compareCoeffs = null,
}) {
  const { t } = useLang()
  const [showDerivative, setShowDerivative] = useState(false)
  // Hovered point on a curve → drives the live tangent line.
  // Shape: { x, c } where `c` is the coefficients of the hovered function.
  const [hover, setHover] = useState(null)
  const gdRef = useRef(null) // Plotly graph div, captured for export.

  const curve = useMemo(() => sample((x) => evaluate(coeffs, x)), [coeffs])
  const curveB = useMemo(
    () => (compareCoeffs ? sample((x) => evaluate(compareCoeffs, x)) : null),
    [compareCoeffs]
  )
  const { A, B, C } = analysis.derivative
  const deriv = useMemo(
    () => (showDerivative ? sample((x) => (A * x + B) * x + C) : null),
    [showDerivative, A, B, C]
  )

  // Tangent line at the hovered point: a short segment with slope f′(x₀),
  // kept short so it reads as a tangent and doesn't blow up the y-range.
  const tangent = useMemo(() => {
    if (!hover) return null
    const { x: x0, c } = hover
    const slope = (3 * c.a * x0 + 2 * c.b) * x0 + c.c // f′(x₀)
    const y0 = evaluate(c, x0)
    const span = 2.5
    const x1 = Math.max(X_MIN, x0 - span)
    const x2 = Math.min(X_MAX, x0 + span)
    return {
      x0,
      y0,
      slope,
      xs: [x1, x2],
      ys: [y0 + slope * (x1 - x0), y0 + slope * (x2 - x0)],
    }
  }, [hover])

  // Fixed y-range derived from the visible curve(s) so shaded regions have a
  // finite boundary to fill toward. Padded for breathing room.
  const yRange = useMemo(() => {
    let all = [...curve.ys]
    if (curveB) all = all.concat(curveB.ys)
    const finite = all.filter(Number.isFinite)
    let lo = Math.min(...finite)
    let hi = Math.max(...finite)
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo === hi) {
      lo = -10
      hi = 10
    }
    const pad = (hi - lo) * 0.15 || 1
    return [lo - pad, hi + pad]
  }, [curve, curveB])

  const pointTrace = (points, name, color, symbol = 'circle') => ({
    x: points.map((p) => p.x),
    y: points.map((p) => p.y),
    mode: 'markers',
    type: 'scatter',
    name,
    marker: { size: 11, color, line: { color: '#0b1020', width: 2 }, symbol },
    hovertemplate: `<b>${name}</b><br>(%{x:.3f}, %{y:.3f})<extra></extra>`,
  })

  const maxima = analysis.criticalPoints.filter((p) => p.kind === 'max')
  const minima = analysis.criticalPoints.filter((p) => p.kind === 'min')
  const isInequality = relation !== '='
  const shadeAbove = relation === '>' || relation === '≥'
  const strict = relation === '<' || relation === '>'

  const data = []

  // Inequality region: a self-closing polygon between the curve and an edge.
  if (isInequality) {
    const boundY = shadeAbove ? yRange[1] : yRange[0]
    data.push({
      x: [...curve.xs, X_MAX, X_MIN],
      y: [...curve.ys, boundY, boundY],
      fill: 'toself',
      fillcolor: 'rgba(129,140,248,0.18)',
      line: { width: 0 },
      type: 'scatter',
      mode: 'none',
      name: `y ${relation} f(x)`,
      hoverinfo: 'skip',
    })
  }

  // Primary curve (dashed boundary for strict inequalities).
  data.push({
    x: curve.xs,
    y: curve.ys,
    mode: 'lines',
    type: 'scatter',
    name: 'f(x)',
    line: {
      color: '#a5b4fc',
      width: 3,
      shape: 'spline',
      dash: isInequality && strict ? 'dash' : 'solid',
    },
    hovertemplate: '(%{x:.3f}, %{y:.3f})<extra></extra>',
  })

  // Derivative overlay.
  if (deriv) {
    data.push({
      x: deriv.xs,
      y: deriv.ys,
      mode: 'lines',
      type: 'scatter',
      name: "f'(x)",
      line: { color: '#fbbf24', width: 2, dash: 'dot', shape: 'spline' },
      hovertemplate: "f': (%{x:.3f}, %{y:.3f})<extra></extra>",
    })
  }

  // Live tangent line at the hovered point (drawn above the curves).
  if (tangent) {
    data.push({
      x: tangent.xs,
      y: tangent.ys,
      mode: 'lines',
      type: 'scatter',
      line: { color: '#f8fafc', width: 2, dash: 'dash' },
      showlegend: false,
      hoverinfo: 'skip',
    })
    data.push({
      x: [tangent.x0],
      y: [tangent.y0],
      mode: 'markers',
      type: 'scatter',
      marker: { size: 9, color: '#f8fafc', line: { color: '#0b1020', width: 2 } },
      showlegend: false,
      hovertemplate: `f′(${tangent.x0.toFixed(2)}) = ${tangent.slope.toFixed(2)}<extra></extra>`,
    })
  }

  // Comparison curve + intersections.
  if (curveB) {
    data.push({
      x: curveB.xs,
      y: curveB.ys,
      mode: 'lines',
      type: 'scatter',
      name: 'g(x)',
      line: { color: '#fb7185', width: 3, shape: 'spline' },
      hovertemplate: 'g: (%{x:.3f}, %{y:.3f})<extra></extra>',
    })
    const cross = intersections(coeffs, compareCoeffs).filter(
      (p) => p.x >= X_MIN && p.x <= X_MAX
    )
    data.push(pointTrace(cross, t.plot.intersection, '#f0abfc', 'star'))
  }

  // Notable points (skipped for inequalities to keep the shaded view clean).
  if (!isInequality) {
    data.push(
      pointTrace(analysis.xIntercepts, t.plot.xIntercept, '#f472b6', 'x'),
      pointTrace([analysis.yIntercept], t.plot.yIntercept, '#fbbf24', 'circle'),
      pointTrace(maxima, t.plot.localMax, '#34d399', 'triangle-up'),
      pointTrace(minima, t.plot.localMin, '#22d3ee', 'triangle-down')
    )
    if (analysis.inflection) {
      data.push(pointTrace([analysis.inflection], t.plot.inflection, '#f97316', 'diamond'))
    }
  }

  const layout = {
    autosize: true,
    margin: { l: 44, r: 16, t: 16, b: 36 },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(8,11,26,0.55)',
    font: { color: '#cbd5e1', family: 'ui-sans-serif, system-ui' },
    hovermode: 'closest',
    hoverlabel: { bgcolor: '#0b1020', bordercolor: '#6366f1' },
    dragmode: 'pan',
    legend: { orientation: 'h', y: -0.16, bgcolor: 'rgba(0,0,0,0)', font: { size: 11 } },
    xaxis: {
      range: [X_MIN, X_MAX],
      gridcolor: 'rgba(148,163,184,0.12)',
      zerolinecolor: 'rgba(226,232,240,0.55)',
      zerolinewidth: 2,
      tickfont: { size: 11 },
    },
    yaxis: {
      range: isInequality ? yRange : undefined,
      autorange: !isInequality,
      gridcolor: 'rgba(148,163,184,0.12)',
      zerolinecolor: 'rgba(226,232,240,0.55)',
      zerolinewidth: 2,
      tickfont: { size: 11 },
    },
  }

  const exportPng = () => {
    if (!gdRef.current) return
    Plotly.downloadImage(gdRef.current, {
      format: 'png',
      width: 1400,
      height: 900,
      filename: 'function-lab',
      // Give the export a solid dark background instead of transparency.
      setBackground: '#0b1020',
    })
  }

  // Small floating control: derivative toggle + PNG export.
  const btn =
    'rounded-lg border px-2.5 py-1 text-xs font-medium backdrop-blur transition-colors'

  return (
    <div className="relative h-full w-full">
      <div className="absolute right-2 top-2 z-10 flex gap-2">
        <button
          onClick={() => setShowDerivative((v) => !v)}
          className={`${btn} ${
            showDerivative
              ? 'border-amber-300/60 bg-amber-400/20 text-amber-200'
              : 'border-white/15 bg-white/5 text-slate-300'
          }`}
        >
          f′(x)
        </button>
        <button
          onClick={exportPng}
          className={`${btn} border-white/15 bg-white/5 text-slate-300 hover:text-white`}
        >
          ⬇ PNG
        </button>
      </div>
      <Plot
        data={data}
        layout={layout}
        config={{ displayModeBar: false, responsive: true, scrollZoom: true }}
        style={{ width: '100%', height: '100%' }}
        useResizeHandler
        onInitialized={(_, gd) => (gdRef.current = gd)}
        onUpdate={(_, gd) => (gdRef.current = gd)}
        onHover={(e) => {
          // Only the f(x)/g(x) line traces carry these names; ignore markers.
          const p = e.points.find(
            (pt) => pt.data.name === 'f(x)' || pt.data.name === 'g(x)'
          )
          if (!p) return
          const c = p.data.name === 'g(x)' ? compareCoeffs : coeffs
          if (c) setHover({ x: p.x, c })
        }}
        onUnhover={() => setHover(null)}
      />
    </div>
  )
}
