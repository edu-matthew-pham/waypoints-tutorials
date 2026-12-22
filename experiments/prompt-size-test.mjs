// How long the prompt Create copies may be (after `npm run build`), in two parts that grow for different reasons:
// - the shared guide, the same in every prompt: over the limit usually means notes only some lessons need went in unlabelled;
// - this lesson's own part (subject notes, course design notes, the chosen board, the starter), for every teaching sequence
//   with every board and playground: over the limit usually means one board's notes are too long.
// The limits are the sizes on 22 Dec 2026 (59,600 and 47,500) plus a little room, so growth is noticed. They are not a
// limit of any AI tool: raise one when the extra notes are worth it, and say why here.
//   node experiments/prompt-size-test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { authoringPrompt } from '../dist/code/create/authoring-prompt.mjs';
import { LESSON_PROFILES, PLAYGROUND_REGISTRY } from '../tools/playground-registry.mjs';

const SHARED = 65000, OWN = 50000;
const read = (f) => JSON.parse(readFileSync('dist/code/create/' + f, 'utf8'));
const guidance = read('authoring-guidance.json'), boards = read('board-catalogue.json');
const n = (x) => x.toLocaleString('en-AU');

const own = [];
for (const profile of Object.keys(LESSON_PROFILES)) {
  const add = (playgroundId, board) => {
    const text = authoringPrompt({ title: 'A topic', subject: 'general', audience: '', goal: 'A goal', scope: 'lesson', boardCatalogue: boards, profile, playgroundId, board }, guidance);
    assert.ok(text.includes(guidance.common), 'the shared guide is in the prompt whole');
    own.push({ size: text.length - guidance.common.length, name: `${profile} with ${board?.id || playgroundId}` });
  };
  for (const board of boards) add(board.playground, board);
  for (const { id } of [...PLAYGROUND_REGISTRY, { id: 'none' }]) if (id !== 'board' && id !== 'science') add(id);
}
own.sort((a, b) => b.size - a.size);
const over = own.filter((o) => o.size > OWN), problems = [];
if (guidance.common.length > SHARED) problems.push(`The shared guide is ${n(guidance.common.length)} characters (limit ${n(SHARED)}). Label notes only some lessons need, or shorten: AUTHORING › 13, Keep the prompt relevant.`);
if (over.length) problems.push(`${over.length} prompts carry more than ${n(OWN)} characters of their own, the longest ${over.slice(0, 5).map((o) => `${o.name} (${n(o.size)})`).join(', ')}. Shorten that board's notes in AUTHORING.md.`);
assert.ok(!problems.length, '\n' + problems.join('\n'));
console.log(`Shared guide ${n(guidance.common.length)} of ${n(SHARED)}; longest lesson part ${n(own[0].size)} of ${n(OWN)} (${own[0].name}); ${own.length} prompts checked.`);
