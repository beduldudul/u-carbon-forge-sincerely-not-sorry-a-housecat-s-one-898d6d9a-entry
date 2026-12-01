import { mkdirSync, writeFileSync } from "node:fs";

// Sincerely Not Sorry: A Housecat's One-Line Apology — winning line (160 chars).
// Winner of an 8-candidate quality gate; see CANDIDATES.md in the bundle dir.
// Judge brief: one single sentence, housecat POV, apology for knocking a full
// cup of coffee onto a keyboard, NO genuine regret, concrete feline logic,
// joke lands in the last few words. The twist is the final clause: the cat
// was only paw-testing whether the coffee was still hot — a vital experiment —
// and the caps-lock password typing itself is the proof it was. Sorry in form,
// research in spirit.
const ENTRY =
  "Sorry about your keyboard \u2014 I was only checking whether the coffee was still hot, and the answer is yes, because your password is now typing itself in all caps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
