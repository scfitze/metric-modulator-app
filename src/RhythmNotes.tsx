import type { Rhythm } from './tempo'

// How to draw each rhythm. `spacing` is the distance between notes. A `bracket` goes
// around the number when there is no beam to group the notes.
type Drawing = {
  notes: number
  beams: number
  spacing: number
  number?: string
  bracket?: boolean
  flag?: boolean
  dot?: boolean
}

const DRAWINGS: Record<Rhythm, Drawing> = {
  quarter: { notes: 1, beams: 0, spacing: 0 },
  eighth: { notes: 2, beams: 1, spacing: 30 },
  triplet: { notes: 3, beams: 1, spacing: 24, number: '3' },
  sixteenth: { notes: 4, beams: 2, spacing: 20 },
  'quarter triplet': { notes: 3, beams: 0, spacing: 30, number: '3', bracket: true },
  'dotted quarter': { notes: 1, beams: 0, spacing: 0, dot: true },
  'dotted eighth': { notes: 1, beams: 0, spacing: 0, flag: true, dot: true },
}

const STEM_WIDTH = 1.8

// Drawn as a picture because note characters look different in every font.
// Hidden from screen readers, so always put a text label next to it.
export function RhythmNotes({ rhythm }: { rhythm: Rhythm }) {
  const { notes, beams, spacing, number, bracket, flag, dot } = DRAWINGS[rhythm]
  const beamWidth = (notes - 1) * spacing + STEM_WIDTH
  const noteStarts = Array.from({ length: notes }, (_, i) => i * spacing)
  const numberX = 17 + beamWidth / 2
  // The flag and the dot stick out to the right of the last stem.
  const width = beamWidth + (flag || dot ? 33 : 20)
  const beamTops = Array.from({ length: beams }, (_, i) => 16 + i * 10)

  return (
    <svg className="notes" viewBox={`0 -3 ${width} 77`} aria-hidden="true">
      {noteStarts.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <ellipse cx="10" cy="65" rx="9.5" ry="6.5" transform="rotate(-24 10 65)" />
          <rect x="17" y="16" width={STEM_WIDTH} height="47" />
        </g>
      ))}
      {beamTops.map((y) => (
        <rect key={y} x="17" y={y} width={beamWidth} height="6" />
      ))}
      {flag && <path d="M17 16h1.8c1 11 15 17 11.5 34c0-10-6-16-13.3-18z" />}
      {dot && <circle cx="27" cy="62" r="3.2" />}
      {bracket && (
        <path
          className="bracket"
          d={`M3 12V6H${numberX - 9}M${numberX + 9} 6H${16 + beamWidth}V12`}
        />
      )}
      {number && (
        <text x={numberX} y="11" textAnchor="middle">
          {number}
        </text>
      )}
    </svg>
  )
}
