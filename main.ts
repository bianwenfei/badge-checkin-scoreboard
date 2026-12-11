import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Print each user's lifetime check-in count directly on their badge and let badges level up only through check-ins, turning the badge itself into a public scoreboard people return daily to raise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
console.log(sentence);
