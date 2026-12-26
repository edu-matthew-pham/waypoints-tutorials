// Writes the App Builder projects (app.json regions) for App features › A quiz that plays fair
// (content/code/apps-features/fair-quiz/) from event text, read by App Builder's own reader. Each solution is the one
// before with a few lines changed, so an edit to the starter carries through.
//   node experiments/fair-quiz-projects.mjs   (then npm run check-appbuilder code/apps-features)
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

// The quiz works, but has three problems: the same order every game, a point for every press of Check after a right
// answer, and the same place on the practice list again and again.
const start = `# App Capitals quiz
- level: 4
- size: phone
- variable Current = 0
- variable Score = 0
- list Practise = []
- table Questions: place (text), capital (text)
  | place | capital |
  | Victoria | Melbourne |
  | Queensland | Brisbane |
  | Tasmania | Hobart |
  | South Australia | Adelaide |
  | Western Australia | Perth |

# Function ShowQuestion()
- QuestionText.text = "What is the capital of {Questions[Current].place}?"
- AnswerInput.text = ""
- Message.text = ""

# Function StartGame()
- Current = 0
- Score = 0
- ShowQuestion()

# Screen Quiz
- Title: text "Capitals quiz"; x: 20; y: 16; width: 220; height: 36
- ScoreText: text "Score: 0"; x: 250; y: 16; width: 120; height: 36
- QuestionText: text ""; x: 20; y: 66; width: 350; height: 60
- AnswerInput: text input; x: 20; y: 136; width: 230; height: 46
- CheckBtn: button "Check"; x: 260; y: 136; width: 110; height: 46
- Message: text ""; x: 20; y: 194; width: 350; height: 36
- NextBtn: button "Next question"; x: 20; y: 240; width: 170; height: 46
- NewBtn: button "New game"; x: 200; y: 240; width: 170; height: 46
- PractiseTitle: text "Places to practise"; x: 20; y: 306; width: 350; height: 32
- PractiseList: list; shows: Practise; x: 20; y: 342; width: 350; height: 190

## Screen starts
- StartGame()

## Every tick
- ScoreText.text = "Score: {Score}"

## CheckBtn clicked
### lower(AnswerInput.text) == lower(Questions[Current].capital)
- Score += 1
- Message.text = "Correct!"
### Else
- Message.text = "Not yet. Have another go."
- Add Questions[Current].place to Practise

## NextBtn clicked
### Current < count(Questions) - 1
- Current += 1
- ShowQuestion()
### Else
- Message.text = "That was the last question."

## NewBtn clicked
- StartGame()
`;

// Goal 1: shuffle before the first question shows. Both ways a game starts call StartGame, so it goes in one place.
const shuffled = change(start, '- Score = 0\n- ShowQuestion()', '- Score = 0\n- Shuffle Questions\n- ShowQuestion()');

// Goal 2: Check goes off after a right answer, and back on with each question
let locked = change(shuffled, '- Message.text = "Correct!"', '- Message.text = "Correct!"\n- CheckBtn.enabled = false');
locked = change(locked, '- Message.text = ""\n', '- Message.text = ""\n- CheckBtn.enabled = true\n');

// Goal 3: only a place that isn't on the list yet is added
const noRepeats = change(locked, '- Add Questions[Current].place to Practise',
  '#### not Practise contains Questions[Current].place\n- Add Questions[Current].place to Practise');

const regions = {
  start: parse(start, 'start'),
  'sol-step-2': parse(shuffled, 'sol-step-2'),
  'sol-step-4': parse(locked, 'sol-step-4'),
  'sol-step-5': parse(noRepeats, 'sol-step-5'),
};
const body = ['// Projects for "A quiz that plays fair". Made by experiments/fair-quiz-projects.mjs: edit that, not this file.', ''];
for (const [name, project] of Object.entries(regions)) {
  body.push(`// region: ${name}`, JSON.stringify(project), '// endregion', '');
}
const dir = resolve(ROOT, 'content/code/apps-features/fair-quiz');
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, 'app.json'), body.join('\n'));
console.log(`Wrote ${Object.keys(regions).join(', ')}`);
