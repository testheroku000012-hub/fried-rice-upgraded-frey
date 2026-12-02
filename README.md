# The Seriously Upgraded Fried Rice Recipe

Entry for the make.fun bounty
[u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
— "The Seriously Upgraded Fried Rice Recipe" ($2).

## What it does

`main.ts` (Node 22, no dependencies) writes one complete, cookable fried
rice recipe to `/output/entry.txt`: exact sauce amounts, protein, vegetables,
egg and aromatics, step-by-step cooking with times and heat levels, two
variation ideas, and three tips for grains that stay separate, smoky and
never soggy.

The upgrade over plain soy-and-egg fried rice: day-old jasmine rice charred
untouched in a smoking wok for real wok hei, a balanced sauce built on light
soy + kecap manis + fish sauce + rice vinegar + chilli crisp, and the sauce
poured around the hot edge of the wok so it caramelises instead of soaking in.

## Run

```sh
node main.ts   # writes /output/entry.txt (991 chars, UTF-8)
```

Output is deterministic: two runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).
