# Function Lab

Interactive visualizer for **linear, quadratic and cubic** functions
(`y = ax³ + bx² + cx + d`), with real-time graphing and automatic
mathematical analysis. A modern, Desmos-style teaching tool.

## Features

- **Function types:** linear, quadratic, cubic — sliders adapt to each.
- **Live sliders + exact numeric entry** for `a`, `b`, `c`, `d`
  (range −10…10, step 0.1) — the graph redraws instantly.
- **Plotly graph** on a clean dark grid with bold x/y axes, coloured critical
  points, hover coordinates, pan & scroll-zoom.
- **Automatic analysis:** y-intercept, x-intercepts (real roots via a
  closed-form cubic solver), local max/min, inflection point, derivative, and
  increasing/decreasing intervals.
- **Inequality shading:** pick `<` `≤` `>` `≥` to shade the region where
  `y _ f(x)` holds (dashed boundary for strict inequalities).
- **Compare two functions** with automatic intersection points.
- **Derivative overlay** toggle and **PNG export** of the graph.
- **Example gallery** of instructive presets.
- **Shareable URL** — the full state is encoded in the link.
- **Educational notes** explaining what each coefficient does and what changed.
- Dark glassmorphism UI, gradient background, Framer Motion animations,
  responsive. Plotly is lazy-loaded so the shell paints instantly.

## Tech

React · Vite · Plotly.js · Tailwind CSS v4 · Framer Motion · Vitest

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
npm test         # run the math unit tests (Vitest)
```

## Project structure

```
src/
  math/
    cubic.js        # pure math: roots, derivatives, critical/inflection points
    cubic.test.js   # Vitest unit tests for the math core
    insights.js     # plain-language educational copy + change detection
    presets.js      # example function gallery
  lib/
    persist.js      # encode/decode app state to the URL hash
  components/
    Toolbar.jsx            # function type, relation, compare toggle
    ControlPanel.jsx       # equation + sliders + actions
    CoefficientSlider.jsx  # one slider + numeric entry
    FunctionPlot.jsx       # the Plotly graph (lazy-loaded)
    AnalysisPanel.jsx      # computed results
    EducationalNotes.jsx   # teaching text
    Presets.jsx            # example gallery
  App.jsx           # state + layout
```
