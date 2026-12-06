# Color Bloom

A cozy sort puzzle for a phone browser. Stack colorful seeds into little pots. A pot blooms when it is full of one color, and the garden is done when every color has bloomed.

There are three gardens of 100 levels: Easy, Hard, and Impossible. Easy is the place to start. Hard opens after Easy pot 10 (a save that already has Hard progress stays open). Impossible opens after Hard pot 10. Every level was checked by a solver before it shipped.

Today's bloom is one puzzle for everyone, dated in America/Chicago. Finishing it keeps a streak on this phone. Hint shows one good pour and caps that try at 2 stars. Each color is a little character with its own shape: a rosebud, an apricot, a lemon, a lime, a raindrop, a plum, a raspberry, and a caramel. Raspberry joins at Easy 70 and caramel at Easy 85. Both show up through Hard and Impossible, and in the daily rotation. Color marks add an extra badge unless you turn them off in Settings.

Progress stays on the device. There are no ads and no tracking. See [privacy.html](privacy.html).

## Play

```bash
npm install
npm run dev
```

The game runs at <http://127.0.0.1:43117>. Open that address on a phone that shares the computer's Wi-Fi. Use the computer's address, not `localhost`.

## Check the puzzles

```bash
npm run verify
```

That replays every solution and checks that the listed move count is the shortest one.

## Site files

A static copy for GitHub Pages lives as a single `index.html` plus these neighbors:

- `privacy.html`
- `manifest.json`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `apple-touch-icon.png`

Put them in the repository root. The service worker caches them so a later visit can play offline.
