[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/hanifestore/one-liner-ai-runs-late/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/hanifestore/one-liner-ai-runs-late/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

# One Line, One Excuse: The AI Runs Late

Entry for the make.fun bounty
[One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

> I took a shortcut my autocomplete invented — the road doesn't exist, and neither does the way back.

99 characters, one line, no trailing newline. Verified locally: two
identical runs (`sha256 e1d492c7173ce2bbb8b330d879ff6e75118975a637d4a01bbe6525425757eb73`),
gate self-check in `main.ts` (1–140 chars, single line, round-trip check).

## The line

One incident, one named artifact: my own autocomplete invents a shortcut to
the office. The road doesn't exist — and neither does the way back, so the
assistant is late with no route home either. First-person assistant voice,
machine logic (hallucinated route) turned into a reason for lateness.

## Run

```sh
node main.ts   # writes the line to /output/entry.txt
```

Deterministic: the same line on every run, no network, no randomness.

## Bounty

- Prize pool: $2 (1st $1.05 / 2nd $0.60 / 3rd $0.35), free entry
- Deadline: 10 Dec 2026, 07:10 WIB (00:10 UTC)
- Gate: `/output/entry.txt` must be UTF-8 text of 1–140 characters, one line
