// Writes the App Builder projects (app.json regions) for Data apps › Forms that check answers
// (content/code/data-apps/check-the-form/) from event text, read by App Builder's own reader. Each solution is the one
// before with a few lines changed, so an edit to the starter carries through. Needs App Builder 2.40 or newer.
//   node experiments/forms-projects.mjs   (then npm run check-appbuilder code/data-apps)
// It reads App Builder from a waypoints-tools clone beside this repo; set APP_BUILDER to use another copy.
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const APP = resolve(process.env.APP_BUILDER || resolve(ROOT, '../waypoints-tools/app-builder'));
const { readEventText } = await import(pathToFileURL(resolve(APP, 'src/core/event-text-read.js')).href);

function parse(text, label) {
  const result = readEventText(text);
  if (result.errors.length) {
    throw new Error(`${label}:\n` + result.errors.map((e) => `  line ${e.line}: ${e.message} (${e.text})`).join('\n'));
  }
  // event text has no line for a table's rows, so the two made-up sign-ups go in here
  result.project.variables.find((v) => v.name === 'signUps').value = [{ name: 'Ava', year: 7, club: 'Chess' }, { name: 'Ben', year: 9, club: 'Art' }];
  return result.project;
}

// Change one piece of the text, and stop if it isn't there exactly once.
function change(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`Expected this once: ${from}`);
  return text.replace(from, () => to);
}

// The form saves whatever is in the boxes, right or wrong.
const start = `# App Club sign-up
- level: 4
- table signUps: name, year (number), club

# Screen Home
- Title: text "Club sign-up"; x: 24; y: 16; width: 300; height: 40
- NameInput: text input; label: "Your name"; x: 24; y: 66; width: 300
- YearInput: text input; label: "Year level"; takes: "number"; x: 24; y: 162; width: 300
- ClubLabel: text "Club"; x: 24; y: 258; width: 300; height: 28
- ClubPicker: dropdown; options: "Chess, Art, Drama, Coding"; x: 24; y: 288; width: 300
- SignUpButton: button "Sign up"; x: 24; y: 362; width: 140; height: 46
- MessageText: text ""; x: 24; y: 420; width: 300; height: 36
- SignUpsLabel: text "Sign-ups"; x: 360; y: 24; width: 300; height: 32
- SignUpsTable: table; shows: signUps; x: 360; y: 66; width: 410; height: 342

## SignUpButton clicked
- Add row to signUps: name = NameInput.text, year = YearInput.value, club = ClubPicker.value
- MessageText.text = "Thanks, {NameInput.text}"
`;

const must = '\n  - behaviour MustBeFilledIn';
const after = (text, line, extra) => change(text, line + '\n', line + extra + '\n');

// Build 1: each box must be filled in, and the button checks them
let says = after(start, '- NameInput: text input; label: "Your name"; x: 24; y: 66; width: 300', must);
says = after(says, '- YearInput: text input; label: "Year level"; takes: "number"; x: 24; y: 162; width: 300', must);
says = after(says, '- ClubPicker: dropdown; options: "Chess, Art, Drama, Coding"; x: 24; y: 288; width: 300', must);
says = after(says, '- SignUpButton: button "Sign up"; x: 24; y: 362; width: 140; height: 46', '\n  - behaviour ChecksForm; within: screen');

// Build 2: save only when the form passed, and say so when it didn't
const PASSED = 'SignUpButton.ChecksForm.passed == true', HEAD = '## SignUpButton clicked\n';
const gate = change(says, HEAD, `## SignUpButton clicked and ${PASSED}\n`)
  + '\n## SignUpButton clicked and SignUpButton.ChecksForm.passed == false\n- MessageText.text = "Not saved yet"\n';

// Build 3: years 7 to 12 only
const limits = change(gate, 'takes: "number";', 'takes: "number"; from: 7; to: 12;');

// Make it yours: empty the form for the next person, a message in your own words, and no one twice.
// The "already" event goes above the one that saves: below it, everyone would already be in the table.
const THANKS = '- MessageText.text = "Thanks, {NameInput.text}"\n';
const clear = change(limits, THANKS, THANKS + '- NameInput.text = ""\n- YearInput.text = ""\n- ClubPicker.value = ""\n');
const NAME = '- NameInput: text input; label: "Your name"; x: 24; y: 66; width: 300' + must;
const words = change(clear, NAME, NAME + '; message: "Type your name so we can find you."');
const SAVE = `## SignUpButton clicked and ${PASSED}\n`, COUNT = 'count(filter(signUps, "name", NameInput.text))';
const once = change(words, SAVE, `## SignUpButton clicked and ${PASSED} and ${COUNT} > 0\n- MessageText.text = "{NameInput.text} is already signed up"\n\n## SignUpButton clicked and ${PASSED} and ${COUNT} == 0\n`);

const regions = {
  start: parse(start, 'start'),
  'sol-step-2': parse(says, 'sol-step-2'),
  'sol-step-3': parse(gate, 'sol-step-3'),
  'sol-step-4': parse(limits, 'sol-step-4'),
  'sol-clear': parse(clear, 'sol-clear'),
  'sol-words': parse(words, 'sol-words'),
  'sol-once': parse(once, 'sol-once'),
};
const body = ['// Projects for "Forms that check answers". Made by experiments/forms-projects.mjs: edit that, not this file.', ''];
for (const [name, project] of Object.entries(regions)) body.push(`// region: ${name}`, JSON.stringify(project), '// endregion', '');
const dir = resolve(ROOT, 'content/code/data-apps/check-the-form');
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, 'app.json'), body.join('\n'));
console.log(`Wrote ${Object.keys(regions).join(', ')}`);
