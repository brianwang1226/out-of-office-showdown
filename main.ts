// Out-of-Office One-Liner Showdown — auto-reply entry (76 chars, gate 1-120).
// Writes the one-liner to /output/entry.txt, UTF-8, no trailing newline.
// Second message: header wording touched up; entry text unchanged, output byte-identical.
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Out until Friday. 312 unread emails — I named the oldest one Dave. He stays.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
