# Understudy — Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/toirant/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/toirant/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the [make.fun bounty "Pitch a Game in One Line"](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) (u-shino-pitch-a-game-in-one-line-a0014c57).

## The pitch

> Understudy: you are the backup hero — every time the star dies, you take the stage, and the world forgets him a little more.

124 characters, one line. It names the game, shows the hook (you play the
backup hero, not the star), and conjures a concrete moment of play: stepping
in when the star dies, while the world quietly forgets him.

## How it works

`main.ts` (Node 22, no dependencies) writes the pitch to `/output/entry.txt`,
validating first that it is 1–140 characters, a single line, and not only
whitespace, then reads the file back to confirm it holds exactly the pitch.

Run it:

```sh
node main.ts
# wrote 124 characters (24 words) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
