// One Line to Your Past Self Before That Trade — entry program.
// Deterministic: no clock, no randomness, no network.
// Writes exactly one line, a warning to my past self, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's 2:47 a.m. and you're about to ape $4,200 into a 10x long on a coin a stranger's chart swore would moon — close the laptop: the coin will still be there in the morning, your money won't.";
// One line, 190 characters: a specific moment, a specific amount, a specific
// mistake — the warning that would have stopped the trade.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
