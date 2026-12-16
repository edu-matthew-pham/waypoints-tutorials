// Generates app.json for every Wave 1 module in content/code/apps-features/ from clean Event Text,
// parsed through App Builder's own readEventText() and verified headlessly with Runtime + sheetText().
//   node experiments/apps-features-projects.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { readEventText } from '../../waypoints-tools/app-builder/src/core/event-text-read.js';
import { sheetText } from '../../waypoints-tools/app-builder/src/core/sheet-text.js';
import { Runtime } from '../../waypoints-tools/app-builder/src/core/runtime.js';

function parse(src, label) {
  const r = readEventText(src.trim() + '\n');
  if (r.errors.length) {
    throw new Error(`${label} Event Text errors:\n` + r.errors.map((e) => `  line ${e.line}: ${e.message} (${e.text})`).join('\n'));
  }
  return r.project;
}

function writeAppJson(slug, regions) {
  const dir = join('content/code/apps-features', slug);
  mkdirSync(dir, { recursive: true });
  const parts = Object.entries(regions).map(([name, proj]) =>
    `// region: ${name}\n${JSON.stringify(proj, null, 2)}\n// endregion`
  );
  writeFileSync(join(dir, 'app.json'), parts.join('\n\n') + '\n');
  console.log(`✓ wrote content/code/apps-features/${slug}/app.json (${Object.keys(regions).join(', ')})`);
}

// ============================================================================
// 1. containers-tabs (Level 3): Container flow layout + state-preserving Tabs
// ============================================================================
const ctStart = parse(`# App Quick Study
- level: 3
- variable Minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- Add5Btn: button "+5 min"; x: 20; y: 70; width: 100; height: 42
- Add15Btn: button "+15 min"; x: 140; y: 70; width: 110; height: 42
- ResetBtn: button "Reset"; x: 265; y: 70; width: 90; height: 42
- NoteInput: text input ""; x: 20; y: 200; width: 320; height: 42
- TotalText: text "Total: 0 min"; x: 20; y: 260; width: 320; height: 36

## Add5Btn clicked
- Minutes += 5
- TotalText.text = "Total: {Minutes} min"

## Add15Btn clicked
- Minutes += 15
- TotalText.text = "Total: {Minutes} min"

## ResetBtn clicked
- Minutes = 0
- TotalText.text = "Total: {Minutes} min"
`, 'containers-tabs#start');

const ctSol2 = parse(`# App Quick Study
- level: 3
- variable Minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Btn: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Btn: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetBtn: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- NoteInput: text input ""; x: 20; y: 200; width: 320; height: 42
- TotalText: text "Total: 0 min"; x: 20; y: 260; width: 320; height: 36

## Add5Btn clicked
- Minutes += 5
- TotalText.text = "Total: {Minutes} min"

## Add15Btn clicked
- Minutes += 15
- TotalText.text = "Total: {Minutes} min"

## ResetBtn clicked
- Minutes = 0
- TotalText.text = "Total: {Minutes} min"
`, 'containers-tabs#sol-step-2');

const ctSol3 = parse(`# App Quick Study
- level: 3
- variable Minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Btn: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Btn: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetBtn: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- StudyTabs: tabs; tabs: "Notes, Progress"; x: 20; y: 140; width: 340; height: 220
- NoteInput: text input ""; x: 16; y: 16; width: 300; height: 42; in: StudyTabs; tab: "Notes"
- TotalText: text "Total: 0 min"; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Progress"

## Add5Btn clicked
- Minutes += 5
- TotalText.text = "Total: {Minutes} min"

## Add15Btn clicked
- Minutes += 15
- TotalText.text = "Total: {Minutes} min"

## ResetBtn clicked
- Minutes = 0
- TotalText.text = "Total: {Minutes} min"
`, 'containers-tabs#sol-step-3');

const ctMake = parse(`# App Quick Study
- level: 3
- variable Minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Btn: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Btn: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetBtn: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- StudyTabs: tabs; tabs: "Notes, Progress, Goal"; x: 20; y: 140; width: 340; height: 220
- NoteInput: text input ""; x: 16; y: 16; width: 300; height: 42; in: StudyTabs; tab: "Notes"
- TotalText: text "Total: 0 min"; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Progress"
- GoalText: text "Aim for 30 minutes today."; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Goal"

## Add5Btn clicked
- Minutes += 5
- TotalText.text = "Total: {Minutes} min"

## Add15Btn clicked
- Minutes += 15
- TotalText.text = "Total: {Minutes} min"

## ResetBtn clicked
- Minutes = 0
- TotalText.text = "Total: {Minutes} min"
`, 'containers-tabs#sol-make');

// ============================================================================
// 2. themes-dropdowns (Level 2): Project Themes + Dropdown + onChosen + setChoice
// ============================================================================
const tdStart = parse(`# App Club Sign-Up
- level: 2

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetBtn: button "Reset"; x: 20; y: 220; width: 120; height: 42
`, 'themes-dropdowns#start');

const tdSol2 = parse(`# App Club Sign-Up
- level: 2
- theme: dark

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- ClubPicker: dropdown; options: "Chess, Robotics, Choir"; x: 20; y: 72; width: 260; height: 42
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetBtn: button "Reset"; x: 20; y: 220; width: 120; height: 42
`, 'themes-dropdowns#sol-step-2');

const tdSol3 = parse(`# App Club Sign-Up
- level: 2
- theme: dark

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- ClubPicker: dropdown; options: "Chess, Robotics, Choir"; x: 20; y: 72; width: 260; height: 42
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetBtn: button "Reset"; x: 20; y: 220; width: 120; height: 42

## ClubPicker changed
- StatusText.text = "Selected: {ClubPicker.value}"
`, 'themes-dropdowns#sol-step-3');

const tdMake = parse(`# App Club Sign-Up
- level: 2
- theme: dark

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- ClubPicker: dropdown; options: "Chess, Robotics, Choir"; x: 20; y: 72; width: 260; height: 42
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetBtn: button "Reset"; x: 20; y: 220; width: 120; height: 42

## ClubPicker changed
- StatusText.text = "Selected: {ClubPicker.value}"

## ResetBtn clicked
- ClubPicker.value = "Chess"
- StatusText.text = "Selected: Chess"
`, 'themes-dropdowns#sol-make');

// ============================================================================
// 3. cards-filters (Level 4): Cards (Repeater) + filterView + sum()
// ============================================================================
const cfStart = parse(`# App Snack Finder
- level: 4
- variable Total = 0
- table Snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- SummaryText: text "Total menu cost: $0"; x: 215; y: 62; width: 240; height: 34
`, 'cards-filters#start');

const cfSol2 = parse(`# App Snack Finder
- level: 4
- variable Total = 0
- table Snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- SummaryText: text "Total menu cost: $0"; x: 215; y: 62; width: 240; height: 34
- SnackCards: cards; shows: Snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280
`, 'cards-filters#sol-step-2');

const cfSol3 = parse(`# App Snack Finder
- level: 4
- variable Total = 0
- table Snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- SummaryText: text "Total menu cost: $0"; x: 215; y: 62; width: 240; height: 34
- SnackCards: cards; shows: Snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280

## Screen starts
- Total = sum(Snacks, "cost")
- SummaryText.text = "Total menu cost: \${Total}"

## KindPicker changed
### KindPicker.value == "All"
- Filter SnackCards: "kind" == ""
### Else
- Filter SnackCards: "kind" == KindPicker.value
`, 'cards-filters#sol-step-3');

const cfMake = parse(`# App Snack Finder
- level: 4
- variable Total = 0
- table Snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- CheapBtn: button "Under $3"; x: 215; y: 56; width: 120; height: 40
- SummaryText: text "Total menu cost: $0"; x: 20; y: 404; width: 300; height: 34
- SnackCards: cards; shows: Snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280

## Screen starts
- Total = sum(Snacks, "cost")
- SummaryText.text = "Total menu cost: \${Total}"

## KindPicker changed
### KindPicker.value == "All"
- Filter SnackCards: "kind" == ""
### Else
- Filter SnackCards: "kind" == KindPicker.value

## CheapBtn clicked
- Filter SnackCards: "cost" <= 2
`, 'cards-filters#sol-make');

// ============================================================================
// 4. dialogs-toast (Level 3): Toast, Confirm, Prompt + onConfirmed
// ============================================================================
const dtStart = parse(`# App Quick Notes
- level: 3
- list Notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddBtn: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearBtn: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: Notes; x: 20; y: 116; width: 320; height: 220
`, 'dialogs-toast#start');

const dtSol2 = parse(`# App Quick Notes
- level: 3
- list Notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddBtn: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearBtn: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: Notes; x: 20; y: 116; width: 320; height: 220

## AddBtn clicked
- Prompt "add": "New note:"

## Confirmed "add"
- Add Dialog.value to Notes
- Toast "Note added"
`, 'dialogs-toast#sol-step-2');

const dtSol3 = parse(`# App Quick Notes
- level: 3
- list Notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddBtn: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearBtn: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: Notes; x: 20; y: 116; width: 320; height: 220

## AddBtn clicked
- Prompt "add": "New note:"

## Confirmed "add"
- Add Dialog.value to Notes
- Toast "Note added"

## ClearBtn clicked
- Confirm "clear": "Delete every note?"

## Confirmed "clear"
- Clear Notes
- Toast "All notes cleared"
`, 'dialogs-toast#sol-step-3');

// ============================================================================
// 5. groups-or (Level 4): Object Groups (Families) + whole-event OR blocks
// ============================================================================
const goStart = parse(`# App Quick Poll
- level: 4
- variable Votes = 0
- variable LastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaBtn: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaBtn: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayBtn: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetBtn: button "Reset"; x: 20; y: 190; width: 120; height: 42
`, 'groups-or#start');

const goSol2 = parse(`# App Quick Poll
- level: 4
- group VoteBtns = [PizzaBtn, TriviaBtn, RelayBtn]
- variable Votes = 0
- variable LastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaBtn: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaBtn: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayBtn: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetBtn: button "Reset"; x: 20; y: 190; width: 120; height: 42

## VoteBtns clicked
- Votes += 1
- LastPick = VoteBtns.text
- StatusText.text = "Votes: {Votes} (last: {LastPick})"
`, 'groups-or#sol-step-2');

const goSol3 = parse(`# App Quick Poll
- level: 4
- group VoteBtns = [PizzaBtn, TriviaBtn, RelayBtn]
- variable Votes = 0
- variable LastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaBtn: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaBtn: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayBtn: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetBtn: button "Reset"; x: 20; y: 190; width: 120; height: 42

## VoteBtns clicked
- Votes += 1
- LastPick = VoteBtns.text
- StatusText.text = "Votes: {Votes} (last: {LastPick})"

## ResetBtn clicked
- Votes = 0
- LastPick = ""
- StatusText.text = "Votes: 0"

## Votes >= 5 or LastPick == "Trivia"
- StatusText.text = "Popular choice! Votes: {Votes}"
`, 'groups-or#sol-step-3');

// ============================================================================
// 6. copies-grids (Level 4): Create copy / Destroy + Grid bound to 2D list
// ============================================================================
const cgStart = parse(`# App Tile Studio
- level: 4
- variable Popped = 0
- list Board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnBtn: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48
`, 'copies-grids#start');

const cgSol2 = parse(`# App Tile Studio
- level: 4
- variable Popped = 0
- list Board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnBtn: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48

## SpawnBtn clicked
- Create Star at random(80, 300), random(100, 170)

## Star clicked
- Destroy Star
- Popped += 1
- ScoreText.text = "Popped: {Popped}"
`, 'copies-grids#sol-step-2');

const cgSol3 = parse(`# App Tile Studio
- level: 4
- variable Popped = 0
- list Board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnBtn: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48
- PadGrid: grid; shows: Board; gridStyle: toggle; x: 20; y: 196; width: 320; height: 180

## SpawnBtn clicked
- Create Star at random(80, 300), random(100, 170)

## Star clicked
- Destroy Star
- Popped += 1
- ScoreText.text = "Popped: {Popped}"

## PadGrid item clicked
- Board[PadGrid.clickedRow][PadGrid.clickedCol] = 1 - Board[PadGrid.clickedRow][PadGrid.clickedCol]
`, 'copies-grids#sol-step-3');

// Sanity-run each done project headlessly in Runtime
for (const [name, proj] of [
  ['containers-tabs', ctSol3],
  ['themes-dropdowns', tdSol3],
  ['cards-filters', cfSol3],
  ['dialogs-toast', dtSol3],
  ['groups-or', goSol3],
  ['copies-grids', cgSol3],
]) {
  const rt = new Runtime(proj);
  rt.start();
  if (rt.errors?.length) throw new Error(`${name} runtime errors: ${rt.errors.join('; ')}`);
  console.log(`\n--- ${name} sheetText ---\n${sheetText(proj)}`);
}

writeAppJson('containers-tabs', { done: ctSol3, start: ctStart, 'sol-step-2': ctSol2, 'sol-step-3': ctSol3, 'sol-make': ctMake });
writeAppJson('themes-dropdowns', { done: tdSol3, start: tdStart, 'sol-step-2': tdSol2, 'sol-step-3': tdSol3, 'sol-make': tdMake });
writeAppJson('cards-filters', { done: cfSol3, start: cfStart, 'sol-step-2': cfSol2, 'sol-step-3': cfSol3, 'sol-make': cfMake });
writeAppJson('dialogs-toast', { done: dtSol3, start: dtStart, 'sol-step-2': dtSol2, 'sol-step-3': dtSol3 });
writeAppJson('groups-or', { done: goSol3, start: goStart, 'sol-step-2': goSol2, 'sol-step-3': goSol3 });
writeAppJson('copies-grids', { done: cgSol3, start: cgStart, 'sol-step-2': cgSol2, 'sol-step-3': cgSol3 });
