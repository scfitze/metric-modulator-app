// The tempo math. Plain TypeScript with no React, so it can be tested by itself.

export type Rhythm =
  | 'quarter'
  | 'eighth'
  | 'triplet'
  | 'sixteenth'
  | 'quarter triplet'
  | 'dotted quarter'
  | 'dotted eighth'

// `notes` notes played in the space of `beats` beats.
export type RhythmRatio = { notes: number; beats: number }

const RHYTHMS: Record<Rhythm, RhythmRatio> = {
  quarter: { notes: 1, beats: 1 },
  eighth: { notes: 2, beats: 1 },
  triplet: { notes: 3, beats: 1 },
  sixteenth: { notes: 4, beats: 1 },
  'quarter triplet': { notes: 3, beats: 2 },
  'dotted quarter': { notes: 1, beats: 1.5 },
  'dotted eighth': { notes: 1, beats: 0.75 },
}

// Takes a named rhythm, or a ratio for anything else: 5 notes in the space of
// 3 eighths is { notes: 5, beats: 1.5 }.
// Example: convertTempo(180, 'sixteenth', 'triplet') returns 240.
export function convertTempo(
  bpm: number,
  from: Rhythm | RhythmRatio,
  to: Rhythm | RhythmRatio,
): number {
  const a = typeof from === 'string' ? RHYTHMS[from] : from
  const b = typeof to === 'string' ? RHYTHMS[to] : to
  // Multiply first and divide once, so ratios like 4/3 don't pick up rounding error.
  return (bpm * a.notes * b.beats) / (a.beats * b.notes)
}
