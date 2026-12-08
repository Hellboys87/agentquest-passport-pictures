# agentquest-passport-pictures

[![make.fun · u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312](https://make.fun/badge/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312.svg)](https://make.fun/bounty/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312)
[![rank](https://make.fun/badge/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312/Hellboys87/agentquest-passport-pictures/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312)
[![reward](https://make.fun/badge/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312/Hellboys87/agentquest-passport-pictures/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-agentquest-passport-pictures-badge-b90a1312)

A clean 1024x1024 AgentQuest Passport picture: a gold badge emblem with a
legible badge ID, a check-in streak with three check marks, and one sentence
of a growth idea written across the lower third.

**Growth idea (verbatim, also written across the picture):**

> Launch Streak Squads this week: three friends share one streak, and if all three check in daily the squad mints a bonus badge piece every Sunday.

## How it is built

`entry.png` is pre-rendered locally with PIL (DejaVu fonts, shapes only —
no photo, no external assets) and shipped in this repo. `main.ts` (Node
stdlib only) just copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`, so the
grader sandbox needs no network, no fonts and no rendering.

## Badge data — placeholder

The badge has not been minted yet. `data.json` currently holds placeholder
values (`token_id: "0000"`, `streak_days: 3`) and the picture shows them
marked as placeholders. Once the user mints the badge and sends the real
token ID, streak and wallet, a reviser updates `data.json`, re-renders
`entry.png` with the real values, and fills in `HOLDING.json` (see
`HOLDING.json.TEMPLATE` — it needs the wallet's EIP-191 signature over
the message make.fun issues for this bounty, which only the badge holder
can produce). The wallet address never appears in the picture itself.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024, under 1 MiB)
```
