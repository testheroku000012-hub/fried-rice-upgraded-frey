// SPDX-License-Identifier: MIT
// The Seriously Upgraded Fried Rice Recipe — entry for
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// Writes one complete, cookable fried rice recipe to /output/entry.txt
// (gate: UTF-8 text, 1-1000 characters, not whitespace-only).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SMOKY CHILLI-CRISP FRIED RICE — 15 MIN

3 cups day-old jasmine rice, cold, grains loosened. 2 eggs beaten with salt. 150g prawns or diced chicken. 1 cup peas + carrot. 4 garlic cloves, 1 tbsp ginger, 3 spring onions, minced/sliced.

SAUCE: 1 tbsp light soy + 1 tbsp kecap manis, 1 tsp each fish sauce, rice vinegar, sesame oil, chilli crisp, 1/2 tsp sugar, pinch white pepper.

COOK: 1) Wok HIGH 2 min till smoking, 1 tbsp oil. 2) Egg 30 sec, remove; prawns 90 sec, remove. 3) Garlic, ginger, white onion 30 sec. 4) Rice in, press flat, 60 sec untouched to char — wok hei. 5) Sauce round the hot edge, toss 1 min. 6) Peas, carrot, prawns, egg back, toss 1 min. 7) Off heat, fold in green onion + chilli crisp.

VARIATIONS: (1) Breakfast: lap cheong + fried egg on top. (2) Veggie: smoked tofu + edamame, 1 tsp miso in sauce.

TIPS: (1) Day-old rice, cold — fresh rice clumps. (2) Wok screaming hot, never crowded. (3) Sauce round the hot edge, never on the rice — it caramelises, not soaks.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars)`);
