export const catalog = {
  Tesla: [
    ['Model 3, I', 2017, null],
    ['Model S, I', 2012, null],
    ['Model X, I', 2015, null],
    ['Model Y, I', 2020, null],
  ],
  BMW: [
    ['3 Series, E30', 1983, 1991],
    ['3 Series, E36', 1990, 1999],
    ['3 Series, E46', 1998, 2005],
    ['3 Series, E90', 2005, 2011],
    ['3 Series, F30', 2012, 2019],
    ['3 Series, G20', 2018, null],
    ['3 Series GT, F34', 2013, 2020],
    ['X3, E83', 2003, 2010],
    ['X3, F25', 2010, 2017],
    ['X3, G01', 2017, 2024],
    ['X3, G45', 2024, null],
    ['X5, E53', 1999, 2006],
    ['X5, E70', 2006, 2013],
    ['X5, F15', 2013, 2018],
    ['X5, G05', 2018, null],
  ],
  Audi: [
    ['A4, B5', 1994, 2001],
    ['A4, B6', 2000, 2004],
    ['A4, B7', 2004, 2007],
    ['A4, B8', 2007, 2015],
    ['A4, B9', 2015, null],
    ['A6, C4', 1994, 1997],
    ['A6, C5', 1997, 2004],
    ['A6, C6', 2004, 2011],
    ['A6, C7', 2010, 2018],
    ['A6, C8', 2018, 2025],
    ['A6, C9', 2025, null],
    ['Q5, 8R', 2008, 2016],
    ['Q5, FY', 2016, 2021],
  ],
  Dacia: [
    ['Duster, I', 2010, 2017],
    ['Duster, II', 2017, 2023],
    ['Duster, III', 2023, null],
    ['Logan, I', 2004, 2020],
    ['Logan, II', 2012, 2020],
    ['Logan, III', 2020, null],
  ],
  Toyota: [
    ['Corolla, E110', 1995, 2002],
    ['Corolla, E120/130', 2000, 2007],
    ['Corolla, E140/150', 2006, 2013],
    ['Corolla, E160', 2012, 2019],
    ['Corolla, E210', 2018, null],
    ['Corolla Verso, I', 2001, 2009],
    ['Rav 4, XA10', 1994, 2000],
    ['Rav 4, XA20', 2000, 2005],
    ['Rav 4, XA30', 2005, 2012],
    ['Rav 4, XA40', 2012, 2018],
    ['Rav 4, XA50', 2018, 2024],
    ['Rav 4, XA60', 2025, null],
  ],
  Volkswagen: [
    ['Golf, II', 1983, 1992],
    ['Golf, III', 1991, 1998],
    ['Golf, IV', 1997, 2006],
    ['Golf, V', 2003, 2009],
    ['Golf, VI', 2008, 2012],
    ['Golf, VII', 2012, 2020],
    ['Golf, VIII', 2019, null],
    ['Golf Plus, V', 2004, 2014],
    ['Passat, B4', 1993, 1997],
    ['Passat, B5', 1996, 2005],
    ['Passat, B6', 2005, 2010],
    ['Passat, B7', 2011, 2015],
    ['Passat, B7 American', 2011, 2015],
    ['Passat, B8', 2014, null],
    ['Passat, B8 American', 2014, null],
    ['Passat CC, I', 2008, 2016],
  ],
};

export const colors = [
    'Negru',
    'Gri',
    'Maro',
    'Alb',
    'Albastru',
    'Bleumarin',
    'Bordo',
    'Crem',
    'Galben',
    'Mov',
    'Orange',
    'Roșu',
    'Roz',
    'Verde',
    'Lime',
    'Grafit',
    'Argintiu',
  ],
  hex = [
    '#25272b',
    '#787b80',
    '#8e6647',
    '#efece2',
    '#195cc6',
    '#263955',
    '#893648',
    '#d9bc91',
    '#ffca32',
    '#8051ab',
    '#ff7720',
    '#de322d',
    '#ef7aa7',
    '#285d43',
    '#b7e344',
    '#474b52',
    '#c6c9ce',
  ];

export const initial = () => ({
  make: 'Tesla',
  model: 0,
  year: 2021,
  full: 1,
  base: 0,
  edge: 8,
  pad: 0,
  logos: [],
  boot: 0,
  bb: 0,
  be: 8,
  delivery: 0,
  pay: 0,
});
export function heel(type, where) {
  if (!type) return '';
  const rubber = type === 1,
    id = 'heel' + where,
    paint = (n) => 'url(#' + id + n + ')';
  const shape =
    'M19 1H181Q192 1 194 12L199 81Q200 95 185 95H15Q0 95 1 81L6 12Q8 1 19 1Z';
  const grad = (n, stops, vertical = false) =>
    '<linearGradient id="' +
    id +
    n +
    '" x2="' +
    (vertical ? 0 : 1) +
    '" y2="' +
    (vertical ? 1 : 0.24) +
    '">' +
    stops
      .map(
        (c, i) =>
          '<stop offset="' +
          i / (stops.length - 1) +
          '" stop-color="' +
          c +
          '"/>',
      )
      .join('') +
    '</linearGradient>';
  let ribs = '';
  if (rubber) {
    // Moulded tread with a recessed channel and a lit upper lip.
    ribs = repeat(6, (row) =>
      repeat(3, (col) => {
        const d = `M${22 + col * 54} ${16 + row * 12}l21 4 21 -4`;
        return `<g fill="none">
        <path d="${d}" stroke="#08090a" stroke-width="9"/>
        <path d="${d}" transform="translate(0 -1)" stroke="${paint('tread')}" stroke-width="6.5"/>
        <path d="${d}" transform="translate(0 -3.4)" stroke="#ffffff55" stroke-width="1"/>
      </g>`;
      }),
    );
  } else {
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 3; j++)
        ribs +=
          '<rect x="' +
          (22 + i * 19) +
          '" y="' +
          (15 + j * 24) +
          '" width="10" height="17" rx="5" fill="#191b1d" stroke="#f8f8f8" stroke-width=".8"/>';
  }
  return `<defs>${grad('tread', ['#64686a', '#383b3c', '#191b1d'], true)}${grad('rim', ['#8b8d8e', '#35383a', '#0d0f10'], true)}${grad('face', rubber ? ['#353839', '#232628', '#141719'] : ['#62686e', '#d2d6d9', '#90979d', '#e3e5e6', '#73797d'])}<pattern id="${id}grain" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h4M0 2h2" stroke="white" opacity=".08"/></pattern></defs>
 <g stroke-linejoin="round" stroke-linecap="round"><path d="${shape}" transform="translate(0 5)" fill="#000c" style="filter:blur(4px)"/><path d="${shape}" transform="translate(0 4)" stroke="#0008" stroke-width="5" fill="#090a0b"/><path d="${shape}" stroke="${paint('rim')}" stroke-width="3" fill="${paint('face')}"/><path d="${shape}" fill="${paint('grain')}"/>
 ${rubber ? '<path d="' + shape + '" transform="translate(5 4) scale(.95 .91)" stroke="#979899" stroke-dasharray="2 3" fill="none" stroke-width=".9"/>' : ''}
 ${ribs}${
   rubber
     ? ''
     : [
         [13, 10],
         [187, 10],
         [11, 85],
         [189, 85],
       ]
         .map(
           ([a, b]) =>
             '<circle cx="' +
             a +
             '" cy="' +
             b +
             '" r="3" fill="#555" stroke="white"/>',
         )
         .join('')
 }</g>`;
}

// The same patterns and mat outlines drive the cabin, set and detail views.
const gradient = (id, colors, x = 0, y = 1) =>
  '<linearGradient id="' +
  id +
  '" x2="' +
  x +
  '" y2="' +
  y +
  '">' +
  colors
    .split(' ')
    .map(
      (color, i, all) =>
        '<stop offset="' +
        i / (all.length - 1) +
        '" stop-color="#' +
        color +
        '"/>',
    )
    .join('') +
  '</linearGradient>';
const layer = (depth, body) =>
  '<svg aria-hidden="true" viewBox="0 0 400 400" style="transform:translateZ(' +
  depth +
  'px)">' +
  body +
  '</svg>';
const pair = (body) =>
  body + '<g transform="translate(400 0) scale(-1 1)">' + body + '</g>';
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const front =
  'M46 8H184Q197 8 198 22L201 62Q202 71 213 76L254 92Q267 97 267 110L270 292Q270 310 252 310H26Q9 310 10 293L15 147Q15 135 24 126L31 120L32 23Q32 8 46 8Z';
const passenger =
  'M43 40Q44 27 59 27H234Q249 27 250 42L270 292Q271 310 253 310H25Q8 310 10 293L15 107Q16 98 28 91L41 81Z';
const rear =
  'M78 220Q69 220 69 230L67 301Q67 311 79 311H321Q333 311 333 301L331 230Q331 220 322 220H241Q234 220 231 226L224 240Q222 245 215 245H185Q178 245 176 240L169 226Q166 220 159 220Z';
const cargo =
  'M59 81H341Q350 81 351 94L354 131Q354 136 362 137L379 141Q386 142 386 152V296Q386 311 372 311H28Q14 311 14 296V152Q14 142 21 141L38 137Q46 136 46 131L49 94Q50 81 59 81Z';

function textures(s) {
  const diamonds = (
    id,
    c,
    scale,
  ) => `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(${scale}) matrix(.5 .667 -.5 .667 0 0)">
 <rect width="12" height="12" fill="${c}"/>
 <path d="M1 1H11V11H1Z" fill="#000" opacity=".36"/>
 <path d="M1 1H11L9 3H3V9L1 11Z" fill="#000" opacity=".48"/>
 <path d="M1 11L3 9H9L11 11Z" fill="#fff" opacity=".16"/>
 <path d="M1 11H11V1" stroke="#fff" stroke-opacity=".33" stroke-width=".76" fill="none"/></pattern>`;
  return `<defs>${diamonds('eva', hex[s.base], 1)}${diamonds('boot', hex[s.bb], 1)}${diamonds('small', hex[s.base], 0.4)}${diamonds('tiny', hex[s.bb], 0.38)}
 ${gradient('light', 'ffffff31 ffffff03 00000028 ffffff08 00000060', 0.48, 1)}
 ${gradient('binding', 'ffffff78 ffffff08 00000023 00000060', 0.3, 1)}
 ${gradient('metal', '282b31 dadddf 62676c 141518 82878c e8eaec 454950', 1, 0.25)}
 <pattern id="weave" width="2.1" height="2.1" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V3" stroke="#0005" stroke-width=".8"/></pattern></defs>`;
}
function rug(d, id, col, w) {
  return `<g stroke-linejoin="round"><path d="${d}" transform="translate(0 2)" stroke="#050505" stroke-width="${w + 3}"/>
 <path d="${d}" fill="url(#${id})" stroke="#101114" stroke-width="${w + 2}"/>
 <path d="${d}" fill="url(#light)" stroke="${hex[col]}" stroke-width="${w}"/>
 <path d="${d}" fill="none" stroke="url(#binding)" stroke-width="${w}"/>
 <path d="${d}" fill="none" stroke="url(#weave)" stroke-width="${w}"/>
 <path d="${d}" fill="none" stroke="#0006" stroke-width="${w * 0.23}" />
 <path d="${d}" fill="none" stroke="#fff9" stroke-dasharray="${w * 0.46} ${w * 0.28}" stroke-width="${w * 0.12}"/></g>`;
}
function badge(s, i, x, y, k) {
  return s.logos.includes(i)
    ? `<g data-zone="${i}" transform="translate(${x} ${y}) scale(${k})"><rect x="-47" y="-10" width="94" height="22" rx="6" stroke="#000" stroke-width="3"/><rect x="-47" y="-11" width="94" height="22" rx="5" fill="#141517" stroke="url(#metal)" stroke-width="2"/><text text-anchor="middle" y="5" fill="#fafafa" font-weight="700" font-size="${s.make.length > 7 ? 10 : 14}" letter-spacing="1.2">${s.make.toUpperCase()}</text></g>`
    : '';
}
// Shared illustrative profiles, not workshop cutting patterns.
function profile(s) {
  const name = catalog[s.make][s.model][0];
  if (/^(Model [XY]|X[35]|Q5|Duster|Rav 4|Corolla Verso)/.test(name))
    return 'suv';
  if (name.startsWith('Golf')) return 'compact';
  return 'sedan';
}
function outline(s, i) {
  if (i) return passenger;
  switch (profile(s)) {
    case 'suv':
      return 'M36 8H216Q230 8 230 22V72L262 104Q270 112 270 123V292Q270 310 252 310H26Q10 310 10 294V120L22 98V22Q22 8 36 8Z';
    case 'compact':
      return 'M60 18H174Q190 18 193 35L200 72L244 99Q255 106 256 124L270 292Q270 310 252 310H26Q10 310 10 294L21 156Q22 143 37 128L45 33Q46 18 60 18Z';
    default:
      return front;
  }
}
function frontMat(s, i) {
  const fix = repeat(
    2,
    (j) =>
      `<g transform="translate(${j ? 229 : 51} 275)"><circle r="11" stroke="#111" stroke-width="2" fill="url(#metal)"/><circle r="8.5" fill="#151618"/><circle r="5" stroke="#444" fill="#080809"/></g>`,
  );
  return (
    rug(outline(s, i), 'eva', s.edge, 10) +
    fix +
    badge(s, i, 140, 275, 0.84) +
    (!i && s.pad
      ? `<g class="heel-pad" transform="translate(155 138) scale(${s.pad === 1 ? 0.55 : 0.48}) translate(-100 -48)">` +
        heel(s.pad, 'main') +
        '</g>'
      : '')
  );
}
function rearMat(s) {
  return (
    rug(rear, 'small', s.edge, 4.1) +
    badge(s, 2, 115, 282, 0.34) +
    badge(s, 3, 285, 282, 0.34)
  );
}
export function thumbnail(s) {
  return (
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(mats(s, 3, true))
  );
}
function mats(s, mode, flat = false) {
  const kit = mode === 3;
  let pieces = '',
    shadow = '';
  function place(transform, path, body) {
    pieces += `<g transform="${transform}">${body}</g>`;
    shadow += `<path transform="${transform}" d="${path}"/>`;
  }
  if (mode === 4) {
    place('translate(-80 -172) scale(1.4)', rear, rearMat(s));
  } else if (mode === 2) {
    place('', cargo, rug(cargo, 'boot', s.be, 11));
  } else if (!kit) {
    place('translate(25 2) scale(1.25)', outline(s, 0), frontMat(s, 0));
  } else {
    const packed = s.full && s.boot;
    const scale = packed ? 0.51 : 0.64;
    const y = packed ? 0 : s.full ? 26 : s.boot ? 9 : 91;
    for (const i of [0, 1]) {
      const x = i ? 208 : 192 - 280 * scale;
      place(
        `translate(${x} ${y}) scale(${scale})`,
        outline(s, i),
        frontMat(s, i),
      );
    }
    if (s.full) {
      place(
        packed
          ? 'translate(-4 -54) scale(1.02)'
          : 'translate(-66 -39) scale(1.33)',
        rear,
        rearMat(s),
      );
    }
    if (s.boot) {
      place(
        packed
          ? 'translate(104 244) scale(.48)'
          : 'translate(56 162) scale(.72)',
        cargo,
        rug(cargo, 'boot', s.be, 11),
      );
    }
  }
  if (flat)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 416 416">${textures(s)}${pieces}</svg>`;
  const depth = kit || mode === 4 ? 5 : 10;
  const stroke = mode === 4 ? 4.1 : kit ? 6 : 11;
  return (
    layer(
      -depth - 8,
      '<g style="filter:blur(11px)" transform="translate(-6 12)">' +
        shadow +
        '</g>',
    ) +
    repeat(depth, (i) =>
      layer(
        i - depth,
        '<g stroke="' +
          (i < 2 ? '#101012' : hex[mode === 2 ? s.be : s.edge]) +
          '" stroke-width="' +
          stroke +
          '">' +
          shadow +
          '</g><g stroke="#0009" stroke-width="' +
          stroke +
          '">' +
          shadow +
          '</g>',
      ),
    ) +
    layer(0, textures(s) + pieces)
  );
}

function interior(s) {
  const body = profile(s);
  const trimColor = {
    Tesla: '8594a5',
    BMW: '576c84',
    Audi: '92969a',
    Dacia: '827e74',
    Toyota: '796c68',
    Volkswagen: '697989',
  }[s.make];
  const shell =
    body === 'suv'
      ? 'M74 2Q200 -8 326 2Q364 6 367 65L370 381Q370 429 330 431H70Q30 429 30 381L33 65Q36 6 74 2Z'
      : body === 'compact'
        ? 'M112 1Q200 -9 288 1Q344 9 353 74L358 368Q358 411 313 420Q200 436 87 420Q42 411 42 368L47 74Q56 9 112 1Z'
        : 'M87 3Q200 -15 313 3Q348 9 355 68L363 346Q365 408 328 425Q200 451 72 425Q35 408 37 346L45 68Q52 9 87 3Z';
  const cabin =
    'M61 84Q61 34 107 29Q200 15 293 29Q339 34 339 84L346 367Q346 407 310 412Q200 424 90 412Q54 407 54 367Z';
  const wings = pair(`
    <path d="M47 86Q12 84 14 105Q15 109 22 107L43 103Z" fill="url(#chrome)" stroke="#101216" stroke-width="2"/>
    <path d="M17 104Q26 100 41 100" fill="none" stroke="#e9f4ff" stroke-width="1.2"/>
    <path d="M53 98L45 350" stroke="#12151a" stroke-width="6"/>
    <path d="M52 119L49 205M47 239L45 332" stroke="#c1c6cc" stroke-width="1.2"/>
    <path d="M54 209L47 211L46 228L54 230" fill="#14171c"/>
    <path d="M56 68Q60 20 112 13L145 10 101 24Z" fill="#16181a"/>
    <path d="M62 50Q74 24 118 16L91 26Z" fill="#ecf7ff"/>
    <path d="M72 39Q84 25 103 22" fill="none" stroke="#bce4ff" stroke-width="1.5"/>
    <path d="M53 381Q55 417 132 420" stroke="#420b13" stroke-width="7" fill="none"/>
    <path d="M54 385Q61 414 130 419" stroke="#fa3945" stroke-width="2.6" fill="none"/>
    <path d="M59 395Q69 410 96 413" stroke="#ffb5a5" stroke-width="1" fill="none"/>
  `);
  const trim = `<defs>${gradient('chrome', `1d232c ${trimColor} e3e7ed 5d6877 323943 252b32 191d24 363f4b ${trimColor} cdd5df 4b5361 14181d`, 1, 0.02)}
${gradient('reflection', 'ffffff45 ffffff03 080f1c74 ffffff26 00000080', 0.3, 1)}
${gradient('carpet', '06070a 222429 101113 1b1d22 060608')}
<pattern id="felt" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#ffffff0e"/></pattern></defs>`;
  const floor = `<path d="${shell}" fill="url(#chrome)" stroke="#a2aab5" stroke-width=".8"/><path d="${shell}" fill="url(#reflection)"/>${wings}
<path d="${cabin}" fill="url(#carpet)" stroke="#111215" stroke-width="6"/><path d="${cabin}" fill="url(#felt)" stroke="#646971" stroke-width="1"/>
${pair(`<path d="M64 82L58 373" stroke="#343942" stroke-width="4"/>
<path d="M62 91L60 193M59 237L57 341" stroke="#${trimColor}" stroke-width="1.2" stroke-linecap="round"/>`)}
<g transform="translate(61 48) scale(.398 .394)">${frontMat(s, 0)}</g><g transform="translate(228 48) scale(.398 .394)">${frontMat(s, 1)}</g>
${s.full ? rearMat(s) : '<path d="' + rear + '" stroke="#ffffff22" fill="none" stroke-dasharray="3 4"/>'}
${s.boot ? rug('M79 359H321Q330 360 328 368L317 396Q316 401 304 402Q200 414 96 402Q84 401 83 396L72 368Q70 360 79 359Z', 'tiny', s.be, 4) : '<path d="M82 363H318L309 398Q200 411 91 398Z" fill="url(#felt)" stroke="#393d43"/><path d="M175 400H225" stroke="#80858c" stroke-width="2"/>'}
<g style="filter:blur(6px)" fill="#000c">${pair('<rect x="57" y="177" width="120" height="42" rx="18"/>')}<rect x="61" y="317" width="278" height="38" rx="14"/><rect x="165" y="29" width="70" height="206" rx="16"/><path d="M60 26H340V71H60Z"/></g>`;
  // Fade the leading upholstery edge over the mats, preserving the seat backs.
  const leather = `<defs>
<linearGradient id="seatFade" x2="0" y2="1">
  <stop stop-color="white" stop-opacity=".24"/>
  <stop offset=".23" stop-color="white" stop-opacity=".2"/>
  <stop offset=".57" stop-color="white"/>
</linearGradient>
<mask id="seatCutaway" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#seatFade)"/></mask>
${gradient('nappa', '101113 30343b 555b64 24262c 131419 08090a 1c1e23 3c4047 606670 181a1f', 1, 0.08)}
${gradient('foam', '646c78 353c46 232830 14171d 090b0f 292f36')}
${gradient('glass', '39485b 151f2b 0b111a', 0.25, 1)}
${gradient('alloy', '26292e a2aab6 eceff6 676b74 30333a a0a5ae', 1, 0.24)}
<pattern id="pores" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".62" fill="#0009"/></pattern></defs>`;
  const seat = `<path d="M72 153Q73 142 89 143L149 143Q161 143 163 156L170 192Q171 209 154 211H77Q59 211 61 191Z" fill="url(#nappa)" stroke="#070809" stroke-width="2"/>
<rect x="85" y="144" width="61" height="57" rx="9" fill="url(#foam)"/><rect x="86" y="146" width="59" height="51" rx="9" fill="url(#pores)"/>
${repeat(4, (i) => '<path d="M90 ' + (153 + 8 * i) + 'q24 5 51 0" fill="none" stroke="#131416" stroke-width="1.4"/>')}
<path d="M81 148L76 188Q75 202 86 202H146Q158 202 156 187L151 148" stroke="#${trimColor}" stroke-width=".7" stroke-dasharray="2 2" fill="none"/>
<path d="M62 181Q115 190 169 181L170 203Q165 214 149 214H80Q62 214 62 202Z" fill="url(#foam)" stroke="#111"/>
<path d="M66 186Q115 193 165 186M66 207Q116 213 165 207" fill="none" stroke="#c8d0db" stroke-opacity=".48" stroke-dasharray="1.5 1.5" stroke-width=".65"/>
<rect x="162" y="176" width="5" height="9" rx="1" fill="#972723"/>`;
  const pedals = `<g fill="#191a1d" stroke="#96999d" stroke-width=".8">
    <rect x="105" y="71" width="20" height="10" rx="2"/>
    <rect x="136" y="69" width="9" height="16" rx="2"/>
    <path d="M108 74h14m-14 3h14M139 72v10m3-10v10" stroke="#66696e"/>
  </g>`;
  const desk = `<path d="M59 69Q53 14 200 17Q347 14 341 69L238 57L225 74H175L162 57Z" fill="url(#foam)" stroke="#060607" stroke-width="2"/>
<path d="M65 56Q200 36 335 56" stroke="url(#alloy)" stroke-width="1.6" fill="none"/>
<path d="M68 57Q200 38 332 57" fill="none" stroke="#${trimColor}" stroke-width="1"/>
${pair('<path d="M67 49L84 44M68 46L85 41M69 43L86 38" stroke="#06090d" stroke-width="1.7" stroke-linecap="round"/>')}
<rect x="177" y="61" width="46" height="171" rx="12" fill="url(#nappa)" stroke="#08090b" stroke-width="2"/>
<rect x="182" y="70" width="36" height="87" rx="9" fill="#121416" stroke="#696c72"/>
<rect x="187" y="76" width="26" height="15" rx="3" fill="url(#glass)" stroke="#454b53"/>
${repeat(2, (i) => `<g transform="translate(200 ${110 + i * 30})"><circle r="13" fill="#080a0d" stroke="url(#alloy)" stroke-width="1.5"/><circle r="9" stroke="#2a2e36" fill="#111419"/><path d="M-11 0h3M8 0h3M0 8v3" stroke="#444a53" stroke-width="2"/></g>`)}
<rect x="180" y="160" width="40" height="67" rx="9" fill="url(#foam)" stroke="#08090a"/><rect x="184" y="164" width="32" height="59" rx="6" stroke="#aaa" stroke-width=".5" stroke-dasharray="2 2" fill="none"/>
<rect x="173" y="38" width="54" height="32" rx="3" fill="url(#glass)" stroke="#858a92"/>
<path d="M178 44H194M178 48H188M178 52H193" stroke="#a2b3c9"/>
<path d="M200 45L220 61M211 41L223 50M201 62L221 44" stroke="#485767" stroke-width="1.2"/>
<path d="M201 59L212 49 221 51" stroke="#ffca55" stroke-width="1.4" fill="none"/>
<circle cx="212" cy="49" r="2" fill="#ffcc57"/>
<g mask="url(#seatCutaway)"><rect x="63" y="296" width="274" height="59" rx="17" fill="url(#nappa)" stroke="#0a0b0c" stroke-width="3"/>
${pair('<rect x="80" y="298" width="69" height="51" rx="9" fill="url(#foam)"/><rect x="81" y="299" width="67" height="49" rx="8" fill="url(#pores)"/><path d="M76 302V345H153V302" stroke="#888" stroke-dasharray="2 2" fill="none" stroke-width=".8"/>')}
<rect x="64" y="329" width="272" height="24" rx="10" fill="url(#foam)"/></g><g mask="url(#seatCutaway)" transform="translate(0 5)">${pair(seat)}</g>`;
  const head = pair(
    [195, 332]
      .map(
        (y) =>
          '<rect x="91" y="' +
          y +
          '" width="50" height="21" rx="8" fill="url(#foam)" stroke="#101113" stroke-width="2"/><rect x="94" y="' +
          (y + 2) +
          '" width="44" height="16" rx="6" stroke="#777" stroke-width=".6" stroke-dasharray="2 2" fill="none"/>',
      )
      .join(''),
  );
  const wheel = `<g transform="translate(115 49)">
    <circle r="24" stroke="url(#foam)" stroke-width="7" fill="none"/>
    <circle r="27" stroke="#bbc1cb" stroke-opacity=".6" stroke-width=".8" fill="none"/>
    <circle r="21.5" stroke="#9fa6b1" stroke-dasharray="1 1.5" stroke-width=".6" fill="none"/>
    <path d="M-23 -4H23L10 6 3 22H-3L-10 6Z" fill="url(#alloy)"/>
    <path d="M-22 -4H22L17 2H-17Z" fill="#15191e"/>
    <circle r="11" fill="url(#foam)" stroke="#0a0b0d"/>
    <path d="M-5 -2H5M-18 -1h4M14 -1h4" stroke="#c4cbd2"/>
  </g>`;
  return (
    layer(
      -22,
      '<path d="' +
        shell +
        '" transform="translate(-6 15)" style="filter:blur(14px)" fill="#000"/>',
    ) +
    repeat(7, (i) =>
      layer(
        -14 + i * 2,
        '<path d="' + shell + '" fill="#2b3036" stroke="#151619"/>',
      ),
    ) +
    layer(0, trim + textures(s) + floor + pedals) +
    layer(6, leather + desk) +
    layer(14, head + wheel)
  );
}
export function product(s, mode) {
  return mode === 0 ? interior(s) : mats(s, mode);
}
