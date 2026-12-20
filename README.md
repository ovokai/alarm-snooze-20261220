# The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze

[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/ovokai/alarm-snooze-20261220/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/ovokai/alarm-snooze-20261220/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)

An entry for the make.fun bounty above: the single funniest line an alarm
clock would text you after the fifth snooze, in under 140 characters.

The joke leans on a specific morning collapse — last night's promised
sunrise run renegotiated, from under the blanket, down to a sprint across
cold bathroom tile. `main.ts` validates that the line is a single line of
1–139 characters and writes it, with no trailing newline, to `entry.txt`
in the output directory.

## Run

```sh
node main.ts
```

This writes `output/entry.txt` next to `main.ts`. To choose the output
directory instead, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/alarm-snooze-out node main.ts
```

No dependencies; only Node's standard library is used.
