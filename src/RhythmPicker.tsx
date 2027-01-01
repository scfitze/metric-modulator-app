import { CustomRhythm } from './CustomRhythm'
import { RhythmNotes } from './RhythmNotes'
import type { RhythmChoice } from './rhythmChoice'
import type { Rhythm } from './tempo'

const RHYTHM_LABELS: Record<Rhythm, string> = {
  quarter: 'Quarter',
  eighth: 'Eighths',
  triplet: 'Triplets',
  sixteenth: 'Sixteenths',
  'quarter triplet': 'Quarter triplets',
  'dotted quarter': 'Dotted quarter',
  'dotted eighth': 'Dotted eighth',
}

type RhythmPickerProps = {
  label: string
  value: RhythmChoice
  onChange: (choice: RhythmChoice) => void
}

// One button for each rhythm, and Custom for any other. They are radio buttons, so only
// one can be on at a time.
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
                checked={value.picked === rhythm}
                onChange={() => onChange({ ...value, picked: rhythm })}
              />
              <RhythmNotes rhythm={rhythm} />
              {name}
            </label>
          )
        })}
        <label className="custom-button">
          <input
            type="radio"
            name={label}
            checked={value.picked === 'custom'}
            onChange={() => onChange({ ...value, picked: 'custom' })}
          />
          Custom
        </label>
      </div>
      {value.picked === 'custom' && <CustomRhythm value={value} onChange={onChange} />}
    </fieldset>
  )
}
