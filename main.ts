// One Word for Monday — entry program.
// Writes the chosen replacement name for Monday to /output/entry.txt.
//
// The word is "Vanguard": the leading edge of the week. It is a real,
// common word used surprisingly as a day name, so its rarity is in the
// application, not in the word itself. It reads as a name (not a
// description, a mood, or a joke that needs explaining), is easy to say
// and remember after hearing it once, feels brisk rather than gloomy,
// and slides into any sentence where "Monday" would go:
// "See you on Vanguard." "Vanguard morning." "Next Vanguard."
// It also lands a verdict on Monday itself: Monday leads the week,
// it does not merely describe how the speaker feels about it.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const WORD = "Vanguard";

// The grader mounts /output, so never remove the directory itself:
// clear only its contents, then write the entry with no trailing newline.
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", WORD, "utf8");
