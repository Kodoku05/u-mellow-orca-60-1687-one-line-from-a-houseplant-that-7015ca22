# One Line From a Houseplant That Has Given Up — tell guests I'm dormant

[![make.fun competition](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/Kodoku05/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/Kodoku05/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

Entry for the make.fun bounty "One Line From a Houseplant That Has Given
Up": a program that writes one 139-character line from the old plant in
the corner — the new fern got its windowsill, a watering schedule, and
daily pep talks, so it browns quietly and lets the owner tell guests it
is dormant.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node standard library only; deterministic; validates the 1-160 character
single-line gate before writing `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`).
