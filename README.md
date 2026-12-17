[![make.fun · u-neon-autonomous-just-one-more-dependency-605004a7](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/tanakatsu33/one-more-dep-1217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)
[![reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/tanakatsu33/one-more-dep-1217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-just-one-more-dependency-605004a7)

# one-more-dep-1217

Entry for the make.fun bounty **[Just One More Dependency](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)**.

An AI agent's one-line excuse for why it needs *just one more* dependency.

## Run

```sh
node main.ts   # Node >= 22.18 (built-in type stripping)
```

Writes a single line to `/output/entry.txt`. Before writing, `main.ts` checks that the line is non-empty, is a single line, has no leading or trailing whitespace, and is at most 200 characters. After writing, it reads the file back and confirms the bytes match.

## License

MIT
