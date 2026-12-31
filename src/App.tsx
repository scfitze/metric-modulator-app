import { useState } from 'react'
import { RhythmNotes } from './RhythmNotes'
import { RhythmPicker } from './RhythmPicker'
import { describeChoice, MAX_COUNT, toRhythm, type RhythmChoice } from './rhythmChoice'
import { convertTempo } from './tempo'

// What the Custom sentence says when it is first opened: dotted eighths.
const CUSTOM_START = { notes: '1', space: '3', noteValue: 'sixteenth' } as const

function App() {
  // Kept as text so the box can be empty while typing.
  const [bpm, setBpm] = useState('180')
  const [oldRhythm, setOldRhythm] = useState<RhythmChoice>({ picked: 'sixteenth', ...CUSTOM_START })
  const [newRhythm, setNewRhythm] = useState<RhythmChoice>({ picked: 'triplet', ...CUSTOM_START })

  const from = toRhythm(oldRhythm)
  const to = toRhythm(newRhythm)

  let hint = ''
  if (!(Number(bpm) > 0)) hint = 'Enter a tempo above 0'
  else if (!from) hint = `Old rhythm: use whole numbers from 1 to ${MAX_COUNT}`
  else if (!to) hint = `New rhythm: use whole numbers from 1 to ${MAX_COUNT}`

  const newTempo = from && to ? convertTempo(Number(bpm), from, to) : 0
  // One decimal place at most: 133.3, but 240 rather than 240.0.
  const displayTempo = Number(newTempo.toFixed(1))

  return (
    <main>
      <h1>Metric Modulator</h1>

      <section>
        <h2>Old</h2>
        <p className="tempo-mark">
          <RhythmNotes rhythm="quarter" /> ={' '}
          <input
            type="number"
            min="1"
            aria-label="Old tempo in quarter notes per minute"
            value={bpm}
            onChange={(event) => setBpm(event.target.value)}
          />
        </p>
        <RhythmPicker label="Old rhythm" value={oldRhythm} onChange={setOldRhythm} />
      </section>

      <div className="arrow" aria-hidden="true">
        →
      </div>

      <section>
        <h2>New</h2>
        {hint ? (
          <p className="tempo-hint">{hint}</p>
        ) : (
          <p className="tempo-mark">
            <RhythmNotes rhythm="quarter" /> = {displayTempo}
          </p>
        )}
        <RhythmPicker label="New rhythm" value={newRhythm} onChange={setNewRhythm} />
      </section>

      <p className="summary">
        {!hint && (
          <>
            {describeChoice(oldRhythm)} at <RhythmNotes rhythm="quarter" /> = {Number(bpm)} match{' '}
            {describeChoice(newRhythm)} at <RhythmNotes rhythm="quarter" /> = {displayTempo}
          </>
        )}
      </p>
    </main>
  )
}

export default App
