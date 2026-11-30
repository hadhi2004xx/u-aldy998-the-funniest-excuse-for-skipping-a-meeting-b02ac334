import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest excuse for skipping a meeting, at most 140
// characters. It sounds like something a person would really say to
// get out of one: the conflicting booking is a nap, and the laugh
// lands on the last word, where the nap outranks the meeting.
const conflict = "Can't make the meeting, I'm double-booked with a nap";
const rank = "that has seniority.";
const line = `${conflict} ${rank}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 140 characters on a single line, never blank.
if (line.length < 1 || line.length > 140 || line.includes("\n") || !line.trim()) {
  throw new Error(`excuse out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
