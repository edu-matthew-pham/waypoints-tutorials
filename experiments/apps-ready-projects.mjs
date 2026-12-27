// Writes the App Builder projects (app.json regions) for the "On your own" lessons of App Builder apps
// (content/code/apps/reading-tracker/ and team-cards/). Each step's solution builds on the one before, so a change to
// a starter carries through. Run after editing: node experiments/apps-ready-projects.mjs  (then npm run check-appbuilder code/apps)
import { writeFileSync } from 'node:fs';

const DIR = new URL('../content/code/apps/', import.meta.url);
const clone = (x) => structuredClone(x);

const inst = (id, x, y, w, h, text = '', extra = {}) => ({ id, x, y, w, h, text, visible: true, vars: {}, ...extra });
const o = (name, kind, id, x, y, w, h, text = '', extra = {}) => ({ name, kind, instanceVars: [], instances: [inst(id, x, y, w, h, text, extra)] });
const ev = (id, conds, actions, children = [], extra = {}) => ({ id, else: false, conds, actions, children, ...extra });
const els = (id, actions) => ev(id, [], actions, [], { else: true });
const clicked = (target) => ({ type: 'onClicked', target });
const onStart = () => ({ type: 'onStart' });
const cmpVar = (v, op, value) => ({ type: 'compareVar', var: v, op, value });
const setText = (target, value) => ({ type: 'setText', target, value });
const setVar = (v, value) => ({ type: 'setVar', var: v, value });
const addTo = (v, value) => ({ type: 'addTo', var: v, value });
const goTo = (screen) => ({ type: 'goToScreen', screen });

// The student's own test (22 Dec 2026): sketched before Goal 1 (step 2), carried through the goals, runnable at the end (step 8).
// Lesson steps: 1 try it, 2 sketch, 3 to 7 the goals, 8 test your app. sol-step-7 is the finished app with the sketch still planned.
const withTests = (p, tests) => ({ ...clone(p), tests });

function write(slug, title, regions) {
  const names = Object.keys(regions);
  const body = [`// Projects for "${title}". Made by experiments/apps-ready-projects.mjs: edit that, not this file.`,
    `// One App Builder project per region, as JSON (playground-appbuilder/README.md). Regions: ${names.join(', ')}.`, ''];
  for (const [k, p] of Object.entries(regions)) body.push(`// region: ${k}`, JSON.stringify(p), '// endregion', '');
  writeFileSync(new URL(`${slug}/app.json`, DIR), body.join('\n'));
}

// ---------- 12. A reading tracker (level 2): every move from Apps that respond and Keep track ----------
{
  const objects = () => [
    o('Title', 'text', 'r0', 229, 20, 342, 36, 'Reading tracker'),
    o('PagesInput', 'input', 'r1', 229, 70, 160, 46),
    o('AddButton', 'button', 'r2', 401, 70, 170, 46, 'Add pages'),
    o('TotalText', 'text', 'r3', 229, 132, 342, 34, 'Pages: 0 of 100'),
    o('BarBack', 'shape', 'r4', 229, 178, 300, 24, '', { color: '#d5dae3' }),
    o('BarFill', 'shape', 'r5', 229, 178, 0, 24, '', { color: '#2f8fdd' }),
    o('Message', 'text', 'r6', 229, 216, 342, 32, ''),
    o('Cheer', 'sound', 'r7', 229, 260, 342, 52, '', { sound: 'win' }),
    o('ResetButton', 'button', 'r8', 229, 326, 165, 46, 'Reset'),
    o('ThemeButton', 'button', 'r9', 406, 326, 165, 46, '🌙 Dark'),
  ];
  const P = (variables, events) => ({ version: 2, name: 'Reading tracker', features: { level: 2 }, variables, screens: [{ id: 'main', name: 'Reading', objects: objects(), events }], device: 'web' });
  const vars = () => [{ name: 'pages', value: 0 }, { name: 'goal', value: 100 }];
  const add = () => ev('a', [clicked('AddButton')], [addTo('pages', 'int(PagesInput.text)')]);
  const tick = (bar) => ev('t', [{ type: 'everyTick' }], [setText('TotalText', '"Pages: {pages} of {goal}"'), ...(bar ? [{ type: 'setSize', target: 'BarFill', prop: 'w', value: 'min(pages / goal * 300, 300)' }] : [])]);
  const reset = () => ev('r', [clicked('ResetButton')], [setVar('pages', '0')]);
  const message = () => [ev('m', [cmpVar('pages', '≥', 'goal')], [setText('Message', '"Goal reached!"')]), els('me', [setText('Message', '"Keep going"')])];
  const cheer = () => ev('c', [cmpVar('pages', '≥', 'goal'), { type: 'triggerOnce' }], [{ type: 'playSound', target: 'Cheer' }]);
  const theme = () => ev('d', [clicked('ThemeButton')], [], [
    ev('d1', [cmpVar('dark', '=', 'false')], [setVar('dark', 'true'), { type: 'setBackground', value: '"#1c2333"' }, { type: 'setColour', target: 'Title', value: '"white"' }, { type: 'setText', target: 'ThemeButton', value: '"☀️ Light"' }]),
    els('d2', [setVar('dark', 'false'), { type: 'setBackground', value: '"white"' }, { type: 'setColour', target: 'Title', value: '"black"' }, { type: 'setText', target: 'ThemeButton', value: '"🌙 Dark"' }]),
  ]);
  const start = P([], []);
  const s2 = P(vars(), [add()]);
  const s3 = P(vars(), [add(), tick(false), reset()]);
  const s4 = P(vars(), [add(), tick(true), reset(), ...message()]);
  const s5 = P(vars(), [add(), tick(true), reset(), ...message(), cheer()]);
  const done = P([...vars(), { name: 'dark', value: false }], [add(), tick(true), reset(), ...message(), cheer(), theme()]);
  // Another route to Build 2: the total shown by the Add event itself (no Every tick), with Reset setting it too.
  const s3b = P(vars(), [ev('a', [clicked('AddButton')], [addTo('pages', 'int(PagesInput.text)'), setText('TotalText', '"Pages: {pages} of 100"')]),
    ev('r', [clicked('ResetButton')], [setVar('pages', '0'), setText('TotalText', '"Pages: 0 of 100"')])]);
  const sketch = 'Test: Reset clears the pages\nI read some pages, then press Reset. It should go back to 0.';
  const test = `${sketch}\n- Type "30" in PagesInput\n- Click AddButton\n- Click ResetButton\nExpect:\n- pages == 0\n- TotalText shows "Pages: 0 of 100"`;
  const k = (p) => withTests(p, sketch);
  write('reading-tracker', 'A reading tracker', { start, done, 'sol-step-2': k(start), 'sol-step-3': k(s2), 'sol-step-4': k(s3), 'other-step-4': k(s3b), 'sol-step-5': k(s4), 'sol-step-6': k(s5), 'sol-step-7': k(done), 'sol-step-8': withTests(done, test) });
}

// ---------- 13. Team cards (level 4): screens, copies, a function that gives back a value, All screens ----------
{
  const PLAYERS = [['Ari', 12, 4, 'star'], ['Bea', 5, 11, 'heart'], ['Cy', 8, 8, 'smile']];
  const player = (withVars) => ({
    name: 'Player', kind: 'image',
    instanceVars: withVars ? [{ name: 'name', value: '' }, { name: 'goals', value: 0 }, { name: 'assists', value: 0 }] : [],
    instances: PLAYERS.map(([n, g, a, img], i) => inst('p' + i, 235 + i * 115, 80, 100, 100, n, { image: img, vars: withVars ? { name: n, goals: g, assists: a } : {} })),
  });
  const home = (withVars) => ({ id: 'home', name: 'Home', objects: [
    o('Title', 'text', 'h0', 229, 20, 342, 36, 'Our team: click a player'), player(withVars),
    o('TeamButton', 'button', 'h1', 229, 220, 342, 48, 'My team'),
  ], events: [] });
  // Details and Team start empty; students add each object in the step that needs it.
  const details = (n) => ({ id: 'details', name: 'Details', objects: [
    ...(n >= 3 ? [o('NameText', 'text', 'd0', 229, 30, 342, 36, ''), o('StatsText', 'text', 'd1', 229, 76, 342, 30, '')] : []),
    ...(n >= 4 ? [o('RatingText', 'text', 'd2', 229, 116, 342, 30, '')] : []),
    ...(n >= 5 ? [o('AddButton', 'button', 'd3', 229, 170, 342, 48, 'Add to my team')] : []),
    ...(n >= 6 ? [o('HomeButton', 'button', 'd4', 229, 490, 342, 48, 'Home')] : []),
  ], events: [] });
  const team = (n) => ({ id: 'team', name: 'Team', objects: [
    ...(n >= 5 ? [o('Heading', 'text', 'm0', 229, 30, 342, 36, 'My team'), o('TeamList', 'list', 'm1', 229, 80, 342, 380, '', { source: 'team' })] : []),
    ...(n >= 6 ? [o('HomeButton', 'button', 'm2', 229, 490, 342, 48, 'Home')] : []),
  ], events: [] });
  const P = (variables, screens, extra = {}) => ({ version: 2, name: 'Team cards', features: { level: 4 }, variables, screens, device: 'web', ...extra });
  const carry = () => [{ name: 'playerName', value: '' }, { name: 'playerGoals', value: 0 }, { name: 'playerAssists', value: 0 }];
  const pick = () => ev('k', [clicked('Player')], [setVar('playerName', 'Player.name'), setVar('playerGoals', 'Player.goals'), setVar('playerAssists', 'Player.assists'), goTo('details')]);
  const show = (rating) => ev('s', [onStart()], [setText('NameText', 'playerName'), setText('StatsText', '"Goals: {playerGoals}   Assists: {playerAssists}"'), ...(rating ? [setText('RatingText', '"Rating: {Rating(playerGoals, playerAssists)}"')] : [])]);
  const ratingFn = () => [{ id: 'fr', name: 'Rating', params: ['goals', 'assists'], events: [ev('fr1', [], [{ type: 'setReturn', value: 'goals * 2 + assists' }])] }];
  const build = (n) => {
    const h = home(n >= 2), d = details(n), t = team(n);
    if (n >= 3) h.events.push(pick());
    if (n >= 3) d.events.push(show(n >= 4));
    const vars = n >= 3 ? carry() : [];
    if (n >= 5) {
      vars.push({ name: 'team', value: [] });
      h.events.push(ev('g', [clicked('TeamButton')], [goTo('team')]));
      d.events.push(ev('add', [clicked('AddButton')], [{ type: 'listAdd', list: 'team', value: 'playerName' }, goTo('team')]));
    }
    const extra = {};
    if (n >= 4) extra.functions = ratingFn();
    if (n >= 6) extra.allScreens = { events: [ev('ah', [clicked('HomeButton')], [goTo('home')])] };
    return P(vars, [h, d, t], extra);
  };
  // the starter: three screens, three copies of Player with no values yet, nothing on Details or Team
  const start = build(1);
  const sketch = "Test: Bea's card opens\nI click Bea. It should open Bea's card.";
  const test = `${sketch}\n- Click Player copy 1\nExpect:\n- The screen is Details\n- NameText shows "Bea"`;
  const k = (n) => withTests(build(n), sketch);
  write('team-cards', 'Team cards', { start, done: build(6), 'sol-step-2': k(1), 'sol-step-3': k(2), 'sol-step-4': k(3), 'sol-step-5': k(4), 'sol-step-6': k(5), 'sol-step-7': k(6), 'sol-step-8': withTests(build(6), test) });
}
