// Whitespace squeezer: collapse space/tab runs to one space, trim each
// line, keep every LF and every other byte exactly as read.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((n) => n.endsWith(".in")) as string;
const buf = readFileSync(inDir + "/" + name);

// Byte classes: 0 = ordinary byte, 1 = blank (space or tab), 2 = LF.
// A plain array table beat direct comparisons and a Uint8Array table
// in local timing on the practice file and synthetic text kinds.
const cls = new Array(256).fill(0);
cls[9] = 1;
cls[32] = 1;
cls[10] = 2;

let w = 0;
// state: 0 = at line start (blanks dropped), 1 = inside a word,
// 2 = a blank run inside a line (one space owed if a word follows).
// Compaction is in place: the output is never longer than the input.
let state = 0;
for (let r = 0; r < buf.length; r++) {
  const b = buf[r];
  const c = cls[b];
  if (c === 0) {
    if (state === 2) buf[w++] = 32;
    buf[w++] = b;
    state = 1;
  } else if (c === 1) {
    if (state === 1) state = 2;
  } else {
    buf[w++] = 10;
    state = 0;
  }
}

writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", buf.subarray(0, w));
