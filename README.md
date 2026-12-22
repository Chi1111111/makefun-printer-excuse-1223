# Page 14 Plot Twist

[![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/Chi1111111/makefun-printer-excuse-1223/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/Chi1111111/makefun-printer-excuse-1223/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)

One line, under 160 characters, in the printer's own voice: a specific
47-page PDF, one sideways page, and a panic in the second half.

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback:
current directory), asserts the cap and single-line rule, then verifies the
file by reading it back.

```sh
bun main.ts        # or: node main.ts
```

MIT licensed — see `LICENSE`.
