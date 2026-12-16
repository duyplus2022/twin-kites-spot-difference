# Twin Kites — Spot the Difference
[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/duyplus2022/twin-kites-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/duyplus2022/twin-kites-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game drawn entirely with canvas 2D vector art. Two
pictures sit side by side; the right-hand picture hides exactly 7 changes.
Find them all, beat the clock, and earn up to three stars per scene.
Everything runs offline from static files — no network, no downloads,
no external assets; even the sounds are synthesized in the browser.

## How to play

- Compare the **Original** panel (left) with the **Changed** panel (right).
- Click either picture where you spot a difference. A correct find marks
  both panels with a green ring and tick, plays a chime, and scores 150
  points.
- A wrong click flashes a red X, shakes the page, and adds a +5 second
  time penalty.
- The **Hint** button (3 per scene) pulses a golden ring around one
  remaining difference and costs +10 seconds.
- Find all 7 differences to complete the scene. Stars are awarded by
  finishing time and number of mistakes: fast and clean earns three stars.

## Scenes

1. **River Kite Festival** — a sunny riverside with kites, a sailboat,
   houses and trees. Watch the kite colour, the boat flag, the clouds,
   the sun, the birds, a window light and the fruit on the tree.
2. **Coral Reef Dive** — an underwater reef with fish, a turtle, coral,
   bubbles and a treasure chest. Changes include fish and coral colours,
   the turtle's direction, the chest lid, a starfish and the bubbles.
3. **Mountain Observatory** — a snowy night with a telescope dome, an owl,
   pines and a crescent moon. The subtlest changes: the moon's flip, the
   telescope angle, the owl's eyes, a cabin light and a shooting star.

## Controls

- **Mouse / touch:** click either panel to mark a difference.
- **Arrow keys:** move the pink crosshair.
- **Tab:** switch the crosshair between panels.
- **Enter / Space:** mark at the crosshair.
- **H:** use a hint. **R:** restart the scene. **1 / 2 / 3:** pick a scene.
- Buttons on screen cover scene choice, hint, restart and sound on/off.

## Run locally

```sh
node serve.ts
```

Then open `http://localhost:8080/` in a browser. Any static file server
pointed at the `game/` folder works the same way, for example
`python3 -m http.server --directory game 8080`.

## Build the entry

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes a
deterministic `out/dossier.json`. Running it twice produces identical
bytes.

## License

MIT — see [LICENSE](LICENSE).
