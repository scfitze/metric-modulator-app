# Metric Modulator

Enter a tempo, pick an old and a new rhythm, and see the tempo at which the new rhythm's notes go by at the same speed as the old one's.

Rhythms: quarter notes, eighth notes, triplets, sixteenth notes, quarter note triplets, dotted quarters and dotted eighths, or **Custom** for anything else. Custom is a sentence to fill in, "5 notes in the space of 3 eighth notes":

| Rhythm | Notes | In the space of |
| --- | --- | --- |
| 5 against 3 eighths | 5 | 3 eighth notes |
| 9 over 2 beats | 9 | 2 quarter notes |
| Dotted halves | 1 | 3 quarter notes |

The formula, with the beat always a quarter note:

    new BPM = old BPM × old notes per beat ÷ new notes per beat

For example, 16th notes (4 per beat) at 180 BPM match triplets (3 per beat) at 180 × 4 ÷ 3 = 240 BPM. 5 notes in the space of 3 eighths is 5 notes in 1.5 beats, so 3⅓ per beat, and matches those 16th notes at 216 BPM.

## Run it

Requires [Node.js](https://nodejs.org) 24, or 26 or newer.

```sh
git clone https://github.com/scfitze/metric-modulator-app.git
cd metric-modulator-app
npm install
npm run dev
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests in watch mode |
| `npm run lint` | Lints the code |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site |
