import { useState } from 'react'
import { RhythmNotes } from './RhythmNotes'
import { RhythmPicker } from './RhythmPicker'
import { convertTempo, type Rhythm } from './tempo'

function App() {
  // Kept as text so the box can be empty while typing.
  const [bpm, setBpm] = useState('180')
  const [oldRhythm, setOldRhythm] = useState<Rhythm>('sixteenth')
  const [newRhythm, setNewRhythm] = useState<Rhythm>('triplet')

  const newTempo = convertTempo(Number(bpm), oldRhythm, newRhythm)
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
        {Number(bpm) > 0 ? (
          <p className="tempo-mark">
            <RhythmNotes rhythm="quarter" /> = {displayTempo}
          </p>
        ) : (
          <p className="tempo-hint">Enter a tempo above 0</p>
        )}
        <RhythmPicker label="New rhythm" value={newRhythm} onChange={setNewRhythm} />
      </section>
    </main>
  )
}

export default App
