# Metric Modulator

Enter a tempo, pick an old and a new rhythm, and see the tempo at which the new rhythm's notes go by at the same speed as the old one's.

Rhythms: quarter notes, eighth notes, triplets and sixteenth notes.

The formula, with the beat always a quarter note:

    new BPM = old BPM × old notes per beat ÷ new notes per beat

For example, 16th notes (4 per beat) at 180 BPM match triplets (3 per beat) at 180 × 4 ÷ 3 = 240 BPM.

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
