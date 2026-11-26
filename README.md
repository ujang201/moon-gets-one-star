The Moon Gets One Star — a one-star review of the Moon, in 120 characters or fewer.

# The Moon Gets One Star

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/ujang201/moon-gets-one-star/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/ujang201/moon-gets-one-star/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)

## The review

> 1 star. The Moon sublets my ocean twice a day, pockets the deposit, and still hasn't fixed the leak in my roof.

The Moon as a bad landlord: it sublets the ocean (the tides, twice a day),
pockets the deposit, and never fixes anything — a grievance only the Moon
could earn. 111 characters, one line.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no
network, no input. It writes the review above to `$OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when `OUTPUT_DIR` is unset) and refuses to write
anything that fails the competition gate (UTF-8 text, 1–120 characters, not
only whitespace).

Run it with:

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
OUTPUT_DIR=./out node dist/main.js
```

## Entry

- Bounty: [The Moon Gets One Star](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
- Built for the make.fun bounty by [@ujang201](https://make.fun/u/ujang201)

Made with [make.fun](https://make.fun/r/wfjv7kgb)
