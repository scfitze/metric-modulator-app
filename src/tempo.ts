// The tempo math. Plain TypeScript with no React, so it can be tested by itself.

export type Rhythm = 'quarter' | 'eighth' | 'triplet' | 'sixteenth'

// `notes` notes played in the space of `beats` beats.
type RhythmRatio = { notes: number; beats: number }

const RHYTHMS: Record<Rhythm, RhythmRatio> = {
  quarter: { notes: 1, beats: 1 },
  eighth: { notes: 2, beats: 1 },
  triplet: { notes: 3, beats: 1 },
  sixteenth: { notes: 4, beats: 1 },
}

// Example: convertTempo(180, 'sixteenth', 'triplet') returns 240.
export function convertTempo(bpm: number, from: Rhythm, to: Rhythm): number {
  const a = RHYTHMS[from]
  const b = RHYTHMS[to]
  // Multiply first and divide once, so ratios like 4/3 don't pick up rounding error.
  return (bpm * a.notes * b.beats) / (a.beats * b.notes)
}
