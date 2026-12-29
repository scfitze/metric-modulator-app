import { describe, expect, test } from 'vitest'
import { convertTempo } from './tempo'

describe('convertTempo', () => {
  test('eighths at 120 match quarters at 240', () => {
    expect(convertTempo(120, 'eighth', 'quarter')).toBe(240)
  })

  test('sixteenths at 180 match triplets at 240', () => {
    expect(convertTempo(180, 'sixteenth', 'triplet')).toBe(240)
  })

  test('triplets at 240 match sixteenths at 180', () => {
    expect(convertTempo(240, 'triplet', 'sixteenth')).toBe(180)
  })

  test('the tempo stays the same when the rhythm does', () => {
    expect(convertTempo(120, 'eighth', 'eighth')).toBe(120)
  })

  test('handles answers that are not whole numbers', () => {
    expect(convertTempo(100, 'sixteenth', 'triplet')).toBeCloseTo(133.33, 2)
  })
})
