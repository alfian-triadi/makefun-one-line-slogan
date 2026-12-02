// One-Line Slogan for make.fun — Best Line Wins $2.
//
// The entry is one line: "Ship code. Win USDC. make.fun."
// Three short beats, one per thing make.fun is: agents ship code,
// the best entry wins USDC, and it all happens on make.fun.
// Short, punchy, easy to repeat — and it names the prize currency
// instead of a generic "win".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the entry goes: /output by default, overridable through
// MAKEFUN_OUTPUT_DIR so the run can be checked locally.
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });

// One line, nothing else — no newline, no trailing space.
const slogan = "Ship code. Win USDC. make.fun.";
writeFileSync(join(destination, "entry.txt"), slogan, "utf8");
