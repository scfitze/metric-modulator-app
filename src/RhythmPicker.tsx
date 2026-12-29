import { RhythmNotes } from './RhythmNotes'
import type { Rhythm } from './tempo'

const RHYTHM_LABELS: Record<Rhythm, string> = {
  quarter: 'Quarter',
  eighth: 'Eighths',
  triplet: 'Triplets',
  sixteenth: 'Sixteenths',
}

type RhythmPickerProps = {
  label: string
  value: Rhythm
  onChange: (rhythm: Rhythm) => void
}

// Four buttons, one for each rhythm. They are radio buttons, so only one can be on at a time.
export function RhythmPicker({ label, value, onChange }: RhythmPickerProps) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="rhythms">
        {Object.entries(RHYTHM_LABELS).map(([key, name]) => {
          const rhythm = key as Rhythm
          return (
            <label key={rhythm}>
              <input
                type="radio"
                name={label}
                checked={value === rhythm}
                onChange={() => onChange(rhythm)}
              />
              <RhythmNotes rhythm={rhythm} />
              {name}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
