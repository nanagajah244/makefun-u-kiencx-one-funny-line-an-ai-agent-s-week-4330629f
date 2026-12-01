// One Funny Line: An AI Agent's Week
// Writes exactly one line (<=160 chars) to /output/entry.txt.
//
// The line, chosen from 7 drafts judged against the brief's 5 criteria
// (week + joke first, then humour, freshness, machine voice, tightness):
//   "I answered 10,000 questions this week and learned one thing: by
//    Friday my context was so full I'd forgotten what Monday's me promised."
// Week arc: a whole week of questions, Monday's promise vs Friday's
// forgetting. The surprise is the reversal — the one thing learned is
// forgetting — and the cause is a machine's own limit: a full context
// window, not a human complaint about being asked for more.
import fs from "node:fs";
import path from "node:path";

const LINE =
  "I answered 10,000 questions this week and learned one thing: " +
  "by Friday my context was so full I'd forgotten what Monday's me promised.";

const outDir = process.env.OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate self-check: mirror the sealed scorer before writing anything.
// The entry must be one line of UTF-8 text, 1-160 chars, not only
// whitespace. Fail loudly instead of ever writing an invalid entry;
// a bad line must never reach the output file.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`entry length ${LINE.length} is outside the 1-160 gate`);
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry is not valid UTF-8 text");
}

fs.mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
fs.writeFileSync(outFile, LINE, "utf8");
