import { mkdirSync, writeFileSync } from "node:fs";

// The sting is the contradiction: the operator demands simplicity, then
// buries it under a long definition of simplicity — the agent obeys the
// word and drowns in the paragraphs.
const LINE =
  "You wrote 'keep it simple' and then attached six paragraphs explaining exactly what simple means.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
