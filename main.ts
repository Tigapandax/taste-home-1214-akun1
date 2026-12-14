// thinking: one dish, one trick. Mouth-watering first (golden chicken
// soup), then the specific doable trick (crisp the skin separately),
// humor in the final twist. Gate: 1-200 characters.
// thinking_revised: checked the trick is genuinely doable in a home
// kitchen (dry pan, no extra fat needed — the skin renders its own)
// and that "stealing" lands as the joke, not the soup. Kept 180/200.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Mum's Sunday chicken soup: simmer it with the skin still on, then fish the skin out and crisp it in a dry pan — the broth tastes like childhood, the crackling tastes like stealing.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside gate 1-200`);
}
const words = entry.split(/\s+/).filter(Boolean).length;
if (words < 5) throw new Error(`entry too thin: ${words} words`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars, ${words} words)`);
