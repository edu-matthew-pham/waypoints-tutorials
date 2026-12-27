// Writes the App Builder projects (app.json regions) for App features › Behaviours: ready-made abilities
// (content/code/apps-features/behaviours/) from event text, read by App Builder's own reader. Each solution is the one
// before with a few lines changed, so an edit to the starter carries through. Needs App Builder 2.21 or newer.
//   node experiments/behaviours-projects.mjs   (then npm run check-appbuilder code/apps-features)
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

// The screen is given, with no behaviours and no events. Each goal adds one behaviour and the events that use it.
const start = `# App Speaking timer
- level: 4
- size: phone
- variable finished = 0

# Screen Talks
- Title: text "Speaking timer"; x: 20; y: 16; width: 350; height: 36
- SpeakerButton: button "Ava"; x: 20; y: 64; width: 170; height: 46
  - copy "Ben"; x: 200; y: 64; width: 170; height: 46
  - copy "Chloe"; x: 20; y: 120; width: 170; height: 46
  - copy "Dev"; x: 200; y: 120; width: 170; height: 46
- MessageText: text "Who is talking first?"; x: 20; y: 182; width: 350; height: 36
- TimerText: text "10"; x: 20; y: 228; width: 170; height: 46
- StartButton: button "Start"; x: 200; y: 228; width: 170; height: 46
- FinishedText: text "Finished: 0 of 4"; x: 20; y: 294; width: 350; height: 32
- FinishedBox: container; x: 20; y: 330; width: 350; height: 230; gap: 8; align: start
`;

// Goal 1: TimerText counts down from 10 when Start is pressed, and an event says when the time is up
const counts = change(start, 'width: 170; height: 46\n- StartButton', 'width: 170; height: 46\n  - behaviour CountsDown; from: 10; autoStart: no; show: yes\n- StartButton') + `
## StartButton clicked
- TimerText.CountsDown.secondsRemaining = 10
- TimerText.CountsDown.enabled = true

## TimerText.CountsDown finished
- MessageText.text = "Time's up!"
`;

// Goal 2: one speaker at a time is chosen, and Start says who it is
let chosen = change(counts, 'x: 20; y: 64; width: 170; height: 46\n', 'x: 20; y: 64; width: 170; height: 46\n  - behaviour OneChosen; among: copies; firstChosen: no\n');
chosen = change(chosen, 'TimerText.CountsDown.enabled = true\n', `TimerText.CountsDown.enabled = true
### SpeakerButton.OneChosen.chosen == true
- MessageText.text = "{SpeakerButton.text} is talking"
`);

// Goal 3: a speaker who has finished is dragged into the box, counted once, and stays there
const drags = change(chosen, 'firstChosen: no\n', 'firstChosen: no\n  - behaviour Draggable; dropOn: FinishedBox; missed: "back"; lineUp: yes\n') + `
## SpeakerButton dropped on FinishedBox
- SpeakerButton.Draggable.enabled = false
- finished += 1
- FinishedText.text = "Finished: {finished} of 4"
`;

const regions = {
  done: parse(drags, 'done'),
  start: parse(start, 'start'),
  'sol-step-3': parse(counts, 'sol-step-3'),
  'sol-step-5': parse(chosen, 'sol-step-5'),
  'sol-step-6': parse(drags, 'sol-step-6'),
};
const body = ['// Projects for "Behaviours: ready-made abilities". Made by experiments/behaviours-projects.mjs: edit that, not this file.', ''];
for (const [name, project] of Object.entries(regions)) {
  body.push(`// region: ${name}`, JSON.stringify(project), '// endregion', '');
}
const dir = resolve(ROOT, 'content/code/apps-features/behaviours');
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, 'app.json'), body.join('\n'));
console.log(`Wrote ${Object.keys(regions).join(', ')}`);
