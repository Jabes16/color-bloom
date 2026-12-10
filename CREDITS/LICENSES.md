# Credits

## Type

Fredoka, a rounded sans by the Fredoka Project. The file is `public/fonts/fredoka.woff2`. The SIL Open Font License is in `public/fonts/OFL.txt`. The game loads the font from this copy. It does not fetch a font from the network.

# Audio credits

Pipkin Patch bundles these files locally. Nothing is loaded from the network at runtime.

## Music

Chapter loops, the menu, birds, and the win sting. Each page below lists CC0. The files were re-encoded to mono Vorbis, loudness-matched near −18 LUFS, and each music loop was recut with a 350ms crossfade so the seam does not click. The same recordings are also stored as AAC `.m4a` files next to the `.ogg` files. Peaks stay under 0 dB. The older ukulele, guitar, piano, and marimba loops are not in this build.

- `public/audio/menu.ogg` — menu and level select
- Title: Cozy Puzzle Title
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-title
- License: CC0. Confirmed on that page.

- `public/audio/meadow.ogg` — meadow chapters
- Title: Cozy Puzzle In-Game 1
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-in-game-1
- License: CC0. Confirmed on that page.

- `public/audio/greenhouse.ogg` — greenhouse chapters
- Title: Cozy Puzzle In-Game 3
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-in-game-3
- License: CC0. Confirmed on that page.

- `public/audio/orchard.ogg` — orchard chapters
- Title: Music Box Cute Tune
- Author: Aureolus_Omicron
- Source: https://opengameart.org/content/4-music-box-tracks
- License: CC0. Confirmed on that page.

- `public/audio/moon.ogg` — moon chapters
- Title: Magic Puzzle In-Game 1
- Author: MintoDog
- Source: https://opengameart.org/content/magic-puzzle-in-game-1
- License: CC0. Confirmed on that page.

- `public/audio/birds.ogg` — birdsong under the music
- Title: Ambient Bird Sounds
- Author: isaiah658
- Source: https://opengameart.org/content/ambient-bird-sounds
- License: CC0. Confirmed on that page.

- `public/audio/sting.ogg` — level clear
- Title: Cozy Puzzle Clear (Jingle)
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-jingle-result
- License: CC0. Confirmed on that page.

## Sound effects

From Kenney's Interface Sounds 1.0.

- Source page: https://kenney.nl/assets/interface-sounds
- Mirror used for the zip: https://opengameart.org/content/interface-sounds
- License file in the pack: Creative Commons Zero (CC0). https://creativecommons.org/publicdomain/zero/1.0/
- Credit to Kenney (www.kenney.nl) is appreciated and not required.

| Game file | Original file | Used for |
| --- | --- | --- |
| `public/audio/pick.ogg` | `Audio/pluck_001.ogg` | Lifting fruit |
| `public/audio/drop.ogg` | `Audio/drop_002.ogg` | Setting fruit down |
| `public/audio/bloom.ogg` | `Audio/glass_001.ogg` | A pot blooming |
| `public/audio/win.ogg` | `Audio/confirmation_004.ogg` | Clearing a level |
| `public/audio/cheer.ogg` | `Audio/confirmation_001.ogg` | A bigger celebration |
| `public/audio/tap.ogg` | `Audio/click_001.ogg` | Buttons |

A short tone is still synthesized in the browser only if one of these files fails to decode, and for the "that move does not fit" buzz. That tone is original to this project.
