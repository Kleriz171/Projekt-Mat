/* ---------------------------------------------------------------------------
   strings.js — all user-facing copy in English (en) and Albanian (sq).
   Components read from here via the language context, so adding a language is
   just a matter of adding another top-level key with the same shape.
--------------------------------------------------------------------------- */
export const STRINGS = {
  en: {
    tagline:
      'Explore linear, quadratic and cubic functions — shade inequalities, overlay the derivative, and compare two curves.',
    share: 'Share',
    linkCopied: 'Link copied',
    toLanguage: 'Shqip', // label on the toggle when this language is active

    functionType: 'Function type',
    types: { linear: 'Linear', quadratic: 'Quadratic', cubic: 'Cubic' },
    relation: 'Relation (y __ f(x))',
    compare: 'Compare',
    addSecond: '+ Add second function',
    secondFnActive: '✓ Second function',

    functionF: 'Function f(x)',
    functionG: 'Function g(x)',
    random: '🎲 Random',
    reset: '↺ Reset',

    examples: 'Examples',
    loadingGraph: 'Loading graph…',

    analysis: 'Analysis',
    yIntercept: 'y-intercept',
    xIntercepts: 'x-intercepts',
    localMax: 'Local maximum',
    localMin: 'Local minimum',
    inflection: 'Inflection point',
    derivative: 'Derivative f′(x)',
    incDec: 'Increasing / decreasing',
    none: 'none (no real roots)',
    increasing: 'increasing',
    decreasing: 'decreasing',

    whyChanges: 'Why it changes',
    idleHint:
      'Drag a slider to see, in plain language, how that coefficient reshapes the curve.',

    intersectionSingular: 'intersection',
    intersectionPlural: 'intersections',
    noMeet: 'The two curves do not meet in view.',

    builtWith: 'Built with React · Vite · Plotly.js · Tailwind · Framer Motion',

    degrees: {
      Cubic: 'Cubic',
      Quadratic: 'Quadratic',
      Linear: 'Linear',
      Constant: 'Constant',
    },

    // Plotly trace / marker labels.
    plot: {
      xIntercept: 'x-intercept',
      yIntercept: 'y-intercept',
      localMax: 'local max',
      localMin: 'local min',
      inflection: 'inflection',
      intersection: 'intersection',
    },

    // Static role of each coefficient.
    coeffRoles: {
      a: {
        title: 'a — overall shape & direction',
        body: 'Controls the cubic term. When a > 0 the curve falls then rises (left-down, right-up); when a < 0 it is mirrored. A larger |a| makes the curve steeper and narrower. As a → 0 the cubic flattens into a parabola.',
      },
      b: {
        title: 'b — asymmetry & inflection',
        body: 'Bends the curve and shifts its inflection point, which sits at x = −b / (3a). It tilts the balance between the local max and min, breaking left/right symmetry.',
      },
      c: {
        title: 'c — slope at the origin',
        body: 'Equals the slope of the tangent at x = 0. Increasing c lifts the middle of the curve and can merge or separate the turning points; large enough c removes the local max/min entirely.',
      },
      d: {
        title: 'd — vertical shift',
        body: 'Moves the whole curve straight up or down without changing its shape. It is exactly the y-intercept, so the graph crosses the y-axis at (0, d).',
      },
    },

    // Live "what changed" messages, keyed by coefficient and direction.
    change: {
      a: {
        up: 'a increased → the curve steepens and its right arm swings upward more sharply.',
        down: 'a decreased → the curve flattens; if it passes through 0 the shape becomes a parabola.',
      },
      b: {
        up: 'b increased → the inflection point slides left and the curve leans, deepening one bend.',
        down: 'b decreased → the inflection point slides right, shifting the asymmetry the other way.',
      },
      c: {
        up: 'c increased → the tangent at x = 0 tilts upward; turning points move closer or vanish.',
        down: 'c decreased → the slope at the origin drops, often pulling the local max and min apart.',
      },
      d: {
        up: 'd increased → the entire graph shifts straight up; the y-intercept rises to (0, d).',
        down: 'd decreased → the entire graph shifts straight down; the y-intercept drops to (0, d).',
      },
    },

    // Preset gallery, keyed by preset id.
    presets: {
      'three-roots': { name: 'Three real roots', note: 'x³ − 3x crosses the x-axis three times.' },
      'repeated-root': { name: 'Repeated root', note: 'A double root where the curve touches the axis.' },
      'one-root': { name: 'One real root', note: 'Strictly increasing — only one crossing.' },
      'steep-s': { name: 'Steep S-curve', note: 'Large |a| narrows and steepens the bends.' },
      'parabola': { name: 'Parabola (vertex)', note: 'A single minimum at the vertex.' },
      'down-parabola': { name: 'Downward parabola', note: 'b < 0 flips it to a maximum.' },
      'line': { name: 'Straight line', note: 'Constant slope, no turning points.' },
    },
  },

  sq: {
    tagline:
      'Eksploro funksionet lineare, kuadratike dhe kubike — hijëzo inekuacionet, mbivendos derivatin dhe krahaso dy kurba.',
    share: 'Ndaj',
    linkCopied: 'Lidhja u kopjua',
    toLanguage: 'English',

    functionType: 'Lloji i funksionit',
    types: { linear: 'Linear', quadratic: 'Kuadratik', cubic: 'Kubik' },
    relation: 'Relacioni (y __ f(x))',
    compare: 'Krahaso',
    addSecond: '+ Shto funksion të dytë',
    secondFnActive: '✓ Funksioni i dytë',

    functionF: 'Funksioni f(x)',
    functionG: 'Funksioni g(x)',
    random: '🎲 Rastësor',
    reset: '↺ Rivendos',

    examples: 'Shembuj',
    loadingGraph: 'Po ngarkohet grafiku…',

    analysis: 'Analiza',
    yIntercept: 'Pikëprerja me boshtin y',
    xIntercepts: 'Pikëprerjet me boshtin x',
    localMax: 'Maksimumi lokal',
    localMin: 'Minimumi lokal',
    inflection: 'Pika e infleksionit',
    derivative: 'Derivati f′(x)',
    incDec: 'Rritëse / zbritëse',
    none: 'asnjë (pa rrënjë reale)',
    increasing: 'rritëse',
    decreasing: 'zbritëse',

    whyChanges: 'Pse ndryshon',
    idleHint:
      'Tërhiq një rrëshqitës për të parë, me fjalë të thjeshta, si e riformëson kurbën ai koeficient.',

    intersectionSingular: 'prerje',
    intersectionPlural: 'prerje',
    noMeet: 'Dy kurbat nuk takohen brenda pamjes.',

    builtWith: 'Ndërtuar me React · Vite · Plotly.js · Tailwind · Framer Motion',

    degrees: {
      Cubic: 'Kubik',
      Quadratic: 'Kuadratik',
      Linear: 'Linear',
      Constant: 'Konstant',
    },

    plot: {
      xIntercept: 'pikëprerje x',
      yIntercept: 'pikëprerje y',
      localMax: 'maks lokal',
      localMin: 'min lokal',
      inflection: 'infleksion',
      intersection: 'prerje',
    },

    coeffRoles: {
      a: {
        title: 'a — forma dhe drejtimi i përgjithshëm',
        body: 'Kontrollon termin kubik. Kur a > 0 kurba fillimisht zbret e pastaj ngjitet (majtas-poshtë, djathtas-lart); kur a < 0 ajo pasqyrohet. Sa më i madh |a|, aq më e pjerrët dhe e ngushtë bëhet kurba. Kur a → 0, kubiku rrafshohet në një parabolë.',
      },
      b: {
        title: 'b — asimetria dhe infleksioni',
        body: 'E përkul kurbën dhe e zhvendos pikën e infleksionit, e cila ndodhet në x = −b / (3a). Ndryshon ekuilibrin mes maksimumit dhe minimumit lokal, duke prishur simetrinë majtas/djathtas.',
      },
      c: {
        title: 'c — pjerrësia në origjinë',
        body: 'Është e barabartë me pjerrësinë e tangjentes në x = 0. Rritja e c e ngre pjesën e mesme të kurbës dhe mund t’i bashkojë ose ndajë pikat e kthesës; një c mjaft i madh i heq krejtësisht maksimumin/minimumin lokal.',
      },
      d: {
        title: 'd — zhvendosja vertikale',
        body: 'E lëviz tërë kurbën lart ose poshtë pa ndryshuar formën e saj. Është pikërisht pikëprerja me boshtin y, pra grafiku e pret boshtin y në (0, d).',
      },
    },

    change: {
      a: {
        up: 'a u rrit → kurba bëhet më e pjerrët dhe krahu i saj i djathtë ngjitet më ashpër.',
        down: 'a u zvogëlua → kurba rrafshohet; nëse kalon nga 0, forma bëhet parabolë.',
      },
      b: {
        up: 'b u rrit → pika e infleksionit rrëshqet majtas dhe kurba anohet, duke thelluar njërën kthesë.',
        down: 'b u zvogëlua → pika e infleksionit rrëshqet djathtas, duke e zhvendosur asimetrinë në anën tjetër.',
      },
      c: {
        up: 'c u rrit → tangjentja në x = 0 anohet lart; pikat e kthesës afrohen ose zhduken.',
        down: 'c u zvogëlua → pjerrësia në origjinë bie, shpesh duke i larguar maksimumin dhe minimumin lokal.',
      },
      d: {
        up: 'd u rrit → tërë grafiku zhvendoset drejt lart; pikëprerja me y ngjitet në (0, d).',
        down: 'd u zvogëlua → tërë grafiku zhvendoset drejt poshtë; pikëprerja me y zbret në (0, d).',
      },
    },

    presets: {
      'three-roots': { name: 'Tri rrënjë reale', note: 'x³ − 3x e pret boshtin x tri herë.' },
      'repeated-root': { name: 'Rrënjë e përsëritur', note: 'Një rrënjë e dyfishtë ku kurba prek boshtin.' },
      'one-root': { name: 'Një rrënjë reale', note: 'Rreptësisht rritëse — vetëm një prerje.' },
      'steep-s': { name: 'Kurbë-S e pjerrët', note: '|a| i madh i ngushton dhe i pjerrëson kthesat.' },
      'parabola': { name: 'Parabolë (kulmi)', note: 'Një minimum i vetëm në kulm.' },
      'down-parabola': { name: 'Parabolë teposhtë', note: 'b < 0 e kthen në maksimum.' },
      'line': { name: 'Vijë e drejtë', note: 'Pjerrësi konstante, pa pika kthese.' },
    },
  },
}
