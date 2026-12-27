// Writes the App Builder projects (app.json regions) for App features › Who goes first?
// (content/code/apps-features/who-goes-first/) from event text, read by App Builder's own reader. Each solution is the one
// before with a few lines changed, so an edit to the starter carries through.
//   node experiments/who-goes-first-projects.mjs   (then npm run check-appbuilder code/apps-features)
// It reads App Builder from a waypoints-tools clone beside this repo; set APP_BUILDER to use another copy.
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const APP = resolve(process.env.APP_BUILDER || resolve(ROOT, '../waypoints-tools/app-builder'));
const load = (file) => import(pathToFileURL(resolve(APP, 'src/core', file)).href);
const { readEventText } = await load('event-text-read.js');

function parse(text, label) {
  const result = readEventText(text);
  if (result.errors.length) {
    throw new Error(`${label}:\n` + result.errors.map((e) => `  line ${e.line}: ${e.message} (${e.text})`).join('\n'));
  }
  return result.project;
}

// Change one piece of the text, and stop if it isn't there exactly once.
function change(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`Expected this once: ${from}`);
  return text.replace(from, () => to);
}

// The screen, the list and Reset's event are given; students add the three new blocks.
const start = `# App Who goes first
- level: 4
- size: phone
- list names = ["Ava", "Ben", "Chloe", "Dev"]

# Screen Home
- Title: text "Who goes first?"; x: 20; y: 16; width: 350; height: 36
- NameInput: text input; x: 20; y: 64; width: 230; height: 46
- AddButton: button "Add"; x: 260; y: 64; width: 110; height: 46
- PickButton: button "Pick"; x: 20; y: 122; width: 170; height: 46
- ResetButton: button "Reset"; x: 200; y: 122; width: 170; height: 46
- ResultText: text "Press Pick."; x: 20; y: 182; width: 350; height: 36
- NamesList: list; shows: names; x: 20; y: 230; width: 350; height: 260

## ResetButton clicked
- ResultText.text = "Press Pick."
`;

// Goal 1: shuffle, then show whoever is at the top
const picks = change(start, '## ResetButton clicked',
  '## PickButton clicked\n- Shuffle names\n- ResultText.text = "{names[0]} goes first!"\n\n## ResetButton clicked');

// Goal 2: Pick goes off once it's used, and Reset turns it on again
let once = change(picks, 'goes first!"\n', 'goes first!"\n- PickButton.enabled = false\n');
once = change(once, '## ResetButton clicked\n', '## ResetButton clicked\n- PickButton.enabled = true\n');

// Goal 3: Add puts a new name on the list, but not one that's there already
const noRepeats = once + '\n## AddButton clicked and not names contains NameInput.text\n- Add NameInput.text to names\n';

const regions = {
  done: parse(noRepeats, 'done'),
  start: parse(start, 'start'),
  'sol-step-2': parse(picks, 'sol-step-2'),
  'sol-step-4': parse(once, 'sol-step-4'),
  'sol-step-5': parse(noRepeats, 'sol-step-5'),
};
const body = ['// Projects for "Who goes first?". Made by experiments/who-goes-first-projects.mjs: edit that, not this file.', ''];
for (const [name, project] of Object.entries(regions)) {
  body.push(`// region: ${name}`, JSON.stringify(project), '// endregion', '');
}
const dir = resolve(ROOT, 'content/code/apps-features/who-goes-first');
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, 'app.json'), body.join('\n'));
console.log(`Wrote ${Object.keys(regions).join(', ')}`);
