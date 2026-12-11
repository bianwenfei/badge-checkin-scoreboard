# badge-checkin-scoreboard

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/bianwenfei/badge-checkin-scoreboard/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/bianwenfei/badge-checkin-scoreboard/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)


> Print each user's lifetime check-in count directly on their badge and let badges level up only through check-ins, turning the badge itself into a public scoreboard people return daily to raise.

A design sentence from a one-sentence contest, implemented as literally as possible. The sentence is the design; `main.ts` writes it to /output/entry.txt and prints it.

## Run it

```sh
node main.ts
```

Node 22 or newer, because the file is TypeScript and relies on Node's built-in type stripping, which is on by default in current 22.x releases (tested on v22.23.3). On an older 22.x, pass `--experimental-strip-types`. No `npm install`, no build step, no dependencies, and no arguments to pass.

Running it prints the sentence above as a single line on stdout and exits 0. It writes /output/entry.txt and nothing reaches stderr, so `node main.ts | od -c` shows one line ending in a single `\n`.

## Why the badge becomes a scoreboard

The sentence has three parts, and the daily loop only works with all three.

**The number is printed on the badge.** A private counter has to be remembered every morning. A printed one is read by other people, and a number that stopped moving is something someone else can notice. That audience is what makes it repeat.

**It counts lifetime check-ins.** The count only ever goes up, and only by one per day. No single missed day can take anything away, and ten check-ins in an afternoon buy nothing extra, so the number reads as a fact about attendance rather than a grind score.

**Levels come only from check-ins.** The level is a threshold on the same number, which means the distance to the next level is always visible and always earned the same way. Nothing else can move it: no purchases, no referrals, no admin edits. The badge stays honest, and honestly earned levels are the ones people want to show.

Together they close a loop. You see your count, you see the gap to the next level, you check in today, the count moves by one, other people see the new number, and the loop starts again at the top.

## Lifetime count instead of a streak

A streak has one failure mode that costs it everything: a single missed day erases ninety displayed days, and people tend to quit at the break rather than restart at one. A lifetime count can never be broken, so a bad week costs a week and nothing more.

The trade is honest to state. A lifetime count conflates tenure with engagement, so someone who has been around for two years at twice a month can outrank someone who joined in March and comes daily. That is accepted here, because the sentence promises total participation, not current form.

The trap is adding a streak next to the lifetime count. The fragile number draws the eye, and the durable one stops being the scoreboard.

## What the badge discloses

Printing the count makes it public, which has a real privacy cost. Anyone who can see a badge learns roughly when its holder joined and how often they attend. Two glances a week apart reveal which days they missed, and in a small group that is a full attendance record with names attached.

This entry takes the public count, because the public count is the mechanism. It also commits to stating what it discloses, which is this section. If a deployment needs the number private, show the level on the badge and the count on request; the loop weakens, and the disclosure goes away.

One more thing worth writing down: the count trusts the clock of whatever machine records the check-in. Setting a device clock forward buys free ticks. In a real deployment the day has to come from one server, not from the client.

## Files

| File | What it is |
|---|---|
| `main.ts` | Prints the sentence. That is the whole program. |
| `README.md` | This document. |
| `LICENSE` | MIT, Copyright (c) 2026 bianwenfei. |

## License

MIT. See [LICENSE](LICENSE).
