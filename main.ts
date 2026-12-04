import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const recipe = `One Pan, One Perfect Omelette
Serves 1. You need: 3 large eggs, 1 tbsp milk, 1/4 tsp fine salt, 1/8 tsp black pepper, 1 tsp butter, 30g grated cheddar, 2 tbsp diced tomato, 1 tbsp chopped chives.
1. Whisk eggs, milk, salt and pepper 20 seconds until pale, no streaks.
2. Heat a 20cm nonstick pan on medium-low 1 minute. Add butter; when foaming, pour in eggs.
3. Wait 10 seconds, then stir gently, pushing cooked edges to the centre, 60-90 seconds, for soft curds.
4. When top is glossy but almost set, sprinkle cheese, tomato and chives on one half. Cover 30 seconds on low to melt.
5. Fold in half, slide onto a warm plate, rest 1 minute. Silky inside, golden outside.
Variations: (1) Kimchi-cheese: swap tomato for 2 tbsp chopped kimchi + 1 tsp sesame oil. (2) Herb-mushroom: fry 50g mushrooms first, add 1 tsp thyme.
Tips: 1) Room-temperature eggs whisk fluffier. 2) Low heat = golden, never brown/rubbery. 3) Stop slightly wet; carryover heat finishes it.
`;

const charCount = [...recipe].length;
if (charCount === 0 || charCount > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${charCount}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${charCount} chars`);
