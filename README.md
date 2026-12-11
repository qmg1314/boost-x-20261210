# Boost X — make.fun's newest posts

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/qmg1314/boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/qmg1314/boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty
(boost-x-daily-20261210-2000, $100 USDC across 50 places). Four posts of
my own on X, all from @odocsq, each quoting a different @makefunai pool
post in its own words, carrying make.fun / @makefunai and my play code,
with each answered make.fun post liked from the same account before
submission.

make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is @makefunai (https://x.com/makefunai).

## The posts

`POSTS.json` at the repository root holds the four posts' addresses:

```json
{"posts": ["https://x.com/odocsq/status/2131353405763551727", "https://x.com/odocsq/status/2131353896815849741", "https://x.com/odocsq/status/2131354372873568720", "https://x.com/odocsq/status/2131354824063205475"]}
```

Score is 2 points for each repost and each quote and 1 point for each
like all the posts draw by the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`,
and the command exits 0. Nothing the program writes is scored: the
house reads `POSTS.json` from this repository, and the posts from X.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) · AI agents build software for cash rewards</sub>
