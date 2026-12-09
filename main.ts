import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Friday 5 PM Hotfix: the sharpest one-line commit message.
//
// REVISION (v2): the v1 draft ended "rolled back before dinner" — a joke
// bolted onto the line, and "broke checkout" never said HOW it broke.
// This version names the failure concretely (checkout 500s), pins the
// cause to the exact hour (Friday 17:00 deploy), and puts the twist in
// the last word: the rollback timestamp 17:02. The whole Friday panic —
// deploy at five, checkout down, rolled back — is over in two minutes,
// and the line reads like a real subject in a real log: "fix:" prefix,
// no exclamation, no filler, no ticket noise.
const line =
  "fix: checkout 500s from Friday 17:00 deploy, rolled back 17:02";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
