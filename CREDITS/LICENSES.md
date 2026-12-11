# Credits

## Type

Fredoka, a rounded sans by the Fredoka Project. The file is `fonts/fredoka.woff2`. The SIL Open Font License is in `fonts/OFL.txt`. The game loads the font from this copy. It does not fetch a font from the network.

# Audio credits

Pipkin Patch bundles these files locally. Nothing is loaded from the network at runtime.

## Music

Chapter loops, the menu, birds, and the win sting. Each page below lists CC0. The files were re-encoded to mono Vorbis, loudness-matched near −18 LUFS, and each music loop was pre-cut with a short equal-power crossfade at the loop boundary so playback does not trim the file on the main thread. The AAC `.m4a` copies use the same cut. The same recordings are also stored as AAC `.m4a` files next to the `.ogg` files. Peaks stay under 0 dB. Nine older loops remain in `audio/` and are not played: `uke.ogg`, `guitar.ogg`, `piano.ogg`, `marimba.ogg`, `kalimba.ogg`, `amber.ogg`, `glass.ogg`, `music.ogg`, and `night.ogg`. They stay in the repo for now.

- `audio/menu.ogg` — menu and level select
- Title: Cozy Puzzle Title
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-title
- License: CC0. Confirmed on that page.

- `audio/meadow.ogg` — meadow chapters
- Title: Cozy Puzzle In-Game 1
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-in-game-1
- License: CC0. Confirmed on that page.

- `audio/greenhouse.ogg` — greenhouse chapters
- Title: Cozy Puzzle In-Game 3
- Author: MintoDog
- Source: https://opengameart.org/content/cozy-puzzle-in-game-3
- License: CC0. Confirmed on that page.

- `audio/orchard.ogg` — orchard chapters
- Title: Music Box Cute Tune
- Author: Aureolus_Omicron
- Source: https://opengameart.org/content/4-music-box-tracks
- License: CC0. Confirmed on that page.

- `audio/moon.ogg` — moon chapters
- Title: Magic Puzzle In-Game 1
- Author: MintoDog
- Source: https://opengameart.org/content/magic-puzzle-in-game-1
- License: CC0. Confirmed on that page.

- `audio/birds.ogg` — birdsong under the music
- Title: Ambient Bird Sounds
- Author: isaiah658
- Source: https://opengameart.org/content/ambient-bird-sounds
- License: CC0. Confirmed on that page.

- `audio/sting.ogg` — level clear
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
| `audio/pick.ogg` | `Audio/pluck_001.ogg` | Lifting fruit |
| `audio/drop.ogg` | `Audio/drop_002.ogg` | Setting fruit down |
| `audio/bloom.ogg` | `Audio/glass_001.ogg` | A pot blooming |
| `audio/win.ogg` | `Audio/confirmation_004.ogg` | Clearing a level |
| `audio/cheer.ogg` | `Audio/confirmation_001.ogg` | A bigger celebration |
| `audio/tap.ogg` | `Audio/click_001.ogg` | Buttons |

A short tone is still synthesized in the browser only if one of these files fails to decode, and for the "that move does not fit" buzz. That tone is original to this project.
