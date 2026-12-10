# Pipkin Patch

A cozy offline sort puzzle for a phone browser. Stack colorful fruit and treats into cartoon flowerpots. Every pot in a level holds the same number of pieces, shown as dots on the pot. A pot blooms when it holds every piece of one color.

There are three gardens: Easy (400), Hard (320), and Impossible (280). Easy is the place to start. Earn 30 stars to unlock Hard (Easy pot 10 still opens it on older saves). Finish Hard level 10 to unlock Impossible. Today's bloom is one short puzzle for everyone, dated in America/Chicago. Every listed move count was checked by a solver before it shipped.

Some pots move one piece at a time, only move one way, accept a single color, keep a rooted piece, seal after a few moves, or stay latched until other pots bloom or a few moves have passed. Color marks sit on each piece unless you turn them off in Settings.

Petals are earned by clearing pots. Spend them on characters, board themes, and garden decorations. Nothing costs real money.

Progress stays on the device. There are no ads, accounts, or tracking. See [privacy.html](privacy.html).

## Play

Open [index.html?v=38](./index.html?v=38) after a build, or:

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
- `credits.html`
- `manifest.json`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `apple-touch-icon.png`
