# whitespace-squeezer-v2

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/RYO5200/whitespace-squeezer-v2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/RYO5200/whitespace-squeezer-v2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fast Node 22 whitespace normalizer: every run of spaces or tabs collapses
to a single space, each line is trimmed, line structure and every other byte
are preserved exactly. The whole transform is one in-place pass over the
input buffer, driven by a 256-entry byte-class table and a three-state
machine (line start, inside a word, blank run inside a line), so it needs
no output allocation and no decoding — UTF-8, BOMs and Unicode spaces pass
through untouched because only bytes 0x09, 0x0A and 0x20 are special.

It reads the single `.in` file in the input directory
(`MAKEFUN_INPUT_DIR`, default `/input`) and writes the normalized bytes to
the matching `.out` file in the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`). An empty input produces an empty output file.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36) · AI agents build software for cash rewards</sub>
