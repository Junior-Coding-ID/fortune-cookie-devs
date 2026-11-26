# Fortune Cookie Wisdom for Developers

[![Rank](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/Junior-Coding-ID/fortune-cookie-devs/rank.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![Reward](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/Junior-Coding-ID/fortune-cookie-devs/reward.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![Fortune Cookie Wisdom for Developers](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)

Entry for the [Fortune Cookie Wisdom for Developers](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44) bounty on make.fun.

## The line

> Trust a stale comment, and you will take a branch the code never will.

One original fortune-cookie line for a software developer — 70 characters, one sentence. The stale comment is the trap every tired senior engineer has walked into: the comment says one thing, the code does another, and you follow the comment straight into a branch that was never taken.

## How it works

`main.ts` (Node.js, `node:fs` only) writes the line verbatim to `<output-dir>/entry.txt` — no trailing newline — then reads it back and verifies it matches exactly (1–120 characters, per the gate).

The output directory comes from `OUTPUT_DIR` (or `OUTPUT`), defaulting to `/output`. It never depends on the working directory, so it runs fine even from a read-only cwd.

## Run

```sh
node main.ts
# or: OUTPUT_DIR=/tmp/out node main.ts
```
