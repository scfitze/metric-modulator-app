import { MAX_COUNT, NOTE_BEATS, type NoteValue, type RhythmChoice } from './rhythmChoice'

type CustomRhythmProps = {
  value: RhythmChoice
  onChange: (choice: RhythmChoice) => void
}

// A sentence to fill in: "5 notes in the space of 3 eighth notes".
export function CustomRhythm({ value, onChange }: CustomRhythmProps) {
  return (
    <p className="custom-rhythm">
      <input
        type="number"
        min="1"
        max={MAX_COUNT}
        aria-label="Number of notes"
        value={value.notes}
        onChange={(event) => onChange({ ...value, notes: event.target.value })}
      />{' '}
      {Number(value.notes) === 1 ? 'note' : 'notes'} in the space of{' '}
      <input
        type="number"
        min="1"
        max={MAX_COUNT}
        aria-label="Length of the space"
        value={value.space}
        onChange={(event) => onChange({ ...value, space: event.target.value })}
      />{' '}
      <select
        aria-label="Note value"
        value={value.noteValue}
        onChange={(event) => onChange({ ...value, noteValue: event.target.value as NoteValue })}
      >
        {Object.keys(NOTE_BEATS).map((name) => (
          <option key={name} value={name}>
            {name} {Number(value.space) === 1 ? 'note' : 'notes'}
          </option>
        ))}
      </select>
    </p>
  )
}
