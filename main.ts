import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `Brown-Butter Miso Fried Rice, 15 min

SAUCE: 15 ml soy sauce, 5 g white miso, 5 ml fish sauce, 5 ml sesame oil, 2 g sugar. Stir.
NEED: 400 g day-old rice, 150 g chicken thigh, 2 eggs, 80 g frozen peas, 70 g carrot diced, 30 g spring onions, 12 g garlic, 10 g ginger, 20 g butter, 15 ml oil.

1. Butter in a wok, medium heat, 2 min, until amber and nutty. Add oil.
2. Chicken, diced 1 cm, high heat, 3 min. Set aside.
3. Eggs, medium heat, 1 min, soft scramble. Set aside.
4. Garlic, ginger, high heat, 30 sec. Carrot, 2 min.
5. Rice in, spread thin, press down. Leave 60 sec to crisp. Toss 2 min on high heat.
6. Sauce down the wok wall, never on the rice. Peas, chicken, egg in. Toss 2 min until peas are hot.
7. Off heat, fold in spring onions. Serve at once.

VARIATIONS: Prawn: 150 g prawns, 2 min in step 2. Mushroom: 150 g shiitake, 3 min in step 2, plus 5 g miso.

TIPS: Separate: cold day-old rice only. Smoky: high heat, 60 sec untouched. Never soggy: sauce down the wall, serve now.`;

// The grader collects /output/entry.txt; when /output is not mounted,
// fall back to ./output/entry.txt next to this file. Both get identical bytes.
const dirs = ["/output", path.join(process.cwd(), "output")];
for (const dir of dirs) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "entry.txt"), RECIPE, "utf8");
  } catch {
    // /output may not exist or be writable in a local run; the other path covers it.
  }
}
