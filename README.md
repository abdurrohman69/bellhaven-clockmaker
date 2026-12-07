# The Clockmaker of Bellhaven

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/abdurrohman69/bellhaven-clockmaker/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/abdurrohman69/bellhaven-clockmaker/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click tale built for the [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty.

## The story

Mara, the old clockmaker of Bellhaven, wakes to find the Great Clock stopped
at three — and the Harvest Festival bell must ring at six. Her young
apprentice Pip is eager but forgetful, the spring is asleep, and one brass
gear has been missing since spring. Wind the clock, fit the gear, and set the
hands to six before the town square fills with dancers.

## How to play

- **Click a hotspot** — the oak drawer, the festival poster, Pip, the Great
  Clock, or the gear shelf. Hotspots glow when you hover them, and a tooltip
  tells you what a click will do.
- **Click an inventory item** to pick it up, then click where it belongs.
  The winding key wakes the spring; the brass gear fills the empty socket.
- **Turn the hour hand** on the Great Clock once it is wound and whole. Set
  it to six and the festival begins.
- Pip remembers what you have done: talk to him again after each repair and
  his advice changes.

## The puzzles

1. **The winding key** — hidden in the oak drawer of Mara's workbench. Use
   it on the clock's keyhole to wake the spring.
2. **The missing gear** — a spare hangs on the gear shelf. Fit it into the
   empty socket in the clockwork, then set the hands to six, the hour the
   festival poster promises.

## Play it

Open `game/index.html` in desktop Chrome — no build step, no network, no
libraries. Or serve it locally:

```sh
node serve.ts
# open http://localhost:8080
```

Screenshots are staged with `game/src/shots.js` via `?shot=cover|play|puzzle|end`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored `vendor/makefun-game.ts`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
