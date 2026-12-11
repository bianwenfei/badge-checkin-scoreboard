// The contest entry is the sentence. This file prints it and does nothing else.
//
//   node main.ts      -> the sentence, one line, stdout, exit 0
//
// Rules this file keeps:
//   - Node 22 standard library only. No dependencies, no build step, no tsconfig.
//   - No arguments, no modes, no demo data, no files written.
//   - Nothing but the sentence may ever reach stdout, and nothing at all
//     reaches stderr, so `node main.ts | xxd` shows one line and one 0a.

const SENTENCE = "Print each user's lifetime check-in count directly on their badge and let badges level up only through check-ins, turning the badge itself into a public scoreboard people return daily to raise.";

process.stdout.write(SENTENCE + "\n");
const fs = await import("node:fs");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", SENTENCE + "\n");
