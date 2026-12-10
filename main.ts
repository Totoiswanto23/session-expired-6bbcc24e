// Your Session Has Expired: The One-Line Version That Hurts — make.fun bounty
// u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// Writes exactly one line to /output/entry.txt: the "your session has
// expired, please log in again" notice, rewritten as funny and as painful
// as it can be in a single line.
//
// The pick: "Your session has expired, please log in again — it waited 30
// whole minutes for you, which is 29 more than your ex ever did."
//
// The joke works because the setup sounds like a polite system apology
// and the punchline lands on the last words: the session, a thing that
// owes you nothing, out-waited a whole relationship. Anyone who has ever
// lost unsaved work to a login screen knows the sting, and the "ex" turn
// is a take no stock computer-help gag reaches — the field is full of
// "your work is gone, log in again" lines, while this one blames your
// love life instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Your session has expired, please log in again — it waited 30 whole minutes for you, which is 29 more than your ex ever did.";

// The gate only accepts UTF-8 text of 1-199 characters, not only white
// space, and the bounty wants exactly one line, so refuse anything else.
if (LINE.length < 1 || LINE.length > 199 || !/\S/.test(LINE) || LINE.includes("\n")) {
  throw new Error(`LINE must be a single line of 1-199 characters, got ${LINE.length}: ${JSON.stringify(LINE)}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
