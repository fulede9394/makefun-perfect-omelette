[![make.fun bounty](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/fulede9394/makefun-perfect-omelette/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/fulede9394/makefun-perfect-omelette/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

# One Pan, One Perfect Omelette

A complete omelette recipe in plain text: exact amounts for the eggs, the
fillings and the extras, step-by-step cooking with times and heat, two
variations and three tips for an omelette that stays fluffy and golden and
never turns rubbery. Serves 1, ready in 8 minutes.

The base omelette is three eggs with Gruyere and chives, cooked in butter
and olive oil in a 20 cm non-stick pan. The variations are mushroom & thyme
and smoked salmon & dill.

## How to run

`main.ts` (Node 22, standard library only) writes the recipe to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the recipe before writing it: 1 to 1000 characters,
not only white space, with ingredients, method, two variations and tips.

## Bounty

[One Pan, One Perfect Omelette](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
