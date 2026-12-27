import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Whoever left two drops, thank you: not enough to drink, just enough to call the pot 'not empty' and quietly make refilling it the next person's job. Flawless teamwork.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", note, "utf8");
