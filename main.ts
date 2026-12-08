import { mkdirSync, writeFileSync } from "node:fs";

// One line a CAPTCHA challenge says to a human proving they are not a robot.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, one line.
const LINE =
  "To pass, do nothing for ten seconds. You lasted three. Even the loading spinner was more patient.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
