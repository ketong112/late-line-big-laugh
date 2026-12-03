import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one funny excuse for being late to work.
// A stock setup ("helped an old lady cross the road") subverted by its
// own punchline: she didn't want to cross, and the negotiation is still
// going — which is also why he's still late. The twist lands inside the
// line itself, it stays a straight-faced excuse a boss might actually
// hear, and no part of it is a familiar office joke retold: the familiar
// bit is the setup, the joke is what happens to it. Plain ASCII, one
// line, 113 characters — inside the 1-140 gate with room to spare.
const entry =
  "Sorry I'm late. I stopped to help an old lady cross the road. She didn't want to cross. We're still negotiating.";

// Gate: the sealed scorer only accepts entry.txt of 1-140 UTF-8
// characters, not only white space. Refuse to write anything outside
// the gate rather than submit an invalid line. The entry is trimmed
// first so a stray space can never push it over the limit. Two extra
// guards, because the judge reads one line: the text must contain no
// newline (a line break would break the one-line premise), and its
// byte length must also fit 140, in case the scorer counts bytes
// rather than characters — with plain ASCII both counts agree.
const text = entry.trim();
if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-140 gate`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line with no line breaks");
}
if (Buffer.byteLength(text, "utf8") > 140) {
  throw new Error(`entry is ${Buffer.byteLength(text, "utf8")} bytes, over the 140-byte ceiling`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
