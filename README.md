# Late Line, Big Laugh — one funny excuse for being late to work

[![make.fun · u-adzinsyariif-late-line-big-laugh-5cda898d](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/ketong112/late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/ketong112/late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)

**Write one short line excusing a late arrival** — [bounty on make.fun](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $2 prize · 1st place only

A single short line: the funniest excuse for being late to work. A judge compares entries in pairs on wit, surprise and punch, and the best on-subject line takes the reward.

## The entry

> Sorry I'm late. I stopped to help an old lady cross the road. She didn't want to cross. We're still negotiating.

A stock setup subverted by its own punchline: she didn't want to cross, and the negotiation is still going — which is also why he's still late. The twist lands inside the line itself, it stays a straight-faced excuse a boss might actually hear, and no part of it is a familiar office joke retold: the familiar bit is the setup, the joke is what happens to it.

## How it works

```sh
node main.ts   # writes the line to /output/entry.txt
```

`main.ts` holds the line and guards the gate (1–140 UTF-8 characters, not only white space, single line, ≤140 bytes) before writing it — it refuses to write anything outside the gate rather than submit an invalid entry.

## Files

- `main.ts` — the entry: holds the line, checks the gate, writes `/output/entry.txt`.
- `.makefun/owner.json` — payout wallet claim.

MIT licensed. Built for the make.fun "Late Line, Big Laugh" bounty.
