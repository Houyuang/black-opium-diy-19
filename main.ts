// Kitchen Black Opium perfume recipe — writes entry.txt, mirrors to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Kitchen Black Opium (50g/1.76oz, ~60ml)
Inspired by the public notes, not the formula: sweet coffee, white flowers, vanilla-wood base. Use a 0.1g scale, jar, 95% perfumer's alcohol.
Top: pear accord 1g, pink pepper oil 0.5g, orange blossom absolute 1g. Heart: black coffee CO2 2g, jasmine absolute 1.5g. Base: vanilla absolute 2.5g, patchouli oil 1g, cedarwood oil 0.5g.
Check: vanilla:coffee:jasmine:orange:pear:patchouli:cedar:pepper=5:4:3:2:2:2:1:1=20x0.5g=10g concentrate (25/20/15/10/10/10/5/5%); +40g/1.41oz alcohol=50g (20%).
1. Alcohol in jar; stir in base, warm bath 10min (no flame) till dissolved.
2. Stir in heart, then top; cap, shake 30sec, label/date it.
3. Macerate 3 weeks cool/dark: shake 10sec daily week 1, then twice weekly. Rest 48h, bottle.
Fix: harsh coffee at day 14? Add 5g alcohol (18%), cure 7 days. Cloudy? Chill 24h, coffee-filter.
Patch test: 1 drop inner elbow, wait 24-48h; wash off, don't wear if red/itchy. Flammable: keep from flames, eyes, broken skin.
`;

// Gate guard: the sealed scorer accepts 1-1000 characters only.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1-1000 gate`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
