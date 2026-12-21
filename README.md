# Lantern Vale

[Play Lantern Vale](https://bell-kevin.github.io/lantern-vale/) · [Report a bug](https://github.com/bell-kevin/lantern-vale/issues)

Three lanterns. One flight home. Guide a bird through three arches, solve six
puzzle chambers, and defeat their guardians. Then return to the golden lantern
south of the valley to light the way home.

Lantern Vale draws a 3D scene onto a 2D canvas. It does not need WebGL, accounts,
third-party assets, or external services. It plays on phones, tablets and computers.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | WASD or arrow keys | Drag the thumbstick |
| Strike | Hold Space | Hold Strike |
| Dash | Shift | Dash |
| Toggle guardian targeting | Z (or Q) | Lock on |
| Pause or resume | Esc | Pause or Resume |

Follow the glowing trails from the valley crossing to each sanctum. The three
optional signal perches light up as you visit them and offer a hint for a nearby
sanctum. Step on a puzzle stone to activate it, then step off before trying it again.

Lock on during a guardian fight to keep facing the target while moving sideways.
Dash in the direction you are moving; with lock-on and no movement it steps you
back instead. Dash just as the warning ring fills. Face the guardian and strike
within reach. When it glows gold after its attack, a counter deals extra damage.

| Sanctum | Trial | Guardian |
| --- | --- | --- |
| Whisper Grove, west | Walk the stones in number order. | The Thornwing sends out a ring of sparks. |
| Tidal Spire, north | Each step flips a stone and its neighbors. Light the whole ring. | The Hollow Tide sends a second wave after each attack. |
| Ember Peak, east | Light every stone before time runs out. | The Cinder King aims fire at your last position. |

The game saves on room entry and when a signal perch is found, if browser storage is available. Leaving a
sanctum resets its unfinished rooms and preserves recovered lanterns. This
standalone edition keeps the original Lantern Vale save and sound settings
from Wrenlight when both are played in the same browser on the same origin
(such as `bell-kevin.github.io`). Storage does not transfer across browsers,
profiles, or origins.

## Running locally

Use Node.js 22 or later:

```sh
npm ci
npm test
npm run build
python3 -m http.server 8080 --directory dist
```

Open [localhost on port 8080](http://localhost:8080/). Any static HTTP server
can serve the built `dist/` folder. There are no npm dependencies. You can
also serve the repository root if your static server serves `.mjs` files
as JavaScript.

- `game.mjs`: simulation, puzzles, guardians, and checkpoint logic.
- `scene.mjs`: perspective renderer using the 2D canvas.
- `app.mjs`: game loop, inputs, menus, audio, and browser storage.
- `tests/game.test.mjs`: simulation tests, including a full playthrough.

The GitHub Actions workflow tests and builds pull requests. With **GitHub Actions**
selected as the Pages source, a passing push to `main` publishes `dist/`.

## Attribution and license

Copyright © 2026 Kevin Bell. Originally published as the Lantern Vale campaign
of [Wrenlight](https://github.com/bell-kevin/wrenlight); this repository preserves
that game's code and assets. Licensed under the
[GNU Affero General Public License v3.0 only](LICENSE).
