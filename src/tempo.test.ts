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

  test('sixteenths at 180 match 5 in the space of 3 eighths at 216', () => {
    expect(convertTempo(180, 'sixteenth', { notes: 5, beats: 1.5 })).toBe(216)
  })

  test('9 in the space of 2 quarters at 120 match triplets at 180', () => {
    expect(convertTempo(120, { notes: 9, beats: 2 }, 'triplet')).toBe(180)
  })

  test('dotted eighths at 120 match quarters at 160', () => {
    expect(convertTempo(120, 'dotted eighth', 'quarter')).toBe(160)
  })

  test('dotted quarters at 120 match quarters at 80', () => {
    expect(convertTempo(120, 'dotted quarter', 'quarter')).toBe(80)
  })

  test('quarter triplets at 120 match quarters at 180', () => {
    expect(convertTempo(120, 'quarter triplet', 'quarter')).toBe(180)
  })
})
