import { describe, it, expect } from 'vitest'
import {
  evaluate,
  quadraticRoots,
  cubicRoots,
  criticalPoints,
  inflectionPoint,
  monotonicity,
  intersections,
} from './cubic.js'

// Compare two sorted numeric arrays within a tolerance.
const closeArr = (got, want, tol = 1e-4) => {
  expect(got).toHaveLength(want.length)
  got.forEach((g, i) => expect(g).toBeCloseTo(want[i], 4))
}

describe('quadraticRoots', () => {
  it('two real roots', () => closeArr(quadraticRoots(1, -3, 2), [1, 2]))
  it('double root', () => closeArr(quadraticRoots(1, -2, 1), [1]))
  it('no real roots', () => expect(quadraticRoots(1, 0, 1)).toEqual([]))
  it('degenerates to linear when A=0', () =>
    closeArr(quadraticRoots(0, 2, -4), [2]))
})

describe('cubicRoots', () => {
  it('three distinct real roots: (x+1)(x)(x-1) = x³ - x', () =>
    closeArr(cubicRoots({ a: 1, b: 0, c: -1, d: 0 }), [-1, 0, 1]))

  it('one real root: x³ + x + 1', () => {
    const r = cubicRoots({ a: 1, b: 0, c: 1, d: 1 })
    expect(r).toHaveLength(1)
    expect(evaluate({ a: 1, b: 0, c: 1, d: 1 }, r[0])).toBeCloseTo(0, 6)
  })

  it('repeated root: (x-2)²(x+1) = x³ - 3x² + 4', () =>
    closeArr(cubicRoots({ a: 1, b: -3, c: 0, d: 4 }), [-1, 2]))

  it('falls back to quadratic when a=0', () =>
    closeArr(cubicRoots({ a: 0, b: 1, c: -3, d: 2 }), [1, 2]))

  it('every returned root actually evaluates to ~0', () => {
    const c = { a: 2, b: -4, c: -3, d: 5 }
    for (const x of cubicRoots(c)) expect(evaluate(c, x)).toBeCloseTo(0, 5)
  })
})

describe('criticalPoints', () => {
  it('x³ - 3x has a max at -1 and min at +1', () => {
    const pts = criticalPoints({ a: 1, b: 0, c: -3, d: 0 })
    const max = pts.find((p) => p.kind === 'max')
    const min = pts.find((p) => p.kind === 'min')
    expect(max.x).toBeCloseTo(-1, 4)
    expect(min.x).toBeCloseTo(1, 4)
  })

  it('a monotonic cubic x³ has no turning points', () =>
    expect(criticalPoints({ a: 1, b: 0, c: 0, d: 0 })).toHaveLength(1)) // saddle, not max/min

  it('parabola x² has a single minimum at 0', () => {
    const pts = criticalPoints({ a: 0, b: 1, c: 0, d: 0 })
    expect(pts).toHaveLength(1)
    expect(pts[0].kind).toBe('min')
    expect(pts[0].x).toBeCloseTo(0, 6)
  })
})

describe('inflectionPoint', () => {
  it('x³ inflects at the origin', () => {
    const p = inflectionPoint({ a: 1, b: 0, c: 0, d: 0 })
    expect(p.x).toBeCloseTo(0, 6)
    expect(p.y).toBeCloseTo(0, 6)
  })
  it('not defined for a quadratic', () =>
    expect(inflectionPoint({ a: 0, b: 1, c: 0, d: 0 })).toBeNull())
})

describe('monotonicity', () => {
  it('x³ - 3x is up, down, up', () => {
    const segs = monotonicity({ a: 1, b: 0, c: -3, d: 0 })
    expect(segs.map((s) => s.trend)).toEqual([
      'increasing',
      'decreasing',
      'increasing',
    ])
  })
})

describe('intersections', () => {
  it('line y=x meets parabola y=x² at 0 and 1', () => {
    const pts = intersections(
      { a: 0, b: 0, c: 1, d: 0 },
      { a: 0, b: 1, c: 0, d: 0 }
    )
    closeArr(pts.map((p) => p.x).sort((a, b) => a - b), [0, 1])
  })
  it('identical curves report no isolated intersections', () =>
    expect(
      intersections({ a: 1, b: 0, c: -1, d: 0 }, { a: 1, b: 0, c: -1, d: 0 })
    ).toEqual([]))
})
