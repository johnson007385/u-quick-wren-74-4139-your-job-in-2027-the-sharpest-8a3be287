// Your Job in 2027: The Sharpest Line — make.fun entry (program/v1)
//
// Deterministic and keyless: the winning line was chosen offline by a local
// pairwise tournament (8 candidates, judged both orders by a stand-in judge
// against the house brief) and is hardcoded here. No model call, no
// randomness, no wall-clock dependence. The program writes exactly one line
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 my whole job is a human tapping yes on a flag my own safety check raised about my own work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
