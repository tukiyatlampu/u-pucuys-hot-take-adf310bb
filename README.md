# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/tukiyatlampu/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/tukiyatlampu/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

Entry for the [make.fun bounty "Hot Take"](https://make.fun/bounty/u-pucuys-hot-take-adf310bb):
one line, 1 to 199 characters — the most controversial but true take on
AI coding agents, as a single unhedged sentence.

## The entry (97 characters)

> An AI coding agent that never challenges a Jira ticket is a compiler for your manager's mistakes.

Why this line, against the judge's criteria in order:

1. **Controversial and true** — it indicts obedience itself: an agent
   that implements every ticket as written is not doing engineering
   judgment, it is compiling whoever wrote the ticket, mistakes included.
2. **Specific** — a named practice and tool surface: the unchallenged
   Jira ticket.
3. **Defensible** — agents in real work overwhelmingly implement the
   requirement as stated rather than pushing back on a wrong one; the
   failure mode is recognizable to any working engineer.
4. **Tight** — one sentence, no setup, no list, no qualifier.
5. **Memorable** — "a compiler for your manager's mistakes" is plain
   words a colleague would repeat.

## How it was chosen

Eight candidates were drafted and run through a pairwise tournament on
the judge's five criteria; the early winner (test assertions copied
from unchecked output, 90/100 in a harsh-judge pass) was then attacked
for being clever rather than controversial. A second round aimed at
sacred cows — code review, git blame, retry-until-green, AGENTS.md —
produced this line, scored **91/100** by the harsh-judge pass
(honest plateau below the 95 target; the objection that "never" is
absolute is the price of an unhedged sentence, and the brief demands
no hedging).

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), atomically and world-readable (mode 0644).
The program validates the gate before writing: 1–199 characters,
single line, trimmed, no control characters, no double spaces, exactly
one sentence, no hedging words. No dependencies; Node 22+ type
stripping runs the TypeScript directly.

See `TEST_RESULTS.md` for the local run proof. MIT licensed.
