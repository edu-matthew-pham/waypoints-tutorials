// Writes the App Builder projects (app.json regions) for the Data apps course (content/code/data-apps/).
// Each lesson's projects are built here from small helpers, so a change to one starter carries through the solutions
// that follow it. Run after editing: node experiments/data-apps-projects.mjs  (then npm run check-appbuilder data-apps)
import { writeFileSync } from 'node:fs';

const DIR = new URL('../content/code/data-apps/', import.meta.url);
const clone = (x) => structuredClone(x);

// ---------- helpers ----------
const inst = (id, x, y, w, h, text = '', extra = {}) => ({ id, x, y, w, h, text, visible: true, vars: {}, ...extra });
const o = (name, kind, id, x, y, w, h, text = '', extra = {}) => ({ name, kind, instanceVars: [], instances: [inst(id, x, y, w, h, text, extra)] });
const ev = (id, conds, actions, children = [], extra = {}) => ({ id, else: false, conds, actions, children, ...extra });
const clicked = (target) => ({ type: 'onClicked', target });
const itemClicked = (target) => ({ type: 'onItemClicked', target });
const eachRow = (table) => ({ type: 'forEachRow', table });
const compare = (left, op, right) => ({ type: 'compareValues', left, op, right });
const setText = (target, value) => ({ type: 'setText', target, value });
const setVar = (v, value) => ({ type: 'setVar', var: v, value });
const addTo = (v, value) => ({ type: 'addTo', var: v, value });
const addRow = (table, values) => ({ type: 'tableAdd', table, values });
const removeRow = (table, index) => ({ type: 'tableRemove', table, index });
const clear = (table) => ({ type: 'tableClear', table });
const sort = (table, field, dir) => ({ type: 'tableSort', table, field, dir });
const listAdd = (list, value) => ({ type: 'listAdd', list, value });
const listRemoveAt = (list, index) => ({ type: 'listRemoveAt', list, index });
const table = (name, fields, rows, extra = {}) => ({ name, table: { fields: fields.map(([n, t, to]) => ({ name: n, type: t || 'text', ...(to ? { to } : {}) })) }, value: rows, ...extra });
const SONG = [['title'], ['artist'], ['length', 'number']];
const songs = (rows) => rows.map(([title, artist, length]) => ({ title, artist, length }));
const project = (name, level, variables, objects, events = [], screen = 'Home') =>
  ({ version: 2, name, device: 'web', features: { level }, variables, screens: [{ id: 'home', name: screen, objects, events }] });
const label = (name, id, x, y, text, w = 90) => o(name, 'text', id, x, y, w, 36, text);
const heading = (text, id = 'h1') => o('Title', 'text', id, 24, 16, 500, 40, text);

const FOUR = songs([['Blue Sky', 'Kai', 3], ['Arc', 'Mo', 5], ['Cove', 'Lu', 4], ['Nova', 'Kai', 2]]);
const SIX = songs([['Blue Sky', 'Kai', 3], ['Arc', 'Mo', 5], ['Cove', 'Lu', 4], ['Nova', 'Kai', 2], ['Tidal', 'Rae', 7], ['Lanterns', 'Mo', 3]]);

function write(slug, title, regions) {
  const names = Object.keys(regions);
  const body = [`// Projects for "${title}". Made by experiments/data-apps-projects.mjs: edit that, not this file.`,
    `// One App Builder project per region, as JSON (playground-appbuilder/README.md). Regions: ${names.join(', ')}.`, ''];
  for (const [k, p] of Object.entries(regions)) body.push(`// region: ${k}`, JSON.stringify(p), '// endregion', '');
  writeFileSync(new URL(`${slug}/app.json`, DIR), body.join('\n'));
}

// ---------- 1. Two lists that must agree (level 3) ----------
{
  const objects = [
    heading('My playlist'),
    label('TitleLabel', 'l1', 24, 70, 'Title'), o('TitleInput', 'input', 'i1', 110, 66, 200, 42),
    label('ArtistLabel', 'l2', 330, 70, 'Artist'), o('ArtistInput', 'input', 'i2', 410, 66, 200, 42),
    o('AddButton', 'button', 'b1', 630, 64, 140, 46, 'Add song'),
    o('Hint', 'text', 't1', 24, 124, 600, 30, 'Click a title to remove that song.'),
    o('TitleList', 'list', 'L1', 24, 162, 360, 300, '', { source: 'titles' }),
    o('ArtistList', 'list', 'L2', 400, 162, 360, 300, '', { source: 'artists' }),
  ];
  const vars = () => [{ name: 'titles', value: ['Blue Sky', 'Arc', 'Cove'] }, { name: 'artists', value: ['Kai', 'Mo', 'Lu'] }];
  const add = ev('e1', [clicked('AddButton')], [listAdd('titles', 'TitleInput.text'), listAdd('artists', 'ArtistInput.text')]);
  const remove = ev('e2', [itemClicked('TitleList')], [listRemoveAt('titles', 'TitleList.clickedIndex'), listRemoveAt('artists', 'TitleList.clickedIndex')]);
  const start = project('Two lists', 3, vars(), objects);
  const s2 = project('Two lists', 3, vars(), clone(objects), [clone(add)]);
  const s3 = project('Two lists', 3, vars(), clone(objects), [clone(add), clone(remove)]);
  // Modify: a third list, lengths
  const withLength = clone(objects);
  withLength.splice(5, 0, label('LengthLabel', 'l3', 24, 116, 'Minutes'), o('LengthInput', 'input', 'i3', 110, 112, 200, 42));
  withLength.find((x) => x.name === 'Hint').instances[0].y = 160;
  for (const n of ['TitleList', 'ArtistList']) { const i = withLength.find((x) => x.name === n).instances[0]; i.y = 200; i.h = 260; i.w = 240; }
  withLength.find((x) => x.name === 'ArtistList').instances[0].x = 280;
  withLength.push(o('LengthList', 'list', 'L3', 536, 200, 240, 260, ''));
  const built = project('Two lists', 3, vars(), withLength, [clone(add), clone(remove)]);
  const three = clone(built);
  three.variables.push({ name: 'lengths', value: [3, 5, 4] });
  three.screens[0].objects.find((x) => x.name === 'LengthList').instances[0].source = 'lengths';
  three.screens[0].events[0].actions.push(listAdd('lengths', 'int(LengthInput.text)'));
  three.screens[0].events[1].actions.push(listRemoveAt('lengths', 'TitleList.clickedIndex'));
  write('two-lists', 'Two lists that must agree', { try: s3, start, 'sol-step-2': s2, 'sol-step-3': s3, built, 'sol-lengths': three });
}

// ---------- shared playlist screen for lessons 2-4 ----------
const inputs = () => [
  heading('My playlist'),
  label('TitleLabel', 'l1', 24, 64, 'Title', 60), o('TitleInput', 'input', 'i1', 84, 60, 170, 42),
  label('ArtistLabel', 'l2', 268, 64, 'Artist', 60), o('ArtistInput', 'input', 'i2', 328, 60, 150, 42),
  label('LengthLabel', 'l3', 492, 64, 'Minutes', 70), o('LengthInput', 'input', 'i3', 566, 60, 70, 42),
  o('AddButton', 'button', 'b1', 650, 58, 130, 46, 'Add song'),
];
const songTable = (y = 120, h = 280, source = 'songs') => o('SongTable', 'table', 'T1', 24, y, 560, h, '', { source, columns: '' });
const addSong = (id = 'e1') => ev(id, [clicked('AddButton')], [addRow('songs', { title: 'TitleInput.text', artist: 'ArtistInput.text', length: 'int(LengthInput.text)' })]);

// ---------- 2. One table instead (level 4) ----------
{
  const objs = () => [...inputs(), songTable(), o('Hint', 'text', 't1', 24, 410, 560, 30, 'Click a song to remove it.')];
  const start = project('Playlist table', 4, [], objs().map((x) => (x.name === 'SongTable' ? { ...x, instances: [{ ...x.instances[0], source: '' }] } : x)));
  const tbl = () => table('songs', SONG, songs([['Blue Sky', 'Kai', 3], ['Arc', 'Mo', 5]]));
  const s2 = clone(start); s2.variables.push(tbl());
  const s3 = project('Playlist table', 4, [tbl()], objs());
  const s4 = project('Playlist table', 4, [tbl()], objs(), [addSong()]);
  const remove = ev('e2', [itemClicked('SongTable')], [removeRow('songs', 'SongTable.clickedIndex')]);
  const s5 = project('Playlist table', 4, [tbl()], objs(), [addSong(), remove]);
  // Modify: a genre field
  const g = clone(s5);
  const o2 = g.screens[0].objects;
  o2.splice(o2.findIndex((x) => x.name === 'AddButton'), 0, label('GenreLabel', 'l4', 24, 108, 'Genre', 60), o('GenreInput', 'input', 'i4', 84, 104, 170, 42));
  o2.find((x) => x.name === 'SongTable').instances[0].y = 160;
  o2.find((x) => x.name === 'Hint').instances[0].y = 450;
  const built = g;
  const genre = clone(built);
  genre.variables[0].table.fields.push({ name: 'genre', type: 'text' });
  for (const r of genre.variables[0].value) r.genre = '';
  genre.screens[0].events[0].actions[0].values.genre = 'GenreInput.text';
  write('one-table', 'One table instead', { try: s5, start, 'sol-step-2': s2, 'sol-step-3': s3, 'sol-step-4': s4, 'sol-step-5': s5, built, 'sol-genre': genre });
}

// ---------- 3. Records and fields (level 4) ----------
{
  const objs = () => [
    ...inputs(), songTable(120, 230),
    o('NowText', 'text', 't1', 24, 360, 560, 32, 'Click a song to play it'),
    o('TotalButton', 'button', 'b2', 600, 130, 180, 46, 'Total length'), o('TotalText', 'text', 't2', 600, 182, 180, 32, ''),
    o('LongestButton', 'button', 'b3', 600, 230, 180, 46, 'Longest song'), o('LongestText', 'text', 't3', 600, 282, 180, 50, ''),
  ];
  const vars = () => [table('songs', SONG, clone(FOUR)), { name: 'total', value: 0 }, { name: 'longest', value: '' }];
  const now = ev('e2', [itemClicked('SongTable')], [setText('NowText', '"Now playing: {SongTable.clickedItem.title} by {SongTable.clickedItem.artist}"')]);
  const total = ev('e3', [clicked('TotalButton')], [setVar('total', '0')], [
    ev('e3a', [eachRow('songs')], [addTo('total', 'row.length')]),
    ev('e3b', [], [setText('TotalText', '"Total: {total} min"')]),
  ]);
  const longest = ev('e4', [clicked('LongestButton')], [setVar('longest', 'songs[0]')], [
    ev('e4a', [eachRow('songs'), compare('row.length', '>', 'longest.length')], [setVar('longest', 'row')]),
    ev('e4b', [], [setText('LongestText', '"Longest: {longest.title}"')]),
  ]);
  const P = (events, extraVars = [], extraObjs = []) => project('Playlist records', 4, [...vars(), ...extraVars], [...objs(), ...extraObjs], events);
  const start = P([addSong()]);
  const s2 = P([addSong(), now]);
  const s3 = P([addSong(), now, total]);
  const s4 = P([addSong(), now, total, longest]);
  const built = P([addSong(), now, total, longest], [{ name: 'shortest', value: '' }],
    [o('ShortestButton', 'button', 'b4', 600, 340, 180, 46, 'Shortest song'), o('ShortestText', 'text', 't4', 600, 392, 180, 50, '')]);
  const avg = clone(built);
  avg.screens[0].events[2].children[1].actions[0].value = '"Total: {total} min, average {round(total / count(songs))}"';
  const shortest = clone(built);
  shortest.screens[0].events.push(ev('e5', [clicked('ShortestButton')], [setVar('shortest', 'songs[0]')], [
    ev('e5a', [eachRow('songs'), compare('row.length', '<', 'shortest.length')], [setVar('shortest', 'row')]),
    ev('e5b', [], [setText('ShortestText', '"Shortest: {shortest.title}"')]),
  ]));
  write('records-and-fields', 'Records and fields', { try: s4, start, 'sol-step-2': s2, 'sol-step-3': s3, 'sol-step-4': s4, built, 'sol-average': avg, 'sol-shortest': shortest });
}

// ---------- 4. Saving between visits (level 4) ----------
{
  const objs = () => [...inputs(), songTable(160, 280), o('WelcomeText', 'text', 't1', 24, 116, 560, 36, '')];
  const tbl = (remember) => table('songs', SONG, songs([['Blue Sky', 'Kai', 3]]), remember ? { remember: true } : {});
  const welcome = ev('e2', [{ type: 'onStart' }], [], [
    ev('e2a', [compare('count(songs)', '=', '0')], [setText('WelcomeText', '"Add your first song"')]),
    ev('e2b', [], [setText('WelcomeText', '"Welcome back. Songs saved: {count(songs)}"')], [], { else: true }),
  ]);
  const start = project('Saved playlist', 4, [tbl(false)], objs(), [addSong()]);
  const s2 = project('Saved playlist', 4, [tbl(true)], objs(), [addSong()]);
  const s3 = project('Saved playlist', 4, [tbl(true)], objs(), [addSong(), welcome]);
  const built = clone(s3);
  built.variables.push({ name: 'lastAdded', value: '' });
  const last = clone(built);
  last.variables[1].remember = true;
  last.screens[0].events[0].actions.push(setVar('lastAdded', 'TitleInput.text'));
  last.screens[0].events[1].children[1].actions[0].value = '"Welcome back. Songs saved: {count(songs)}. Last added: {lastAdded}"';
  write('saving', 'Saving between visits', { try: s3, start, 'sol-step-2': s2, 'sol-step-3': s3, built, 'sol-last-added': last });
}

// ---------- 5. Search, filter and sort (level 4) ----------
let searchBuilt; // the finished app, which "The playlist, your way" starts from
{
  const objs = () => [
    heading('Find a song'),
    o('SearchInput', 'input', 'i1', 24, 64, 260, 42), o('SearchButton', 'button', 'b1', 296, 62, 110, 46, 'Search'),
    o('ShortButton', 'button', 'b2', 418, 62, 160, 46, 'Short songs'),
    o('SortTitleButton', 'button', 'b3', 590, 62, 190, 46, 'Sort by title'),
    o('SortLengthButton', 'button', 'b4', 590, 114, 190, 46, 'Longest first'),
    label('AllLabel', 'l1', 24, 116, 'All songs', 200), o('SongTable', 'table', 'T1', 24, 150, 360, 300, '', { source: 'songs', columns: '' }),
    label('ResultsLabel', 'l2', 400, 170, 'Found', 180), o('ResultsTable', 'table', 'T2', 400, 204, 380, 246, '', { source: 'results', columns: '' }),
  ];
  const vars = () => [table('songs', SONG, clone(SIX)), table('results', SONG, [])];
  const sorts = [ev('e1', [clicked('SortTitleButton')], [sort('songs', 'title', 'up')]), ev('e2', [clicked('SortLengthButton')], [sort('songs', 'length', 'down')])];
  const copyRow = () => addRow('results', { title: 'row.title', artist: 'row.artist', length: 'row.length' });
  const search = ev('e3', [clicked('SearchButton')], [clear('results')], [
    ev('e3a', [eachRow('songs'), compare('contains(lower(row.title), lower(SearchInput.text))', '=', 'true')], [copyRow()]),
  ]);
  const short = ev('e4', [clicked('ShortButton')], [clear('results')], [
    ev('e4a', [eachRow('songs'), compare('row.length', '≤', '3')], [copyRow()]),
  ]);
  const P = (events, extraObjs = []) => project('Find a song', 4, vars(), [...objs(), ...extraObjs], events);
  const start = P([]);
  const s2 = P(clone(sorts));
  const s3 = P([...clone(sorts), clone(search)]);
  const s4 = P([...clone(sorts), clone(search), clone(short)]);
  const built = P([...clone(sorts), clone(search), clone(short)], [o('AllButton', 'button', 'b5', 400, 114, 178, 46, 'Show all')]);
  const artist = clone(built);
  artist.screens[0].events[2].children[0].conds[1].left = 'contains(lower("{row.title} {row.artist}"), lower(SearchInput.text))';
  const all = clone(built);
  all.screens[0].events.push(ev('e5', [clicked('AllButton')], [clear('results')], [ev('e5a', [eachRow('songs')], [copyRow()])]));
  // optional: a sound field per song, and clicking a song plays it (built-in sounds)
  const sound = clone(built);
  const SOUNDS = ['calm', 'upbeat', 'sleepy', 'beat', 'upbeat', 'calm'];
  sound.variables[0].table.fields.push({ name: 'sound', type: 'text' });
  sound.variables[0].value.forEach((r, i) => { r.sound = SOUNDS[i]; });
  sound.variables[1].table.fields.push({ name: 'sound', type: 'text' });
  sound.screens[0].objects.push(o('Music', 'sound', 's1', 24, 462, 360, 52, '', { sound: 'calm' }));
  for (const e of sound.screens[0].events) for (const c of e.children) for (const a of c.actions) if (a.type === 'tableAdd') a.values.sound = 'row.sound';
  const play = clone(sound);
  play.screens[0].events.push(ev('e6', [itemClicked('SongTable')], [{ type: 'setSoundNamed', target: 'Music', name: 'SongTable.clickedItem.sound' }, { type: 'playSound', target: 'Music' }]));
  searchBuilt = clone(built);
  write('search-filter-sort', 'Search, filter and sort', { try: s4, start, 'sol-step-2': s2, 'sol-step-3': s3, 'sol-step-4': s4, built, 'sol-artist': artist, 'sol-show-all': all, sound, 'sol-sound': play });
}

// ---------- 5b. On your own: the playlist, your way (level 4; after Search, before the challenge) ----------
// Checks only, no clips. Starts from Search, filter and sort's finished app, with the new objects named and placed.
{
  const base = clone(searchBuilt);
  base.name = 'Playlist, your way';
  base.screens[0].objects.push(
    o('WelcomeText', 'text', 'w1', 540, 22, 240, 30, ''),
    o('ArtistButton', 'button', 'b6', 590, 166, 190, 34, 'By artist'),
    o('CountButton', 'button', 'b7', 24, 462, 200, 44, 'Songs over 4 min'),
    o('CountText', 'text', 't3', 236, 468, 148, 32, ''),
    o('SummaryText', 'text', 't4', 400, 462, 380, 56, ''),
  );
  const step = (fn) => { const p = clone(base); fn(p); return p; };
  const ev0 = (p) => p.screens[0].events;
  const copyRow = () => addRow('results', { title: 'row.title', artist: 'row.artist', length: 'row.length' });
  const count = () => ev('c1', [clicked('CountButton')], [setVar('over', '0')], [
    ev('c1a', [eachRow('songs'), compare('row.length', '>', '4')], [addTo('over', '1')]),
    ev('c1b', [], [setText('CountText', '"Over 4 min: {over}"')]),
  ]);
  const artist = (n) => {
    const e = ev('a1', [clicked('ArtistButton')], [clear('results')], [ev('a1a', [eachRow('songs'), compare('lower(row.artist)', '=', 'lower(SearchInput.text)')], [copyRow()])]);
    if (n >= 4) {
      e.actions.push(setVar('minutes', '0'));
      e.children.push(ev('a1b', [eachRow('results')], [addTo('minutes', 'row.length')]));
    }
    if (n >= 5) {
      e.actions.push(setVar('best', '0'), setVar('bestTitle', '"none"'));
      e.children.push(ev('a1c', [eachRow('results'), compare('row.length', '>', 'best')], [setVar('best', 'row.length'), setVar('bestTitle', 'row.title')]));
    }
    if (n >= 4) e.children.push(ev('a1d', [], [setText('SummaryText', n >= 5 ? '"{count(results)} songs, {minutes} min. Longest: {bestTitle}"' : '"{count(results)} songs, {minutes} min"')]));
    if (n >= 6) e.actions.push(setVar('lastArtist', 'SearchInput.text'));
    return e;
  };
  const welcome = () => ev('w1', [{ type: 'onStart' }], [], [
    ev('w1a', [compare('lastArtist', '=', '""')], [setText('WelcomeText', '"Welcome!"')]),
    ev('w1b', [], [setText('WelcomeText', '"Last time: {lastArtist}"')], [], { else: true }),
  ]);
  const vars = (n) => [...(n >= 2 ? [{ name: 'over', value: 0 }] : []), ...(n >= 4 ? [{ name: 'minutes', value: 0 }] : []),
    ...(n >= 5 ? [{ name: 'best', value: 0 }, { name: 'bestTitle', value: '' }] : []), ...(n >= 6 ? [{ name: 'lastArtist', value: '', remember: true }] : [])];
  const build = (n) => step((p) => {
    p.variables.push(...vars(n));
    if (n >= 2) ev0(p).push(count());
    if (n >= 3) ev0(p).push(artist(n));
    if (n >= 6) ev0(p).push(welcome());
  });
  // another route to Goal 3: the minutes added up in the same loop that copies the rows
  const oneLoop = step((p) => {
    p.variables.push(...vars(3), { name: 'minutes', value: 0 });
    ev0(p).push(count());
    const e = artist(3); e.actions.push(setVar('minutes', '0')); e.children[0].actions.push(addTo('minutes', 'row.length'));
    e.children.push(ev('a1d', [], [setText('SummaryText', '"{count(results)} songs, {minutes} min"')]));
    ev0(p).push(e);
  });
  // The student's own test (22 Dec 2026): sketched before Goal 1 (step 2), carried through the goals (steps 3 to 7), runnable in step 8.
  const sketch = "Test: Only the new artist's songs\nI search for Mo, then Kai. It should only show Kai's songs.";
  const test = `${sketch}\n- Type "Mo" in SearchInput\n- Click ArtistButton\n- Type "Kai" in SearchInput\n- Click ArtistButton\nExpect:\n- count(results) == 2\n- count(filter(results, "artist", "Kai")) == 2`;
  const k = (p, tests = sketch) => ({ ...clone(p), tests });
  write('playlist-your-way', 'On your own: the playlist, your way', { start: build(1), done: build(6), 'sol-step-2': k(build(1)), 'sol-step-3': k(build(2)), 'sol-step-4': k(build(3)), 'sol-step-5': k(build(4)), 'other-step-5': k(oneLoop), 'sol-step-6': k(build(5)), 'sol-step-7': k(build(6)), 'sol-step-8': k(build(6), test) });
}

// ---------- 6. Challenge: your own data app (level 4) ----------
{
  const empty = project('My data app', 4, [], [o('Title', 'text', 'h1', 24, 16, 500, 40, 'My data app')]);
  // an example answer: a reading log (one table, remembered, add, search with For each)
  const books = table('books', [['title'], ['author'], ['pages', 'number']], [{ title: 'Holes', author: 'Louis Sachar', pages: 233 }, { title: 'The Hobbit', author: 'J. R. R. Tolkien', pages: 310 }], { remember: true });
  const results = table('found', [['title'], ['author'], ['pages', 'number']], []);
  const ex = project('Reading log', 4, [books, results], [
    o('Title', 'text', 'h1', 24, 16, 500, 40, 'My reading log'),
    o('TitleInput', 'input', 'i1', 24, 64, 200, 42), o('AuthorInput', 'input', 'i2', 236, 64, 180, 42), o('PagesInput', 'input', 'i3', 428, 64, 80, 42),
    o('AddButton', 'button', 'b1', 520, 62, 130, 46, 'Add book'),
    o('BookTable', 'table', 'T1', 24, 120, 420, 300, '', { source: 'books', columns: '' }),
    o('LongButton', 'button', 'b2', 460, 120, 200, 46, 'Books over 300 pages'),
    o('FoundTable', 'table', 'T2', 460, 176, 320, 244, '', { source: 'found', columns: '' }),
  ], [
    ev('e1', [clicked('AddButton')], [addRow('books', { title: 'TitleInput.text', author: 'AuthorInput.text', pages: 'int(PagesInput.text)' }), sort('books', 'title', 'up')]),
    ev('e2', [clicked('LongButton')], [clear('found')], [ev('e2a', [eachRow('books'), compare('row.pages', '>', '300')], [addRow('found', { title: 'row.title', author: 'row.author', pages: 'row.pages' })])]),
  ]);
  write('your-own-data-app', 'Challenge: your own data app', { start: empty, example: ex });
}

// ---------- 7. Two tables that link (level 4, optional) ----------
{
  const lists = () => table('playlists', [['name']], [{ name: 'Study' }, { name: 'Gym' }, { name: 'Chill' }]);
  const allSongs = () => table('songs', [['title'], ['artist'], ['playlist', 'link', 'playlists']], [
    { title: 'Blue Sky', artist: 'Kai', playlist: 'Study' }, { title: 'Arc', artist: 'Mo', playlist: 'Gym' },
    { title: 'Cove', artist: 'Lu', playlist: 'Chill' }, { title: 'Nova', artist: 'Kai', playlist: 'Study' },
    { title: 'Tidal', artist: 'Rae', playlist: 'Gym' }, { title: 'Lanterns', artist: 'Mo', playlist: 'Study' }]);
  const shown = () => table('shown', [['title'], ['artist'], ['playlist']], []);
  const objs = () => [
    heading('Playlists'),
    o('PlaylistTable', 'table', 'T1', 24, 70, 200, 200, '', { source: 'playlists', columns: '' }),
    o('Heading', 'text', 't1', 250, 70, 520, 36, 'Click a playlist'),
    o('ShownTable', 'table', 'T2', 250, 112, 520, 260, '', { source: 'shown', columns: 'title, artist' }),
    o('AllLabel', 'text', 'l1', 24, 290, 200, 30, 'Every song is in the songs table.'),
  ];
  const vars = () => [lists(), allSongs(), shown(), { name: 'chosen', value: '' }];
  const pick = ev('e1', [itemClicked('PlaylistTable')], [setVar('chosen', 'PlaylistTable.clickedItem.name'), clear('shown')], [
    ev('e1a', [eachRow('songs'), compare('row.playlist', '=', 'chosen')], [addRow('shown', { title: 'row.title', artist: 'row.artist', playlist: 'row.playlist' })]),
    ev('e1b', [], [setText('Heading', '"{chosen} ({count(shown)} songs)"')]),
  ]);
  const P = (events, extraObjs = []) => project('Linked playlists', 4, vars(), [...objs(), ...extraObjs], events);
  const start = P([]);
  const s2 = P([(() => { const e = clone(pick); e.children = [e.children[0]]; return e; })()]);
  const s3 = P([clone(pick)]);
  const addObjs = [o('TitleInput', 'input', 'i1', 250, 390, 200, 42), o('ArtistInput', 'input', 'i2', 462, 390, 150, 42), o('AddButton', 'button', 'b1', 624, 388, 146, 46, 'Add to playlist')];
  const built = P([clone(pick)], addObjs);
  const add = clone(built);
  add.screens[0].events.push(ev('e2', [clicked('AddButton')], [addRow('songs', { title: 'TitleInput.text', artist: 'ArtistInput.text', playlist: 'chosen' })]));
  write('linked-tables', 'Two tables that link', { try: s3, start, 'sol-step-2': s2, 'sol-step-3': s3, built, 'sol-add': add });
}
console.log('written');

// ---------- 4b. A journal with drawings (level 4; after Saving, before Search) ----------
// Starts from App Builder apps › Draw how you showed it (its done region), so the two courses stay in step.
{
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../content/code/apps/draw-journal/app.json', import.meta.url), 'utf8');
  const done = JSON.parse(src.match(/\/\/ region: done\n(.*)\n\/\/ endregion/)[1]);
  const scr = (p, id) => p.screens.find((s) => s.id === id);
  const evById = (p, sid, id) => scr(p, sid).events.find((e) => e.id === id);
  const start = clone(done);
  start.name = 'Values journal (table)';
  start.features = { level: 4 };
  // Build 1: a table entries (value, note, drawing as a picture field), no rows yet
  const s2 = clone(start);
  s2.variables.push(table('entries', [['value'], ['note'], ['drawing', 'picture']], []));
  // Build 2: Add also adds a row (the old list and lastDrawing still work)
  const s3 = clone(s2);
  evById(s3, 'describe', 'jd2').actions.splice(2, 0, addRow('entries', { value: 'chosen', note: 'NoteInput.text', drawing: 'Drawing.picture' }));
  // Build 3: the journal shows the table; clicking a row shows its drawing big
  const s4 = clone(s3);
  const jo = scr(s4, 'journal');
  jo.objects = jo.objects.filter((x) => x.name !== 'List');
  jo.objects.splice(2, 0, o('EntriesTable', 'table', 'jt1', 229, 110, 342, 210, '', { source: 'entries', columns: '' }));
  const jStart = evById(s4, 'journal', 'jj1');
  jStart.actions = [setText('Count', '"Entries: {count(entries)}"')];
  jo.events.push(ev('jj3', [itemClicked('EntriesTable')], [{ type: 'setImageFrom', target: 'LastImage', value: 'EntriesTable.clickedItem.drawing' }]));
  // Build 4 (built): remembered, and the old list and lastDrawing tidied away
  const built = clone(s4);
  built.variables = built.variables.filter((v) => v.name !== 'journal' && v.name !== 'lastDrawing');
  built.variables.find((v) => v.name === 'entries').remember = true;
  const add = evById(built, 'describe', 'jd2');
  add.actions = add.actions.filter((a) => a.type !== 'listAdd' && !(a.type === 'setVar' && a.var === 'lastDrawing'));
  // Nib: the drawing field left as text (shown in the find-the-slip question, not a starter)
  write('journal-drawings', 'A journal with drawings', { try: built, start, 'sol-step-2': s2, 'sol-step-3': s3, 'sol-step-4': s4, 'sol-step-5': built, built });
}

// ---------- 9. Build around a simulation (level 4; optional, App Builder 1.13's Embed) ----------
// A ready-made pendulum page (simulation/pendulum.html, the same page as App Builder's Pendulum lab sample) sits in an
// Embed; it sends period and length and listens for gravity. Students build the app around it with events.
{
  const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('simulation/pendulum.html', DIR), 'utf8');
  const page = { name: 'pendulum', data: 'data:text/html;charset=utf-8;base64,' + Buffer.from(html).toString('base64') };
  const planets = [['Earth', 9.8], ['Moon', 1.6], ['Mars', 3.7]];
  const objects = () => [
    o('Title', 'text', 'p0', 20, 12, 760, 32, 'Pendulum lab: what changes the period?'),
    o('Sim', 'embed', 'p1', 20, 52, 460, 300, 'A pendulum: drag Length to change it', { page: 'pendulum', sends: 'period, length', listens: 'gravity' }),
    { name: 'Planet', kind: 'button', instanceVars: [{ name: 'g', value: 0 }], instances: planets.map(([n, g], i) => inst('p2' + i, 500, 52 + i * 48, 130, 40, n, { vars: { g } })) },
    o('GravityText', 'text', 'p3', 500, 200, 280, 26, 'Gravity: 9.8 m/s²'),
    o('PeriodText', 'text', 'p4', 500, 230, 280, 26, 'Period: '),
    o('RecordButton', 'button', 'p5', 500, 270, 160, 44, 'Record reading'),
    o('ReadingsView', 'table', 'p6', 20, 368, 460, 210, '', { source: 'readings', columns: '' }),
    o('Question', 'text', 'p7', 500, 368, 280, 140, 'Record two lengths on Earth, then the same lengths on the Moon. What makes the period longer? What doesn’t change it?'),
  ];
  const vars = () => [{ name: 'gravity', value: 9.8 }, table('readings', [['length', 'number'], ['gravity', 'number'], ['period', 'number']], [])];
  const P = (events) => ({ ...project('Pendulum lab', 4, vars(), objects(), events, 'Lab'), pages: [clone(page)] });
  const period = ev('s1', [{ type: 'onEmbedSends', target: 'Sim', message: 'period' }], [setText('PeriodText', '"Period: {Sim.period} s"')]);
  const planet = ev('s2', [clicked('Planet')], [setVar('gravity', 'Planet.g'), { type: 'sendToEmbed', target: 'Sim', message: 'gravity', value: 'gravity' }, setText('GravityText', '"Gravity: {gravity} m/s²"')]);
  const record = ev('s3', [clicked('RecordButton')], [addRow('readings', { length: 'Sim.length', gravity: 'gravity', period: 'Sim.period' })]);
  const built = P([clone(period), clone(planet), clone(record)]);
  // Make it yours: a Clear button that empties the readings
  const mine = clone(built);
  mine.screens[0].objects.push(o('ClearButton', 'button', 'p8', 670, 270, 110, 44, 'Clear'));
  const clearSol = clone(mine);
  clearSol.screens[0].events.push(ev('s4', [clicked('ClearButton')], [clear('readings')]));
  write('simulation', 'Build around a simulation', { try: built, start: P([]), 'sol-step-2': P([clone(period)]), 'sol-step-3': P([clone(period), clone(planet)]), 'sol-step-4': built, built, mine, 'sol-clear': clearSol });
}
