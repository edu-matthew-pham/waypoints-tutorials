// Lands (22 Dec 2026, Project doc claude/world-view-and-trails-plan.md): a light illustrated layer for pathways.
// A pathway in a subject's index.md may carry `land: { name, scene, props }`; students then see it as a place on the
// world view (the subject page's trailheads), with the real name underneath; teacher view shows the real name first
// and "Students see: <name>". Pathways without land: look as before.
// Art: flat SVG, coloured only by the --wl-* variables below (a light and a dark set), drawn into the right-hand part
// (x 240 to 480) of a 480 x 300 box, shown as a panel on the right of the tile, so the text on the left stays on a plain background. Every drawing is decoration (aria-hidden):
// the words on the tile say everything the art shows.

const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-46l18 30h-36z" fill="var(--wl-tree)"/><path d="M0-30l22 36h-44z" fill="var(--wl-tree2)"/><rect x="-3" y="6" width="6" height="10" fill="var(--wl-trunk)"/></g>`;
const CODE = 'font-family="ui-monospace,Menlo,Consolas,monospace" font-weight="700"';
const waves = (x, y, n) => `<path d="M${x} ${y}${' q10-6 20 0t20 0'.repeat(n)}" fill="none" stroke="var(--wl-sea2)" stroke-width="2.5" stroke-linecap="round"/>`;
const SANS = 'font-family="system-ui,sans-serif" font-weight="700"';
const frac = (x,y,a,b)=>`<g ${SANS} font-size="15" text-anchor="middle" fill="var(--wl-device)"><text x="${x}" y="${y-3}">${a}</text><text x="${x}" y="${y+15}">${b}</text></g><path d="M${x-8} ${y+1}h16" stroke="var(--wl-device)" stroke-width="2"/>`;

// Props: one small thing per land that says what the pathway makes. With six or more lands the tiles are narrow and tall:
// only about x 303 to 417 of the drawing shows, so keep those props within 57 of x 360.
export const PROPS = {
  // A browser window as a beach hut, on stilts.
  hut: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-4 0l42-20 42 20z" fill="var(--wl-roof)"/><rect x="0" y="0" width="76" height="56" rx="4" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="2.5"/><path d="M0 12h76" stroke="var(--wl-device)" stroke-width="2.5"/><circle cx="8" cy="6" r="2" fill="var(--wl-roof)"/><circle cx="15" cy="6" r="2" fill="var(--wl-sand2)"/><circle cx="22" cy="6" r="2" fill="var(--wl-tree)"/>` +
    // a nod to the first page students build: a <h1> heading, a list and a picture
    `<text x="7" y="25" font-size="9" ${CODE} fill="var(--wl-roof)">&lt;h1&gt;</text><g fill="var(--wl-line)"><circle cx="10" cy="34" r="2"/><circle cx="10" cy="42" r="2"/><circle cx="10" cy="50" r="2"/><rect x="15" y="32" width="28" height="4" rx="2"/><rect x="15" y="40" width="24" height="4" rx="2"/><rect x="15" y="48" width="26" height="4" rx="2"/></g><circle cx="60" cy="41" r="9" fill="none" stroke="var(--wl-device)" stroke-width="2"/><path d="M60 36l4 3-1.5 5h-5L56 39z" fill="var(--wl-device)"/><path d="M12 56v16M64 56v16" stroke="var(--wl-wood)" stroke-width="4"/></g>`,
  // A turtle on the sand.
  turtle: (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="24" ry="15" fill="var(--wl-tree2)"/><path d="M-12-6l12-6 12 6-4 10h-16z" fill="var(--wl-tree)"/><circle cx="29" cy="-3" r="7" fill="var(--wl-tree)"/><circle cx="31" cy="-5" r="1.6" fill="var(--wl-device)"/><ellipse cx="-14" cy="13" rx="6" ry="3.5" fill="var(--wl-tree)"/><ellipse cx="14" cy="13" rx="6" ry="3.5" fill="var(--wl-tree)"/><path d="M-24 2l-8 4" stroke="var(--wl-tree)" stroke-width="4" stroke-linecap="round"/></g>`,
  // A boat whose sail is an app screen.
  // A boat whose sail is an app screen: a nod to the tracker apps (a count, a button, a progress bar).
  boat: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-46 0h92l-14 20h-64z" fill="var(--wl-roof)"/><path d="M0 0v-82" stroke="var(--wl-wood)" stroke-width="4"/><rect x="4" y="-80" width="48" height="72" rx="8" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="2.5"/>` +
    `<text x="28" y="-60" text-anchor="middle" font-size="11" font-weight="700" font-family="system-ui,sans-serif" fill="var(--wl-device)">8 of 8</text><rect x="11" y="-50" width="34" height="11" rx="4" fill="var(--wl-btn)"/><rect x="18" y="-46" width="20" height="3" rx="1.5" fill="var(--wl-white)"/><rect x="11" y="-31" width="34" height="5" rx="2.5" fill="var(--wl-line)"/><rect x="11" y="-31" width="34" height="5" rx="2.5" fill="var(--wl-sea2)"/><path d="M26 -19l4 4 8-8" fill="none" stroke="var(--wl-tree2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  // A micro:bit: a 5 x 5 grid of lights showing a heart (the first forever loop) and two buttons.
  microbit: (x, y) => {
    const on = new Set(['1,0', '3,0', '0,1', '1,1', '2,1', '3,1', '4,1', '0,2', '1,2', '2,2', '3,2', '4,2', '1,3', '2,3', '3,3', '2,4']);  // a heart
    let leds = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) leds += `<rect x="${-14 + c * 7}" y="${-14 + r * 7}" width="4" height="4" fill="${on.has(`${c},${r}`) ? 'var(--wl-led)' : 'var(--wl-ledoff)'}"/>`;
    return `<g transform="translate(${x} ${y})"><rect x="-34" y="-24" width="68" height="48" rx="6" fill="var(--wl-device)"/>${leds}<circle cx="-24" cy="0" r="4.5" fill="var(--wl-white)"/><circle cx="24" cy="0" r="4.5" fill="var(--wl-white)"/><g fill="var(--wl-sand2)"><circle cx="-22" cy="20" r="2.5"/><circle cx="0" cy="20" r="2.5"/><circle cx="22" cy="20" r="2.5"/></g></g>`;
  },
  // A tent and a campfire (Base Camp: Before Year 7 in every subject).
  tent: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0-50l-46 50h92z" fill="var(--wl-roof)"/><path d="M0-50l-14 50h28z" fill="var(--wl-tile)"/><path d="M0-50l3-8" stroke="var(--wl-wood)" stroke-width="3"/><g transform="translate(66 -4)"><path d="M-12 6l24-8M-12-2l24 8" stroke="var(--wl-wood)" stroke-width="4" stroke-linecap="round"/><path d="M0-22c8 8 8 14 0 18-8-4-8-10 0-18z" fill="var(--wl-sand2)"/><path d="M0-12c4 4 4 7 0 9-4-2-4-5 0-9z" fill="var(--wl-roof)"/></g></g>`,
  // Particle Peaks (Chemistry): a particle box on legs: a packed solid below, loose gas particles above.
  particles: (x, y) => {
    const dot = (cx, cy, c) => `<circle cx="${cx}" cy="${cy}" r="5.4" fill="var(--wl-${c})"/>`;
    let solid = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) solid += dot(-42 + c * 12, -65 - r * 11, 'roof');
    const gas = [[-30, -96], [2, -92], [33, -100], [-12, -114], [20, -120], [-42, -120]].map(([a, b]) => dot(a, b, 'tree2')).join('');
    return `<g transform="translate(${x} ${y})"><path d="M-40-55v55M40-55v55" stroke="var(--wl-wood)" stroke-width="5"/><rect x="-54" y="-132" width="108" height="78" rx="5" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="3"/>${solid}${gas}</g>`;
  },
  // Living Woods (Biology): a plant cell under a hand lens (wall, large vacuole, nucleus, chloroplasts).
  cell: (x, y) => `<g transform="translate(${x} ${y})"><path d="M36 2l34 40" stroke="var(--wl-wood)" stroke-width="11" stroke-linecap="round"/><circle cx="0" cy="-30" r="50" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="5"/><path d="M-30-56h54l10 14v30l-10 14h-54l-8-14v-30z" fill="var(--wl-grass)" stroke="var(--wl-tree2)" stroke-width="5" stroke-linejoin="round"/><path d="M-6-48h26l6 9v20l-8 10h-24q-8-20 0-39z" fill="var(--wl-sea)" stroke="var(--wl-sea2)" stroke-width="1.5"/><circle cx="-20" cy="-30" r="8.5" fill="var(--wl-roof)"/><g fill="var(--wl-tree2)"><ellipse cx="-22" cy="-49" rx="7" ry="3.8"/><ellipse cx="-22" cy="-11" rx="7" ry="3.8"/><ellipse cx="6" cy="-7" rx="7" ry="3.8"/></g></g>`,
  // Force Falls (Physics): a crate with a big push one way and a smaller friction arrow the other.
  forces: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-17" y="-34" width="34" height="34" rx="3" fill="var(--wl-sand2)" stroke="var(--wl-wood)" stroke-width="3"/><path d="M-17-34l34 34M17-34l-34 34" stroke="var(--wl-wood)" stroke-width="2"/><path d="M19-17h30" stroke="var(--wl-roof)" stroke-width="6"/><path d="M60-17l-13-9v18z" fill="var(--wl-roof)"/><path d="M-19-17h-9" stroke="var(--wl-tree2)" stroke-width="6"/><path d="M-39-17l13-9v18z" fill="var(--wl-tree2)"/></g>`,
  // Orbit Island (Earth and space): the moon's phases in order as seen from Australia (a waxing moon is lit on the
  // left, as on the sky board), over a telescope.
  phases: (x, y) => {
    const lit = ['M0-13A13 13 0 0 0 0 13A7 13 0 0 1 0-13', 'M0-13A13 13 0 0 0 0 13Z', 'M0-13A13 13 0 0 0 0 13A13 13 0 0 0 0-13', 'M0-13A13 13 0 0 1 0 13Z', 'M0-13A13 13 0 0 1 0 13A7 13 0 0 0 0-13'];
    const moons = [[-86, -54], [-46, -78], [0, -87], [46, -78], [86, -54]].map(([a, b], i) => `<g transform="translate(${a} ${b})"><circle r="14.5" fill="var(--wl-device)"/><path d="${lit[i]}" fill="var(--wl-sand2)"/></g>`).join('');
    return `<g transform="translate(${x} ${y})">${moons}<path d="M-14 14l14-32 14 32M0-18v32" stroke="var(--wl-wood)" stroke-width="4" stroke-linecap="round" fill="none"/><g transform="translate(0 -22) rotate(-32)"><rect x="-22" y="-7" width="42" height="14" rx="3" fill="var(--wl-roof)"/><rect x="18" y="-9" width="9" height="18" rx="2" fill="var(--wl-device)"/><rect x="-29" y="-4" width="8" height="8" fill="var(--wl-device)"/></g></g>`;
  },
  // A game controller.
  controller: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-30-12h60a14 14 0 0 1 12 18l-5 12a9 9 0 0 1-15 2l-7-8h-30l-7 8a9 9 0 0 1-15-2l-5-12a14 14 0 0 1 12-18z" fill="var(--wl-device)"/><path d="M-20-4v12M-26 2h12" stroke="var(--wl-white)" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="-2" r="3.5" fill="var(--wl-led)"/><circle cx="26" cy="5" r="3.5" fill="var(--wl-tree)"/></g>`,
  // Maths, Number Port: a boat with 3 of 4 equal crates full (the fraction bars) and its sign.
  cargo: (x, y) => `<g transform="translate(${x - 12} ${y}) scale(.8)"><path d="M-68 0h136l-16 24h-104z" fill="var(--wl-roof)"/><path d="M-50-30v-52" stroke="var(--wl-wood)" stroke-width="4"/>`+
  `<rect x="-66" y="-92" width="34" height="42" rx="5" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="2.5"/>${frac(-49,-72,3,4)}`+
  [0,1,2,3].map(i=>`<rect x="${-58+i*29}" y="-30" width="29" height="30" fill="${i<3?'var(--wl-sand2)':'var(--wl-white)'}" stroke="var(--wl-device)" stroke-width="2.5"/>`).join('')+`</g>`,
  // Algebra Heights: the graph of y = 2x + 1 with its first four pairs (Year 7, Plotting a rule).
  graph: (x, y) => {const X=v=>-30+v*19,Y=v=>-22-v*9.5;return `<g transform="translate(${x - 10} ${y})"><path d="M-30 0v32M30 0v32" stroke="var(--wl-wood)" stroke-width="4"/><rect x="-46" y="-104" width="92" height="112" rx="5" fill="var(--wl-white)" stroke="var(--wl-wood)" stroke-width="2.5"/>`+
  `<path d="${[1,2,3].map(v=>`M${X(v)} -96v74`).join('')}${[2,4,6].map(v=>`M-30 ${Y(v)}h68`).join('')}" stroke="var(--wl-line)" stroke-width="1.5"/><path d="M-30-98v76h70" fill="none" stroke="var(--wl-device)" stroke-width="2.5"/>`+
  `<path d="M${X(0)} ${Y(1)}L${X(3)} ${Y(7)}" stroke="var(--wl-roof)" stroke-width="3"/>${[0,1,2,3].map(v=>`<circle cx="${X(v)}" cy="${Y(2*v+1)}" r="4" fill="var(--wl-roof)"/>`).join('')}`+
  `<text x="0" y="-4" text-anchor="middle" font-size="13" ${SANS} fill="var(--wl-device)">y = 2x + 1</text></g>`},
  // Measure Mesa: a protractor reading 70 degrees, in front of a mesa.
  protractor: (x, y) => {const r=66,p=(a,q)=>[(-q*Math.cos(a*Math.PI/180)),(-q*Math.sin(a*Math.PI/180))].map(v=>v.toFixed(1));let t='';for(let a=10;a<180;a+=10){const l=a%30?7:12;t+=`M${p(a,r)}L${p(a,r-l)}`}
  const e=p(110,r+16),m=p(110,26);return `<g transform="translate(${x - 14} ${y + 16}) scale(.74)"><path d="M-62-62l14-70h92l14 70z" fill="var(--wl-roof)"/><path d="M-48-132h92l3 13h-98z" fill="var(--wl-sand2)"/>`+
  `<path d="M-${r} 0a${r} ${r} 0 0 1 ${2*r} 0z" fill="var(--wl-white)" stroke="var(--wl-device)" stroke-width="2.5"/><path d="${t}" stroke="var(--wl-device)" stroke-width="1.6"/>`+
  `<path d="M${r+16} 0H0L${e}" fill="none" stroke="var(--wl-roof)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 0A26 26 0 0 0 ${m}" fill="none" stroke="var(--wl-roof)" stroke-width="2.5"/><text x="21" y="-27" font-size="14" ${SANS} fill="var(--wl-device)">70°</text></g>`},
  // Shape Shores: a triangle on one isle, its reflection on the other, the mirror line between (one prop for both isles).
  mirror: (x, y) => `<g transform="translate(${x + 52} ${y}) scale(.92)"><path d="M0-96v90" stroke="var(--wl-roof)" stroke-width="3" stroke-dasharray="7 5"/><path d="M-16 0h-42l42-52z" fill="var(--wl-roof)" stroke="var(--wl-white)" stroke-width="2"/><path d="M16 0h42l-42-52z" fill="var(--wl-sand2)" stroke="var(--wl-white)" stroke-width="2"/></g>`,
  // Data Delta: a dot plot of counts, 0 to 3.
  dotplot: (x, y) => `<g transform="translate(${x + 40} ${y + 22})"><path d="M-28 0v34M28 0v34" stroke="var(--wl-wood)" stroke-width="4"/><rect x="-46" y="-86" width="92" height="94" rx="5" fill="var(--wl-white)" stroke="var(--wl-wood)" stroke-width="2.5"/><path d="M-38-14h76" stroke="var(--wl-device)" stroke-width="2.5"/>`+
  [2,4,3,1].map((n,i)=>Array.from({length:n},(_,k)=>`<circle cx="${-27+i*18}" cy="${-23-k*15}" r="5.5" fill="var(--wl-roof)"/>`).join('')+`<text x="${-27+i*18}" y="0" text-anchor="middle" font-size="11" ${SANS} fill="var(--wl-device)">${i}</text>`).join('')+`</g>`,
  // Chance Cove: two dice.
  dice: (x, y) => {const d=(cx,cy,r,ps,f,c)=>`<g transform="translate(${cx} ${cy}) rotate(${r})"><rect x="-24" y="-24" width="48" height="48" rx="9" fill="${f}" stroke="var(--wl-device)" stroke-width="2.5"/>${ps.map(([a,b])=>`<circle cx="${a*12}" cy="${b*12}" r="4.6" fill="${c}"/>`).join('')}</g>`;
  return `<g transform="translate(${x + 30} ${y + 40})"><ellipse cx="-4" cy="44" rx="58" ry="20" fill="var(--wl-sand)"/>`+d(-10,-28,-12,[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],'var(--wl-white)','var(--wl-device)')+d(4,30,14,[[-1,-1],[1,1]],'var(--wl-roof)','var(--wl-white)')+`</g>`},
};

// Small signs: a nod to the language of each land, big enough to read. Code is real, short and the land's own.
export const SIGNS = {
  // Python's Landing: the turtle's first command.
  forward: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0v30" stroke="var(--wl-wood)" stroke-width="4"/><rect x="-40" y="-20" width="80" height="22" rx="4" fill="var(--wl-white)" stroke="var(--wl-wood)" stroke-width="2.5"/><text x="0" y="-5" text-anchor="middle" font-size="11" ${CODE} fill="var(--wl-device)">forward(50)</text></g>`,
  // Maker's Isle: two MakeCode blocks in their own colours (a forever loop round a show icon).
  blocks: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0v24" stroke="var(--wl-wood)" stroke-width="4"/><rect x="-38" y="-46" width="76" height="48" rx="4" fill="var(--wl-white)" stroke="var(--wl-wood)" stroke-width="2.5"/><g transform="translate(7 0)"><path d="M-32-40h50v12h-40v12h40v10h-50z" fill="#1e90ff"/><text x="-28" y="-31" font-size="8" font-weight="700" font-family="system-ui,sans-serif" fill="#fff">forever</text><rect x="-22" y="-28" width="38" height="12" rx="2" fill="#00a4a6"/><text x="-18" y="-19" font-size="8" font-weight="700" font-family="system-ui,sans-serif" fill="#fff">show ♥</text></g></g>`,
};

// Scenes: the landscape behind a land, in the right part of a 480 x 300 box. props are drawn where the scene says.
export const SCENES = {
  // Coast: sand curving into the sea, two trees, the prop on the beach.
  coast: (props) => `<path d="M480 0v300H250c30-40 60-60 70-110s-10-110 40-190z" fill="var(--wl-sea)"/>${waves(390, 250, 3)}${waves(410, 278, 2)}` +
    `<path d="M240 300c26-46 52-70 62-112s0-102 40-188h-104z" fill="var(--wl-sand)"/><path d="M240 0h80c-34 70-22 120-36 160s-34 70-44 140z" fill="var(--wl-grass)"/>` +
    tree(282, 70) + tree(258, 120, .8) + (props[0] ? PROPS[props[0]](330, 150) : ''),
  // Forest: a wooded hill running down to a landing stage, the prop by the water.
  forest: (props) => `<path d="M480 210v90H250c40-30 80-40 130-60s70-30 100-30z" fill="var(--wl-sea)"/>${waves(400, 268, 3)}` +
    `<path d="M260 0h220v210c-30 0-60 10-100 30s-80 28-120 60c-8-80-20-150 0-300z" fill="var(--wl-grass)"/><path d="M330 0h150v120c-50 10-100 0-150-30z" fill="var(--wl-hill)"/>` +
    tree(350, 60) + tree(400, 50, 1.1) + tree(450, 70) + tree(320, 120, .9) + tree(440, 140, .9) + tree(300, 175, .75) +
    `<path d="M392 262l46-16" stroke="var(--wl-wood)" stroke-width="7" stroke-linecap="round"/>` + (props[0] === 'turtle' ? SIGNS.forward(300, 228) : '') + (props[0] ? PROPS[props[0]](370, 214) : ''),
  // Harbour: a pier over the water, a hill behind, the boat moored at the pier.
  harbour: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sea)"/><path d="M300 0h180v80c-40 20-100 24-180 0z" fill="var(--wl-hill)"/><path d="M240 0h80c-10 30-30 50-80 60z" fill="var(--wl-grass)"/>` +
    waves(300, 140, 4) + waves(270, 280, 5) + `<path d="M250 196h86" stroke="var(--wl-wood)" stroke-width="8"/><path d="M264 196v34M298 196v34M330 196v34" stroke="var(--wl-wood)" stroke-width="4"/>` +
    tree(440, 52, .8) + (props[0] ? PROPS[props[0]](372, 240) : ''),
  // Mountains: peaks with snow, foothills below; the prop on the grass.
  mountains: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sky)"/><path d="M240 210l60-120 50 80 50-130 80 140v120H240z" fill="var(--wl-hill)"/><path d="M300 90l-16 32 16-8 14 10zM400 40l-20 42 20-10 18 14z" fill="var(--wl-white)"/>` +
    `<path d="M240 230c60-30 140-40 240-20v90H240z" fill="var(--wl-grass)"/>` + tree(262, 250, .7) + (props[0] ? PROPS[props[0]](370, 250) : ''),
  // River: a river winding down through grass, trees on its banks; the prop on the near bank.
  river: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-grass)"/><path d="M420 0c-40 60 30 90-30 150s-120 80-80 150h60c-30-60 50-80 90-140s-10-100 30-160z" fill="var(--wl-sea)"/>` +
    waves(370, 200, 1) + tree(450, 70) + tree(300, 60, .9) + tree(460, 240, .8) + (props[0] ? PROPS[props[0]](320, 190) : ''),
  // Falls: a waterfall over a wooded cliff into a pool; the prop on the near bank.
  falls: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sky)"/><path d="M240 76c70-14 160-14 240 0v160H240z" fill="var(--wl-hill)"/><path d="M240 76c70-14 160-14 240 0v18c-80-14-170-14-240 0z" fill="var(--wl-grass)"/>` +
    tree(258, 58, .9) + tree(388, 50) + tree(430, 54, .8) + tree(464, 58, .9) + `<path d="M240 214h240v86H240z" fill="var(--wl-sea)"/><path d="M290 66h50l6 156h-62z" fill="var(--wl-sea)"/>` +
    `<path d="M300 78v46M315 70v70M330 82v40M298 142v52M314 158v42M333 140v56" stroke="var(--wl-sea2)" stroke-width="3" stroke-linecap="round"/><g fill="var(--wl-white)"><circle cx="286" cy="220" r="9"/><circle cx="302" cy="224" r="11"/><circle cx="322" cy="225" r="12"/><circle cx="342" cy="220" r="9"/></g>` +
    waves(256, 262, 3) + `<path d="M480 176h-94q-22 0-18 22c4 26 34 34 112 40z" fill="var(--wl-grass)"/>` + (props[0] ? PROPS[props[0]](412, 180) : ''),
  // Plains: rolling bands of field, a few trees; the prop in the middle field.
  plains: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sky)"/><path d="M240 110c60-20 160-30 240-10v200H240z" fill="var(--wl-hill)"/><path d="M240 170c80-30 170-20 240 0v130H240z" fill="var(--wl-grass)"/>` +
    `<path d="M240 240c80-20 170-10 240 10v50H240z" fill="var(--wl-sand)"/>` + tree(270, 140, .7) + tree(455, 120, .7) + (props[0] ? PROPS[props[0]](370, 220) : ''),
  // Sky: a small island under an open sky with a sun and a ringed planet; the prop on the island.
  sky: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sky)"/><circle cx="440" cy="50" r="22" fill="var(--wl-sand2)"/><g transform="translate(300 60)"><circle r="14" fill="var(--wl-sea2)"/><ellipse rx="26" ry="6" fill="none" stroke="var(--wl-wood)" stroke-width="2.5" transform="rotate(-18)"/></g>` +
    `<g fill="var(--wl-sand2)"><circle cx="370" cy="30" r="2.5"/><circle cx="400" cy="100" r="2"/><circle cx="270" cy="120" r="2"/></g><path d="M240 250h240v50H240z" fill="var(--wl-sea)"/>${waves(260, 280, 2)}` +
    `<path d="M280 252c10-40 40-60 80-60s70 20 80 60z" fill="var(--wl-grass)"/>` + (props[0] ? PROPS[props[0]](360, 220) : ''),
  // Camp: a clearing ringed by trees (Base Camp); the tent and fire in the middle, inside the strip phones show.
  camp: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-grass)"/><ellipse cx="360" cy="172" rx="100" ry="40" fill="var(--wl-sand)"/>` +
    tree(270, 90) + tree(320, 60, .9) + tree(420, 70) + tree(464, 250, .9) + tree(268, 262, .8) + (props[0] ? PROPS[props[0]](340, 180) : ''),
  // Twin isles: two small islands joined by a bridge, a prop on each (Maker's Isle: devices and games, with its MakeCode
  // blocks sign; Shape Shores: one prop across both).
  isles: (props) => `<path d="M240 0h240v300H240z" fill="var(--wl-sea)"/>${waves(260, 40, 3)}${waves(380, 280, 3)}` +
    `<path d="M256 220c0-60 30-104 74-104s70 40 70 104z" fill="var(--wl-grass)"/><path d="M372 200c0-50 22-90 58-90s50 34 50 90z" fill="var(--wl-hill)"/>` +
    `<path d="M382 186q-12-26-24 0" fill="none" stroke="var(--wl-wood)" stroke-width="4"/><path d="M356 188h32" stroke="var(--wl-wood)" stroke-width="3"/>` +
    `<path d="M256 220h144" stroke="var(--wl-sand)" stroke-width="10" stroke-linecap="round"/><path d="M372 200h108" stroke="var(--wl-sand)" stroke-width="10"/>` +
    tree(296, 150, .7) + (props[0] === 'microbit' ? SIGNS.blocks(345, 118) : '') + (props[0] ? PROPS[props[0]](310, 182) : '') + (props[1] ? PROPS[props[1]](420, 166) : ''),
};

// Fog over the art only (never over the words): shown when the land has not been visited (.wl-fog).
const FOG = `<g class="wl-fogart" fill="var(--wl-fog)" opacity=".82"><circle cx="290" cy="50" r="64"/><circle cx="420" cy="60" r="74"/><circle cx="340" cy="150" r="70"/><circle cx="450" cy="190" r="70"/><circle cx="280" cy="240" r="62"/><circle cx="390" cy="280" r="64"/></g>`;

// Stop icons on a land's trail map (shown by site/trail.js's classes): camp = done, flag = in progress or you are
// here, stamp = the student marked it "I've done this", signpost = a link to another pathway. Beside the lesson-count dot, never instead of the words.
export const STOP_ICONS = {
  camp: `<svg class="tic-camp" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2 21h20z" fill="var(--wl-tree2)"/><path d="M12 11l-4.5 10h9z" fill="var(--wl-tile)"/><path d="M12 3l1.6-2" stroke="var(--wl-wood)" stroke-width="2"/></svg>`,
  flag: `<svg class="tic-flag" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2v21" stroke="var(--wl-wood)" stroke-width="2.5" stroke-linecap="round"/><path d="M6 3h13l-3.5 4.5L19 12H6z" fill="var(--accent)"/></svg>`,
  // The student's own "I've done this" stamp (site/trail.js, wp-stamps): a passport-style stamp with a tick.
  stamp: `<svg class="tic-stamp" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="var(--wl-tile)" stroke="var(--wl-sig)" stroke-width="2" stroke-dasharray="3 2"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="var(--wl-sig)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sign: `<svg class="tic-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6v17" stroke="var(--wl-wood)" stroke-width="2.5"/><path d="M3 4h15l4 3.5-4 3.5H3z" fill="var(--wl-wood)"/></svg>`,
};

// Small decorations for the empty cells of a land's trail map: they fill gaps, never sit under a stop.
const DECO = {
  tree: `<svg viewBox="-24 -52 48 72" aria-hidden="true">${tree(0, 0)}</svg>`,
  waves: `<svg viewBox="0 -10 64 20" aria-hidden="true"><path d="M2 0q8-6 16 0t16 0 16 0" fill="none" stroke="var(--wl-sea2)" stroke-width="3" stroke-linecap="round"/></svg>`,
};
export function landDeco(land, i) {
  const kinds = { coast: ['tree', 'waves'], forest: ['tree', 'tree', 'waves'], harbour: ['waves', 'tree', 'waves'], isles: ['waves'] }[land.scene] || ['tree'];
  return DECO[kinds[i % kinds.length]];
}

// Worlds (22 Dec 2026, Matthew): each subject with lands has its own palette and one signature colour, used in the
// subject tab, the land tiles' borders and their "Explore" links. `world: code | maths | science` in the subject's
// index.md. The tab sits once beside the subject's heading and the pathway heading (and on each tile where subjects
// mix, later). Signature colours keep 4.5:1 for the tab's text and the links in light and dark.
const ICON = {
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  maths: '<path d="M3 18L18 3l3 3L6 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 14l2 2M10 11l1.5 1.5M13 8l2 2M16 5l1.5 1.5" stroke="currentColor" stroke-width="1.6"/>',
  science: '<g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
};
export const WORLDS = {
  code: { name: 'Code', light: '--wl-sig:#1b6f8c', dark: '--wl-sig:#62b6d4' },
  maths: { name: 'Maths',
    light: '--wl-sig:#b04a22;--wl-sea:#bfe2dc;--wl-sea2:#86c3ba;--wl-sand:#f3e2c2;--wl-sand2:#e0a43a;--wl-grass:#f0d6a8;--wl-hill:#dba57c;--wl-tree:#9bb67e;--wl-tree2:#6f9659;--wl-roof:#c4552d;--wl-tile:#fcf4e8;--wl-sky:#f8eddc;--wl-fog:#f1e6d2',
    dark: '--wl-sig:#e58a5f;--wl-sea:#1f3d3a;--wl-sea2:#3f7a72;--wl-sand:#4e4230;--wl-grass:#4a3c28;--wl-hill:#6b4430;--wl-tree:#6f8a55;--wl-tree2:#526b40;--wl-roof:#d0683f;--wl-tile:#231d15;--wl-sky:#2a2218' },
  science: { name: 'Science',
    light: '--wl-sig:#7b56c4;--wl-sea:#cde3f0;--wl-sea2:#8fb3d9;--wl-sand:#e6e0f2;--wl-sand2:#d9b53c;--wl-grass:#cfe8df;--wl-hill:#bfc8ea;--wl-tree:#6fb3a2;--wl-tree2:#3f8c86;--wl-roof:#7b56c4;--wl-tile:#f1f3fb;--wl-sky:#e7eaf8;--wl-fog:#e4e6f0',
    dark: '--wl-sig:#ab8cf0;--wl-sea:#1d3046;--wl-sea2:#41658f;--wl-sand:#352f47;--wl-grass:#203a35;--wl-hill:#33395e;--wl-tree:#4f8f80;--wl-tree2:#3a7069;--wl-roof:#9a7ae0;--wl-tile:#171a28;--wl-sky:#1a1d30' },
};
/** The page's world: its palette as CSS (after LANDS_CSS), or '' for none. Throws on an unknown world. */
export function worldCss(world, where = '') {
  if (!world) return '';
  const w = WORLDS[world];
  if (!w) throw new Error(`${where}world "${world}" is not one of ${Object.keys(WORLDS).join(', ')}`);
  return `:root{${w.light}}@media(prefers-color-scheme:dark){:root{${w.dark}}}`;
}
/** The subject tab: the world's icon and name on its signature colour. Decoration beside a heading that says it too. */
export function subjectTab(world) {
  const w = WORLDS[world];
  return w ? `<span class="wl-tab" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON[world]}</svg>${w.name}</span>` : '';
}

/** The land of a pathway, checked: { name, scene, props } or null. Throws on a scene or prop that has no drawing. */
export function landOf(pw, where = '') {
  const l = pw && pw.land;
  if (!l) return null;
  const props = Array.isArray(l.props) ? l.props : l.props ? [l.props] : [];
  if (!l.name || !SCENES[l.scene]) throw new Error(`${where}pathway ${pw.id}: land needs a name and a scene (${Object.keys(SCENES).join(', ')})`);
  for (const p of props) if (!PROPS[p]) throw new Error(`${where}pathway ${pw.id}: land prop "${p}" has no drawing (${Object.keys(PROPS).join(', ')})`);
  return { name: String(l.name), scene: l.scene, props };
}

// Phones: the tile's scene is a strip half as tall as it is wide (240 x 120 of the 240 x 300 drawing). Each scene says
// where the strip starts, so the prop is in view rather than whatever is in the middle; a tall prop can say its own.
const PHONE_Y = { coast: 122, forest: 146, harbour: 146, isles: 88, mountains: 142, river: 118, plains: 128, sky: 118, falls: 100, camp: 104,
  particles: 112, cell: 106 };

/** The scene of a land as one SVG, with its fog layer. A wide box (the trail card) passes a viewBox nearer the props. */
export function landSvg(land, cls = 'wl-scene', viewBox = '240 0 240 300') {
  return `<svg class="${cls}" style="--wl-y:${PHONE_Y[land.props[0]] ?? PHONE_Y[land.scene] ?? 90}" viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${SCENES[land.scene](land.props)}${FOG}</svg>`;
}

export const LANDS_CSS = `
:root{--wl-sea:#cfe3ec;--wl-sea2:#9fc3d6;--wl-sand:#efe3c4;--wl-sand2:#d9b65c;--wl-grass:#cfe3c3;--wl-hill:#b5d1a8;--wl-tree:#86b694;--wl-tree2:#5e9a70;--wl-trunk:#8a6b4a;--wl-wood:#9c7a55;--wl-roof:#b0603a;--wl-white:#fff;--wl-device:#3e4a57;--wl-line:#d8dde2;--wl-led:#e0483a;--wl-ledoff:#4a5560;--wl-fog:#ebe7dc;--wl-btn:#2f6fd6;--wl-sky:#e4eff3;--wl-sig:#2f6b4f;--wl-tile:#f1f6ef}
@media(prefers-color-scheme:dark){:root{--wl-sea:#1d3946;--wl-sea2:#3b6a80;--wl-sand:#4d4533;--wl-sand2:#a88a3c;--wl-grass:#263d2b;--wl-hill:#31502f;--wl-tree:#5b8f69;--wl-tree2:#3f6e4c;--wl-trunk:#6b5138;--wl-wood:#7d6245;--wl-roof:#8e4a2b;--wl-white:#dde3e8;--wl-device:#0e1318;--wl-line:#9aa6b2;--wl-led:#ff6a55;--wl-ledoff:#3a444e;--wl-fog:#262b31;--wl-btn:#4f8ff0;--wl-sky:#17262f;--wl-sig:#7fc79f;--wl-tile:#18221d}}
.wpt-lands{grid-template-columns:repeat(auto-fit,minmax(420px,1fr))}.wpt-lands.wl-many{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}.wl-many .wpt-land h2{font-size:1.35rem}
.wpt-land{position:relative;overflow:hidden;min-height:280px;padding:0;background:var(--wl-tile);border-radius:28px 40px 30px 44px;border:2px solid color-mix(in srgb,var(--wl-sig) 55%,var(--line))}
.wpt-land .wpt-go{color:var(--wl-sig)}
.wl-tab{display:inline-flex;align-items:center;gap:7px;vertical-align:middle;height:30px;padding:0 13px 0 10px;margin-right:12px;border-radius:99px;background:var(--wl-sig);color:#fff;font-size:13px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;line-height:1}
.wl-tab svg{width:18px;height:18px}
@media(prefers-color-scheme:dark){.wl-tab{color:#111}}
@media print{.wl-tab{background:none;color:inherit;border:1px solid currentColor}}
.wpt-land:hover{border-color:var(--accent)}
.wl-scene{position:absolute;top:0;right:0;width:44%;height:100%;pointer-events:none}
.wl-fogart{display:none}.wl-fog .wl-fogart{display:inline}
.wpt-land.wl-fog{border-style:dashed;border-color:color-mix(in srgb,var(--muted) 55%,var(--line))}
.wl-body{position:relative;z-index:1;display:flex;flex-direction:column;gap:6px;max-width:56%;padding:20px 22px;min-height:100%;box-sizing:border-box}
.wpt-land h2{margin:0;font-size:1.55rem;line-height:1.15}
.wl-real{font-size:14px;font-weight:700;color:var(--muted);margin-top:-2px}
.wpt-land .wpt-sum{font-size:14.5px}
.wpt-land .wpt-pic{background:var(--card);border:1px solid var(--line);padding:6px}.wpt-land .wpt-thumb{max-height:84px;width:auto}
.wl-status{font-size:14px;font-weight:700;color:var(--ink)}.wl-status[hidden]{display:none}
.wpt-land .wpt-prog{font-size:13.5px}
.wl-landname{display:block;font-size:13px;font-weight:600;color:var(--muted)}
@media(max-width:640px){.wpt-lands{grid-template-columns:1fr}.wpt-land{min-height:0}.wl-scene{position:static;display:block;flex:none;width:100%;height:auto;aspect-ratio:4/5;margin:calc(var(--wl-y)/-240*100%) 0 calc((var(--wl-y) - 180)/240*100%)}.wl-body{max-width:none;min-height:0;padding:14px 18px 18px;background:var(--wl-tile)}}
@media print{.wl-scene{display:none}.wl-body{max-width:none}}

/* A land's trail map (pathway page): the scene in the card, decorations in empty cells, stop icons, fog. */
.tland .tcard{position:relative;overflow:hidden;padding-right:calc(30% + 16px)}
.tland .tct,.tland .tgo{position:relative;z-index:1}
.wl-cardscene{position:absolute;top:0;right:0;width:30%;height:100%;pointer-events:none}
.tland .tmap{--zf:color-mix(in srgb,var(--wl-grass) 45%,var(--bg));--ze:color-mix(in srgb,var(--wl-sea) 40%,var(--bg))}
.wl-deco{grid-column:var(--dc);grid-row:var(--dr);align-self:center;justify-self:center;width:44px;height:44px;opacity:.75;pointer-events:none;z-index:0}
.wl-deco svg{width:100%;height:100%}
.tic{position:absolute;top:-14px;right:-16px;width:24px;height:24px;pointer-events:none}
.tic svg{display:none;width:24px;height:24px}
.is-done .tic-camp,.is-going .tic-flag,.is-here .tic-flag,.is-portal .tic-sign{display:block}
.is-here.is-done .tic-camp{display:none}
.is-stamped .tic-stamp{display:block}.is-stamped:not(.is-here) .tic-flag{display:none}.is-here.is-stamped .tic-stamp,.is-done .tic-stamp{display:none}
.tme{flex:1 0 100%;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:2px;position:relative;z-index:1}
.tme button{font:inherit;font-size:14px;font-weight:700;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:99px;border:2px dashed color-mix(in srgb,var(--wl-sig) 70%,var(--line));background:var(--card);color:var(--ink);cursor:pointer}
.tme button[aria-pressed=true]{border-style:solid;background:color-mix(in srgb,var(--wl-sig) 14%,var(--card))}
.tme button svg{width:20px;height:20px}.tme button:focus-visible,.tme a:focus-visible{outline:3px solid var(--investigate);outline-offset:3px}
.tme a{font-size:14px;font-weight:600;color:var(--accent)}.tme small{font-size:13px;color:var(--muted)}
.tland .is-fog::before{content:'';position:absolute;z-index:-1;inset:-6px -12px;border-radius:40px;pointer-events:none;filter:blur(5px);
background:radial-gradient(closest-side,var(--wl-fog) 70%,transparent),radial-gradient(circle at 25% 40%,var(--wl-fog) 0 34%,transparent 36%),radial-gradient(circle at 75% 55%,var(--wl-fog) 0 38%,transparent 40%);opacity:.95}
.tland .is-fog .tdot{border-style:dashed;border-color:color-mix(in srgb,var(--muted) 75%,transparent);background:var(--wl-fog)}
.wl-landh small{font-size:.5em;font-weight:600;color:var(--muted);margin-left:8px;white-space:nowrap}
@media(max-width:640px){.tland .tcard{padding-right:20px}.wl-cardscene{position:static;order:-1;flex:1 0 100%;width:calc(100% + 40px);height:90px;margin:-16px -20px 0}.wl-deco{display:none}.tland .is-fog::before{inset:-4px -6px}}
@media print{.wl-cardscene,.wl-deco,.tic{display:none}}
`;
