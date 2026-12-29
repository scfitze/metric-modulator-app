import type { Rhythm } from './tempo'

// How to draw one beat of each rhythm. `spacing` is the distance between notes.
type Drawing = { notes: number; beams: number; spacing: number; number?: string }

const DRAWINGS: Record<Rhythm, Drawing> = {
  quarter: { notes: 1, beams: 0, spacing: 0 },
  eighth: { notes: 2, beams: 1, spacing: 30 },
  triplet: { notes: 3, beams: 1, spacing: 24, number: '3' },
  sixteenth: { notes: 4, beams: 2, spacing: 20 },
}

const STEM_WIDTH = 1.8

// Drawn as a picture because note characters look different in every font.
// Hidden from screen readers, so always put a text label next to it.
export function RhythmNotes({ rhythm }: { rhythm: Rhythm }) {
  const { notes, beams, spacing, number } = DRAWINGS[rhythm]
  const beamWidth = (notes - 1) * spacing + STEM_WIDTH
  const noteStarts = Array.from({ length: notes }, (_, i) => i * spacing)
  const beamTops = Array.from({ length: beams }, (_, i) => 16 + i * 10)

  return (
    <svg className="notes" viewBox={`0 -3 ${beamWidth + 20} 77`} aria-hidden="true">
      {noteStarts.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <ellipse cx="10" cy="65" rx="9.5" ry="6.5" transform="rotate(-24 10 65)" />
          <rect x="17" y="16" width={STEM_WIDTH} height="47" />
        </g>
      ))}
      {beamTops.map((y) => (
        <rect key={y} x="17" y={y} width={beamWidth} height="6" />
      ))}
      {number && (
        <text x={17 + beamWidth / 2} y="11" textAnchor="middle">
          {number}
        </text>
      )}
    </svg>
  )
}
