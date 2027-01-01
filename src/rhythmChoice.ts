// What is picked on one side of the page, and what it means as a rhythm.
import type { Rhythm, RhythmRatio } from './tempo'

export type NoteValue = 'half' | 'quarter' | 'eighth' | 'sixteenth'

// How long each note value lasts, in quarter-note beats.
export const NOTE_BEATS: Record<NoteValue, number> = {
  half: 2,
  quarter: 1,
  eighth: 0.5,
  sixteenth: 0.25,
}

// `notes` notes in the space of `space` note values. The numbers are kept as text so
// their boxes can be empty while typing, and are remembered while another button is picked.
export type RhythmChoice = {
  picked: Rhythm | 'custom'
  notes: string
  space: string
  noteValue: NoteValue
}

export const MAX_COUNT = 99

function isCount(text: string) {
  const count = Number(text)
  return Number.isInteger(count) && count >= 1 && count <= MAX_COUNT
}

// Returns null while a custom rhythm isn't filled in properly.
export function toRhythm(choice: RhythmChoice): Rhythm | RhythmRatio | null {
  if (choice.picked !== 'custom') return choice.picked
  if (!isCount(choice.notes) || !isCount(choice.space)) return null
  return {
    notes: Number(choice.notes),
    beats: Number(choice.space) * NOTE_BEATS[choice.noteValue],
  }
}

// Examples: "sixteenths", "dotted quarters", "5 over 3 eighths".
export function describeChoice({ picked, notes, space, noteValue }: RhythmChoice): string {
  if (picked !== 'custom') return `${picked}s`
  const spaceNote = noteValue === 'half' ? 'half note' : noteValue
  return `${Number(notes)} over ${Number(space)} ${spaceNote}${Number(space) === 1 ? '' : 's'}`
}
