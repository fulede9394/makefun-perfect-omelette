// One Pan, One Perfect Omelette — writes the complete recipe to entry.txt.
// The recipe text lives in the RECIPE config below; the program only
// validates it against the competition gate and writes it out.
import * as fs from 'node:fs';
import * as path from 'node:path';

const RECIPE = {
  title: 'One Pan, One Perfect Omelette',
  serves: 1,
  totalMinutes: 8,
  minChars: 1,
  maxChars: 1000,
  body: [
    'ONE PAN, ONE PERFECT OMELETTE (serves 1, 8 min)',
    '',
    'INGREDIENTS',
    '3 large eggs, 1 tbsp cold water, 1/4 tsp salt, pepper, 1 tbsp butter,',
    '30 g Gruyere, 1 tbsp chives, 1 tsp olive oil.',
    '',
    'METHOD',
    '1. Whisk eggs, water, salt and pepper 20 seconds until smooth.',
    '2. Heat a 20 cm non-stick pan on medium-high 1 minute; add butter and oil.',
    '   When the butter foams (30 seconds), swirl to coat.',
    '3. Add eggs, stir gently 20 seconds, then rest 30 seconds.',
    '4. While the top is still wet, scatter cheese and chives on one half, fold.',
    '5. After 20 seconds slide onto a warm plate; centre just set, never browned.',
    '',
    'VARIATIONS',
    '1. Mushroom & thyme: saute 60 g mushrooms in the butter 3 minutes first.',
    '2. Smoked salmon & dill: swap cheese for 40 g salmon and dill at step 4.',
    '',
    'TIPS',
    '1. Cold water in the eggs steams the omelette fluffy.',
    '2. Stop at golden: residual heat finishes the centre.',
    '3. Warm the plate, so the omelette never seizes or turns rubbery.',
  ],
};

function entryText(): string {
  return RECIPE.body.join('\n') + '\n';
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return '/output';
}

function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push('entry is only white space');
  if (text.length < RECIPE.minChars) problems.push(`entry below ${RECIPE.minChars} chars`);
  if (text.length > RECIPE.maxChars) problems.push(`entry above ${RECIPE.maxChars} chars`);
  if (!text.includes('INGREDIENTS')) problems.push('entry has no ingredients section');
  if (!text.includes('METHOD')) problems.push('entry has no method section');
  if (!text.includes('VARIATIONS')) problems.push('entry has no variations section');
  if (!text.includes('TIPS')) problems.push('entry has no tips section');
  // The two variations are the numbered lines after the VARIATIONS heading;
  // counting them here keeps a one-variation draft from passing silently.
  const variationLines = text.split('\n').filter((line) => /^[12]\. /.test(line) && text.indexOf(line) > text.indexOf('VARIATIONS'));
  if (variationLines.length < 2) problems.push('entry needs at least two variations');
  return problems;
}

function writeEntry(dir: string, text: string): string {
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, 'entry.txt');
  fs.writeFileSync(target, text, 'utf8');
  return target;
}

function main(): void {
  const text = entryText();
  const problems = validateEntry(text);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join('; ')}`);
  }
  const target = writeEntry(resolveOutputDir(), text);
  console.log(`wrote ${target} (${text.length} chars)`);
}

main();
