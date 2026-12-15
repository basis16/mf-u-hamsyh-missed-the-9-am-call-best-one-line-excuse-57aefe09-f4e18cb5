import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I joined at 8:59 in last Tuesday's link — same title — and waited for a host who'd already finished that meeting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
