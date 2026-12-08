# Color Bloom

A cozy offline sort puzzle for a phone browser. Stack colorful seeds into cartoon flowerpots. Every pot in a level holds the same number of seeds, shown as numbered dots on the pot. A pot blooms when it holds every seed of one color.

There are three gardens: Easy (400), Hard (320), and Impossible (280). Easy is the place to start. Hard opens after Easy pot 10. Impossible opens after Hard pot 10. Today's bloom is one short puzzle for everyone, dated in America/Chicago, and it stays locked until Easy pot 10 is cleared. Every listed move count was checked by a solver before it shipped.

Some pots drip one seed, only pour one way, accept a single color, keep a rooted seed, seal after a few pours, or stay latched until other pots bloom or a few pours have passed. Color marks sit on each seed unless you turn them off in Settings.

Wonder Seeds are earned by clearing pots. Spend them on characters, board themes, and garden decorations. Nothing costs real money.

Progress stays on the device. There are no ads, accounts, or tracking. See [privacy.html](privacy.html).

## Play

Open [index.html?v=28](./index.html?v=28) after a build, or:

```bash
npm install
npm run dev
```

## Check the puzzles

```bash
npm run verify
```

That replays every solution, checks that the listed move count is the shortest one, and walks each optimal path to be sure a solvable board is never called stuck.

## Site files

A static copy for GitHub Pages is one `index.html` plus:

- `privacy.html`
- `manifest.json`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `apple-touch-icon.png`
