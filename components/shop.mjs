import { catalog, colors } from './model.mjs';
export const fmt = (n) => n.toLocaleString('fr-FR') + ' MDL';
export const trunkPrice = 800;
export const pads = ['Fără', 'Cauciuc', 'Inox'],
  zones = ['Șofer', 'Pasager', 'Spate stânga', 'Spate dreapta'];
export const vehicle = (s) => s.make + ' ' + catalog[s.make][s.model][0];
export function years(s) {
  const [, a, b] = catalog[s.make][s.model],
    end = b || 2026;
  return Array.from({ length: end - a + 1 }, (_, i) => end - i);
}
export function change(s, k, v) {
  const next = { ...s, [k]: v };
  if (k === 'make')
    next.model = Math.max(
      0,
      catalog[v].findIndex(([, a, b]) => s.year >= a && (!b || s.year <= b)),
    );
  if (!years(next).includes(next.year)) next.year = years(next)[0];
  if (!next.full) next.logos = next.logos.filter((i) => i < 2);
  if (k === 'bb' || k === 'be') next.saved = true;
  if (next.boot && !next.saved) {
    next.bb = next.base;
    next.be = next.edge;
  }
  return next;
}
export function lines(s) {
  return [
    [s.full ? 'Față + spate întreg' : 'Doar față', s.full ? 1200 : 750],
    [colors[s.base] + ' · margine ' + colors[s.edge].toLowerCase(), 0],
    ...(s.pad ? [[pads[s.pad], [0, 270, 300][s.pad]]] : []),
    ...s.logos.map((i) => ['Emblemă · ' + zones[i], 70]),
    ...(s.boot
      ? [['Portbagaj · ' + colors[s.bb] + ' / ' + colors[s.be], trunkPrice]]
      : []),
  ];
}
export const total = (s) => lines(s).reduce((a, r) => a + r[1], 0);
export const products = [
  [
    'Covorașe EVA',
    'Covorașe',
    'mats.png',
    750,
    'Alege mașina, materialul, culoarea marginii și accesoriile.',
  ],
  [
    'Husă din alcantara',
    'Huse',
    'alcantara.jpg',
    690,
    'Finisaj moale pentru scaunul din față.',
  ],
  [
    'Husă din blană',
    'Huse',
    'fur.jpg',
    850,
    'Un strat călduros pentru sezonul rece.',
  ],
  [
    'Organizator de portbagaj',
    'Accesorii',
    'organizer.jpg',
    490,
    'Păstrează obiectele mici într-un singur loc.',
  ],
  [
    'Geantă de portbagaj',
    'Accesorii',
    'bag.jpg',
    590,
    'Piele ecologică, negru cu albastru. 66 × 32 × 30 cm.',
  ],
  [
    'Aspirator Airline Cyclone',
    'Accesorii',
    'vacuum.jpg',
    650,
    'Aspirator auto de 120 W, recipient de 0,4 l și două duze.',
  ],
];
