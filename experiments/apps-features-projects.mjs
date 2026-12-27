// Generates the Wave 2 app.json files in content/code/apps-features/ from Event Text.
// Pass --wave-1 to regenerate the existing Wave 1 fixtures as well.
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
- variable minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- Add5Button: button "+5 min"; x: 20; y: 70; width: 100; height: 42
- Add15Button: button "+15 min"; x: 140; y: 70; width: 110; height: 42
- ResetButton: button "Reset"; x: 265; y: 70; width: 90; height: 42
- NoteInput: text input ""; x: 20; y: 200; width: 320; height: 42
- TotalText: text "Total: 0 min"; x: 20; y: 260; width: 320; height: 36

## Add5Button clicked
- minutes += 5
- TotalText.text = "Total: {minutes} min"

## Add15Button clicked
- minutes += 15
- TotalText.text = "Total: {minutes} min"

## ResetButton clicked
- minutes = 0
- TotalText.text = "Total: {minutes} min"
`, 'containers-tabs#start');

const ctSol2 = parse(`# App Quick Study
- level: 3
- variable minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Button: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Button: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetButton: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- NoteInput: text input ""; x: 20; y: 200; width: 320; height: 42
- TotalText: text "Total: 0 min"; x: 20; y: 260; width: 320; height: 36

## Add5Button clicked
- minutes += 5
- TotalText.text = "Total: {minutes} min"

## Add15Button clicked
- minutes += 15
- TotalText.text = "Total: {minutes} min"

## ResetButton clicked
- minutes = 0
- TotalText.text = "Total: {minutes} min"
`, 'containers-tabs#sol-step-2');

const ctSol3 = parse(`# App Quick Study
- level: 3
- variable minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Button: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Button: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetButton: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- StudyTabs: tabs; tabs: "Notes, Progress"; x: 20; y: 140; width: 340; height: 220
- NoteInput: text input ""; x: 16; y: 16; width: 300; height: 42; in: StudyTabs; tab: "Notes"
- TotalText: text "Total: 0 min"; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Progress"

## Add5Button clicked
- minutes += 5
- TotalText.text = "Total: {minutes} min"

## Add15Button clicked
- minutes += 15
- TotalText.text = "Total: {minutes} min"

## ResetButton clicked
- minutes = 0
- TotalText.text = "Total: {minutes} min"
`, 'containers-tabs#sol-step-3');

const ctMake = parse(`# App Quick Study
- level: 3
- variable minutes = 0

# Screen Home
- Title: text "Quick study"; x: 20; y: 14; width: 320; height: 34
- ActionBar: container; layout: row; x: 20; y: 60; width: 340; height: 64; gap: 10; padding: 10
- Add5Button: button "+5 min"; width: 100; height: 42; in: ActionBar; fill: yes
- Add15Button: button "+15 min"; width: 110; height: 42; in: ActionBar; fill: yes
- ResetButton: button "Reset"; width: 90; height: 42; in: ActionBar; fill: yes
- StudyTabs: tabs; tabs: "Notes, Progress, Goal"; x: 20; y: 140; width: 340; height: 220
- NoteInput: text input ""; x: 16; y: 16; width: 300; height: 42; in: StudyTabs; tab: "Notes"
- TotalText: text "Total: 0 min"; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Progress"
- GoalText: text "Aim for 30 minutes today."; x: 16; y: 16; width: 300; height: 36; in: StudyTabs; tab: "Goal"

## Add5Button clicked
- minutes += 5
- TotalText.text = "Total: {minutes} min"

## Add15Button clicked
- minutes += 15
- TotalText.text = "Total: {minutes} min"

## ResetButton clicked
- minutes = 0
- TotalText.text = "Total: {minutes} min"
`, 'containers-tabs#sol-make');

// ============================================================================
// 2. themes-dropdowns (Level 2): Project Themes + Dropdown + onChosen + setChoice
// ============================================================================
const tdStart = parse(`# App Club Sign-Up
- level: 2

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetButton: button "Reset"; x: 20; y: 220; width: 120; height: 42
`, 'themes-dropdowns#start');

const tdSol2 = parse(`# App Club Sign-Up
- level: 2
- theme: dark

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- ClubPicker: dropdown; options: "Chess, Robotics, Choir"; x: 20; y: 72; width: 260; height: 42
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetButton: button "Reset"; x: 20; y: 220; width: 120; height: 42
`, 'themes-dropdowns#sol-step-2');

const tdSol3 = parse(`# App Club Sign-Up
- level: 2
- theme: dark

# Screen Home
- Title: text "Club sign-up"; x: 20; y: 16; width: 320; height: 36
- ClubPicker: dropdown; options: "Chess, Robotics, Choir"; x: 20; y: 72; width: 260; height: 42
- StatusText: text "Pick a club to see when it meets."; x: 20; y: 140; width: 340; height: 60
- ResetButton: button "Reset"; x: 20; y: 220; width: 120; height: 42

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
- ResetButton: button "Reset"; x: 20; y: 220; width: 120; height: 42

## ClubPicker changed
- StatusText.text = "Selected: {ClubPicker.value}"

## ResetButton clicked
- ClubPicker.value = "Chess"
- StatusText.text = "Selected: Chess"
`, 'themes-dropdowns#sol-make');

// ============================================================================
// 3. cards-filters (Level 4): Cards (Repeater) + filterView + sum()
// ============================================================================
const cfStart = parse(`# App Snack Finder
- level: 4
- variable total = 0
- table snacks: name (text), kind (text), cost (number), colour (text)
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
- variable total = 0
- table snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- SummaryText: text "Total menu cost: $0"; x: 215; y: 62; width: 240; height: 34
- SnackCards: cards; shows: snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280
`, 'cards-filters#sol-step-2');

const cfSol3 = parse(`# App Snack Finder
- level: 4
- variable total = 0
- table snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- SummaryText: text "Total menu cost: $0"; x: 215; y: 62; width: 240; height: 34
- SnackCards: cards; shows: snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280

## Screen starts
- total = sum(snacks, "cost")
- SummaryText.text = "Total menu cost: \${total}"

## KindPicker changed
### KindPicker.value == "All"
- Filter SnackCards: "kind" == ""
### Else
- Filter SnackCards: "kind" == KindPicker.value
`, 'cards-filters#sol-step-3');

const cfMake = parse(`# App Snack Finder
- level: 4
- variable total = 0
- table snacks: name (text), kind (text), cost (number), colour (text)
  | name | kind | cost | colour |
  | Apple | Fruit | 2 | #2e8b57 |
  | Pretzels | Savoury | 3 | #d9822b |
  | Banana | Fruit | 1 | #2e8b57 |
  | Popcorn | Savoury | 4 | #d9822b |

# Screen Home
- Title: text "Snack finder"; x: 20; y: 14; width: 300; height: 34
- KindPicker: dropdown; options: "All, Fruit, Savoury"; x: 20; y: 56; width: 180; height: 40
- CheapButton: button "Under $3"; x: 215; y: 56; width: 120; height: 40
- SummaryText: text "Total menu cost: $0"; x: 20; y: 404; width: 300; height: 34
- SnackCards: cards; shows: snacks; titleField: "name"; bodyField: "kind"; colourField: "colour"; x: 20; y: 112; width: 440; height: 280

## Screen starts
- total = sum(snacks, "cost")
- SummaryText.text = "Total menu cost: \${total}"

## KindPicker changed
### KindPicker.value == "All"
- Filter SnackCards: "kind" == ""
### Else
- Filter SnackCards: "kind" == KindPicker.value

## CheapButton clicked
- Filter SnackCards: "cost" <= 2
`, 'cards-filters#sol-make');

// ============================================================================
// 4. dialogs-toast (Level 3): Toast, Confirm, Prompt + onConfirmed
// ============================================================================
const dtStart = parse(`# App Quick Notes
- level: 3
- list notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddButton: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearButton: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: notes; x: 20; y: 116; width: 320; height: 220
`, 'dialogs-toast#start');

const dtSol2 = parse(`# App Quick Notes
- level: 3
- list notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddButton: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearButton: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: notes; x: 20; y: 116; width: 320; height: 220

## AddButton clicked
- Prompt "add": "New note:"

## Confirmed "add"
- Add Dialog.value to notes
- Toast "Note added"
`, 'dialogs-toast#sol-step-2');

const dtSol3 = parse(`# App Quick Notes
- level: 3
- list notes = ["Bring charger", "Pack headphones"]

# Screen Home
- Title: text "Quick notes"; x: 20; y: 14; width: 300; height: 34
- AddButton: button "Add note"; x: 20; y: 60; width: 140; height: 42
- ClearButton: button "Clear all"; x: 175; y: 60; width: 140; height: 42
- NotesList: list; shows: notes; x: 20; y: 116; width: 320; height: 220

## AddButton clicked
- Prompt "add": "New note:"

## Confirmed "add"
- Add Dialog.value to notes
- Toast "Note added"

## ClearButton clicked
- Confirm "clear": "Delete every note?"

## Confirmed "clear"
- Clear notes
- Toast "All notes cleared"
`, 'dialogs-toast#sol-step-3');

// ============================================================================
// 5. groups-or (Level 4): Object Groups (Families) + whole-event OR blocks
// ============================================================================
const goStart = parse(`# App Quick Poll
- level: 4
- variable votes = 0
- variable lastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaButton: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaButton: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayButton: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetButton: button "Reset"; x: 20; y: 190; width: 120; height: 42
`, 'groups-or#start');

const goSol2 = parse(`# App Quick Poll
- level: 4
- group VoteButtons = [PizzaButton, TriviaButton, RelayButton]
- variable votes = 0
- variable lastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaButton: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaButton: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayButton: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetButton: button "Reset"; x: 20; y: 190; width: 120; height: 42

## VoteButtons clicked
- votes += 1
- lastPick = VoteButtons.text
- StatusText.text = "Votes: {votes} (last: {lastPick})"
`, 'groups-or#sol-step-2');

const goSol3 = parse(`# App Quick Poll
- level: 4
- group VoteButtons = [PizzaButton, TriviaButton, RelayButton]
- variable votes = 0
- variable lastPick = ""

# Screen Home
- Title: text "Vote for Friday's game"; x: 20; y: 14; width: 340; height: 34
- PizzaButton: button "Dodgeball"; x: 20; y: 64; width: 110; height: 44
- TriviaButton: button "Trivia"; x: 140; y: 64; width: 110; height: 44
- RelayButton: button "Relay"; x: 260; y: 64; width: 110; height: 44
- StatusText: text "Votes: 0"; x: 20; y: 130; width: 340; height: 44
- ResetButton: button "Reset"; x: 20; y: 190; width: 120; height: 42

## VoteButtons clicked
- votes += 1
- lastPick = VoteButtons.text
- StatusText.text = "Votes: {votes} (last: {lastPick})"

## ResetButton clicked
- votes = 0
- lastPick = ""
- StatusText.text = "Votes: 0"

## votes >= 5 or lastPick == "Trivia"
- StatusText.text = "Popular choice! Votes: {votes}"
`, 'groups-or#sol-step-3');

// ============================================================================
// 6. copies-grids (Level 4): Create copy / Destroy + Grid bound to 2D list
// ============================================================================
const cgStart = parse(`# App Tile Studio
- level: 4
- variable popped = 0
- list board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnButton: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48
`, 'copies-grids#start');

const cgSol2 = parse(`# App Tile Studio
- level: 4
- variable popped = 0
- list board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnButton: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48

## SpawnButton clicked
- Create Star at random(80, 300), random(100, 170)

## Star clicked
- Destroy Star
- popped += 1
- ScoreText.text = "Popped: {popped}"
`, 'copies-grids#sol-step-2');

const cgSol3 = parse(`# App Tile Studio
- level: 4
- variable popped = 0
- list board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

# Screen Home
- Title: text "Tile studio"; x: 20; y: 12; width: 300; height: 32
- SpawnButton: button "Spawn star"; x: 20; y: 52; width: 140; height: 40
- ScoreText: text "Popped: 0"; x: 175; y: 58; width: 160; height: 32
- Star: image star; x: 20; y: 108; width: 48; height: 48
- PadGrid: grid; shows: board; gridStyle: toggle; x: 20; y: 196; width: 320; height: 180

## SpawnButton clicked
- Create Star at random(80, 300), random(100, 170)

## Star clicked
- Destroy Star
- popped += 1
- ScoreText.text = "Popped: {popped}"

## PadGrid item clicked
- board[PadGrid.clickedRow][PadGrid.clickedCol] = 1 - board[PadGrid.clickedRow][PadGrid.clickedCol]
`, 'copies-grids#sol-step-3');

// Sanity-run each done project headlessly in Runtime
// ============================================================================
// WAVE 2 — Extensions + Text & Custom Code
// ============================================================================

// 7. charts (Level 4, extension: charts)
const chStart = parse(`# App Rainfall Tracker
- level: 4
- table rainfall: day (text), mm (number)
  | day | mm |
  | Mon | 4 |
  | Tue | 12 |
  | Wed | 7 |
  | Thu | 15 |

# Screen Home
- Title: text "Rainfall tracker"; x: 20; y: 14; width: 320; height: 34
- DayInput: text input "Fri"; x: 20; y: 58; width: 120; height: 40
- MmInput: text input "9"; x: 150; y: 58; width: 100; height: 40
- AddButton: button "Add day"; x: 260; y: 58; width: 120; height: 40
`, 'charts#start');

const chSol2 = parse(`# App Rainfall Tracker
- level: 4
- extension charts
- table rainfall: day (text), mm (number)
  | day | mm |
  | Mon | 4 |
  | Tue | 12 |
  | Wed | 7 |
  | Thu | 15 |

# Screen Home
- Title: text "Rainfall tracker"; x: 20; y: 14; width: 320; height: 34
- DayInput: text input "Fri"; x: 20; y: 58; width: 120; height: 40
- MmInput: text input "9"; x: 150; y: 58; width: 100; height: 40
- AddButton: button "Add day"; x: 260; y: 58; width: 120; height: 40
- RainChart: chart; shows: rainfall; chartType: bar; xField: "day"; yField: "mm"; x: 20; y: 114; width: 420; height: 260
`, 'charts#sol-step-2');

const chSol3 = parse(`# App Rainfall Tracker
- level: 4
- extension charts
- table rainfall: day (text), mm (number)
  | day | mm |
  | Mon | 4 |
  | Tue | 12 |
  | Wed | 7 |
  | Thu | 15 |

# Screen Home
- Title: text "Rainfall tracker"; x: 20; y: 14; width: 320; height: 34
- DayInput: text input "Fri"; x: 20; y: 58; width: 120; height: 40
- MmInput: text input "9"; x: 150; y: 58; width: 100; height: 40
- AddButton: button "Add day"; x: 260; y: 58; width: 120; height: 40
- RainChart: chart; shows: rainfall; chartType: bar; xField: "day"; yField: "mm"; x: 20; y: 114; width: 420; height: 260

## AddButton clicked
- Add row to rainfall: day = DayInput.text, mm = float(MmInput.text)
`, 'charts#sol-step-3');

const chMake = parse(`# App Rainfall Tracker
- level: 4
- extension charts
- table rainfall: day (text), mm (number)
  | day | mm |
  | Mon | 4 |
  | Tue | 12 |
  | Wed | 7 |
  | Thu | 15 |

# Screen Home
- Title: text "Rainfall tracker"; x: 20; y: 14; width: 320; height: 34
- DayInput: text input "Fri"; x: 20; y: 58; width: 120; height: 40
- MmInput: text input "9"; x: 150; y: 58; width: 100; height: 40
- AddButton: button "Add day"; x: 260; y: 58; width: 120; height: 40
- RainChart: chart; shows: rainfall; chartType: line; xField: "day"; yField: "mm"; x: 20; y: 114; width: 420; height: 260

## AddButton clicked
- Add row to rainfall: day = DayInput.text, mm = float(MmInput.text)
`, 'charts#sol-make');

// 8. synth-midi (Level 4, extensions: synth, midi)
const smStart = parse(`# App Mini Beat Box
- level: 4

# Screen Home
- Title: text "Mini beat box"; x: 20; y: 14; width: 320; height: 34
- WavePicker: dropdown; options: "triangle, sine, square, sawtooth"; x: 20; y: 58; width: 200; height: 40
- NoteCButton: button "Play C (60)"; x: 20; y: 114; width: 140; height: 44
- NoteGButton: button "Play G (67)"; x: 175; y: 114; width: 140; height: 44
- KickButton: button "Kick"; x: 20; y: 174; width: 140; height: 44
- SnareButton: button "Snare"; x: 175; y: 174; width: 140; height: 44
- MidiText: text "MIDI note: none yet"; x: 20; y: 236; width: 320; height: 34
`, 'synth-midi#start');

const smSol2 = parse(`# App Mini Beat Box
- level: 4
- extension synth

# Screen Home
- Title: text "Mini beat box"; x: 20; y: 14; width: 320; height: 34
- WavePicker: dropdown; options: "triangle, sine, square, sawtooth"; x: 20; y: 58; width: 200; height: 40
- NoteCButton: button "Play C (60)"; x: 20; y: 114; width: 140; height: 44
- NoteGButton: button "Play G (67)"; x: 175; y: 114; width: 140; height: 44
- KickButton: button "Kick"; x: 20; y: 174; width: 140; height: 44
- SnareButton: button "Snare"; x: 175; y: 174; width: 140; height: 44
- MidiText: text "MIDI note: none yet"; x: 20; y: 236; width: 320; height: 34

## NoteCButton clicked
- Play note 60 for 0.4

## NoteGButton clicked
- Play note 67 for 0.4

## KickButton clicked
- Play drum "kick"

## SnareButton clicked
- Play drum "snare"

## WavePicker changed
- Synth.wave = WavePicker.value
`, 'synth-midi#sol-step-2');

const smSol3 = parse(`# App Mini Beat Box
- level: 4
- extension synth
- extension midi

# Screen Home
- Title: text "Mini beat box"; x: 20; y: 14; width: 320; height: 34
- WavePicker: dropdown; options: "triangle, sine, square, sawtooth"; x: 20; y: 58; width: 200; height: 40
- NoteCButton: button "Play C (60)"; x: 20; y: 114; width: 140; height: 44
- NoteGButton: button "Play G (67)"; x: 175; y: 114; width: 140; height: 44
- KickButton: button "Kick"; x: 20; y: 174; width: 140; height: 44
- SnareButton: button "Snare"; x: 175; y: 174; width: 140; height: 44
- MidiText: text "MIDI note: none yet"; x: 20; y: 236; width: 320; height: 34

## NoteCButton clicked
- Play note 60 for 0.4

## NoteGButton clicked
- Play note 67 for 0.4

## KickButton clicked
- Play drum "kick"

## SnareButton clicked
- Play drum "snare"

## WavePicker changed
- Synth.wave = WavePicker.value

## MIDI note pressed
- Play note MIDI.note for 0.4
- MidiText.text = "MIDI note: {MIDI.note}"
`, 'synth-midi#sol-step-3');

// 9. ai-model (Level 4, extension: model)
const aiStart = parse(`# App Sketch Guesser
- level: 4

# Screen Home
- Title: text "Sketch guesser"; x: 20; y: 14; width: 320; height: 34
- Pad: drawing; x: 20; y: 56; width: 280; height: 240
- GuessButton: button "Guess"; x: 20; y: 310; width: 130; height: 42
- ClearButton: button "Clear"; x: 165; y: 310; width: 130; height: 42
- ResultText: text "Draw something, then click Guess."; x: 20; y: 366; width: 340; height: 40
`, 'ai-model#start');

const aiSol2 = parse(`# App Sketch Guesser
- level: 4
- extension model

# Screen Home
- Title: text "Sketch guesser"; x: 20; y: 14; width: 320; height: 34
- Pad: drawing; x: 20; y: 56; width: 280; height: 240
- GuessButton: button "Guess"; x: 20; y: 310; width: 130; height: 42
- ClearButton: button "Clear"; x: 165; y: 310; width: 130; height: 42
- ResultText: text "Draw something, then click Guess."; x: 20; y: 366; width: 340; height: 40

## GuessButton clicked
- Classify Pad.picture

## ClearButton clicked
- Clear Pad
- ResultText.text = "Draw something, then click Guess."
`, 'ai-model#sol-step-2');

const aiSol3 = parse(`# App Sketch Guesser
- level: 4
- extension model

# Screen Home
- Title: text "Sketch guesser"; x: 20; y: 14; width: 320; height: 34
- Pad: drawing; x: 20; y: 56; width: 280; height: 240
- GuessButton: button "Guess"; x: 20; y: 310; width: 130; height: 42
- ClearButton: button "Clear"; x: 165; y: 310; width: 130; height: 42
- ResultText: text "Draw something, then click Guess."; x: 20; y: 366; width: 340; height: 40

## GuessButton clicked
- Classify Pad.picture

## ClearButton clicked
- Clear Pad
- ResultText.text = "Draw something, then click Guess."

## Model predicts
- ResultText.text = "{Model.label} ({round(Model.confidence)}%)"
`, 'ai-model#sol-step-3');

// 10. export-backup (Level 4, extension: export)
const exStart = parse(`# App Lab Log
- level: 4
- table readings: sample (text), temp (number) (remembered)
  | sample | temp |
  | Beaker A | 22 |
  | Beaker B | 35 |

# Screen Home
- Title: text "Lab log"; x: 20; y: 14; width: 320; height: 34
- CsvButton: button "CSV"; x: 20; y: 56; width: 95; height: 40
- ExcelButton: button "Excel"; x: 125; y: 56; width: 95; height: 40
- PrintButton: button "Print"; x: 230; y: 56; width: 95; height: 40
- BackupButton: button "Backup"; x: 20; y: 106; width: 145; height: 40
- RestoreButton: button "Restore"; x: 180; y: 106; width: 145; height: 40
- LogTable: table; shows: readings; x: 20; y: 160; width: 380; height: 160
- StatusText: text "Ready to export"; x: 20; y: 324; width: 380; height: 40
`, 'export-backup#start');

const exSol2 = parse(`# App Lab Log
- level: 4
- extension export
- table readings: sample (text), temp (number) (remembered)
  | sample | temp |
  | Beaker A | 22 |
  | Beaker B | 35 |

# Screen Home
- Title: text "Lab log"; x: 20; y: 14; width: 320; height: 34
- CsvButton: button "CSV"; x: 20; y: 56; width: 95; height: 40
- ExcelButton: button "Excel"; x: 125; y: 56; width: 95; height: 40
- PrintButton: button "Print"; x: 230; y: 56; width: 95; height: 40
- BackupButton: button "Backup"; x: 20; y: 106; width: 145; height: 40
- RestoreButton: button "Restore"; x: 180; y: 106; width: 145; height: 40
- LogTable: table; shows: readings; x: 20; y: 160; width: 380; height: 160
- StatusText: text "Ready to export"; x: 20; y: 324; width: 380; height: 40

## CsvButton clicked
- Export CSV readings

## ExcelButton clicked
- Export Excel "readings"

## PrintButton clicked
- Print readings
`, 'export-backup#sol-step-2');

const exSol3 = parse(`# App Lab Log
- level: 4
- extension export
- table readings: sample (text), temp (number) (remembered)
  | sample | temp |
  | Beaker A | 22 |
  | Beaker B | 35 |

# Screen Home
- Title: text "Lab log"; x: 20; y: 14; width: 320; height: 34
- CsvButton: button "CSV"; x: 20; y: 56; width: 95; height: 40
- ExcelButton: button "Excel"; x: 125; y: 56; width: 95; height: 40
- PrintButton: button "Print"; x: 230; y: 56; width: 95; height: 40
- BackupButton: button "Backup"; x: 20; y: 106; width: 145; height: 40
- RestoreButton: button "Restore"; x: 180; y: 106; width: 145; height: 40
- LogTable: table; shows: readings; x: 20; y: 160; width: 380; height: 160
- StatusText: text "Ready to export"; x: 20; y: 324; width: 380; height: 40

## CsvButton clicked
- Export CSV readings

## ExcelButton clicked
- Export Excel "readings"

## PrintButton clicked
- Print readings

## BackupButton clicked
- Export backup

## RestoreButton clicked
- Import backup

## Backup restored
- StatusText.text = "Lab readings restored"
`, 'export-backup#sol-step-3');

// 11. event-text (Level 4, Editable Event Text)
const etStart = parse(`# App Score Counter
- level: 4
- variable score = 0

# Screen Home
- Title: text "Score counter"; x: 20; y: 14; width: 320; height: 34
- PlusButton: button "+1"; x: 20; y: 60; width: 100; height: 44
- BonusButton: button "+5"; x: 135; y: 60; width: 100; height: 44
- ResetButton: button "Reset"; x: 250; y: 60; width: 100; height: 44
- ScoreText: text "Score: 0"; x: 20; y: 124; width: 320; height: 40
- BadgeText: text "Keep playing"; x: 20; y: 174; width: 320; height: 36

## PlusButton clicked
- score += 1
- ScoreText.text = "Score: score"
`, 'event-text#start');

const etSol2 = parse(`# App Score Counter
- level: 4
- variable score = 0

# Screen Home
- Title: text "Score counter"; x: 20; y: 14; width: 320; height: 34
- PlusButton: button "+1"; x: 20; y: 60; width: 100; height: 44
- BonusButton: button "+5"; x: 135; y: 60; width: 100; height: 44
- ResetButton: button "Reset"; x: 250; y: 60; width: 100; height: 44
- ScoreText: text "Score: 0"; x: 20; y: 124; width: 320; height: 40
- BadgeText: text "Keep playing"; x: 20; y: 174; width: 320; height: 36

## PlusButton clicked
- score += 1
- ScoreText.text = "Score: {score}"

## BonusButton clicked
- score += 5
- ScoreText.text = "Score: {score}"
`, 'event-text#sol-step-2');

const etSol3 = parse(`# App Score Counter
- level: 4
- variable score = 0

# Screen Home
- Title: text "Score counter"; x: 20; y: 14; width: 320; height: 34
- PlusButton: button "+1"; x: 20; y: 60; width: 100; height: 44
- BonusButton: button "+5"; x: 135; y: 60; width: 100; height: 44
- ResetButton: button "Reset"; x: 250; y: 60; width: 100; height: 44
- ScoreText: text "Score: 0"; x: 20; y: 124; width: 320; height: 40
- BadgeText: text "Keep playing"; x: 20; y: 174; width: 320; height: 36

## PlusButton clicked
- score += 1
- ScoreText.text = "Score: {score}"

## BonusButton clicked
- score += 5
- ScoreText.text = "Score: {score}"

## ResetButton clicked
- score = 0
- ScoreText.text = "Score: 0"
- BadgeText.text = "Keep playing"

## score >= 10
- BadgeText.text = "Double digits!"
`, 'event-text#sol-step-3');

// 12. custom-embed (Level 4, visual SVG gauge + headless word counter Embed)
const utf8DataUrl = (html) => 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
const GAUGE_HTML = `<!doctype html><html><body style="margin:0;display:grid;place-items:center;height:100vh;font-family:system-ui;background:#f8fafc">
<div style="text-align:center"><svg width="180" height="105" viewBox="0 0 180 105">
<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="#dbe3ef" stroke-width="14" stroke-linecap="round"/>
<path id="arc" d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="#2f6fdd" stroke-width="14" stroke-linecap="round" stroke-dasharray="220" stroke-dashoffset="110"/>
</svg><div id="val" style="font-size:24px;font-weight:700;margin-top:-12px">50%</div></div>
<script>
window.addEventListener('message', (e) => {
  if (e.data?.name === 'value') {
    const v = Math.max(0, Math.min(100, Number(e.data.value) || 0));
    document.getElementById('arc').setAttribute('stroke-dashoffset', String(220 - 220 * (v / 100)));
    document.getElementById('val').textContent = Math.round(v) + '%';
  }
});
</script></body></html>`;

const COUNTER_HTML = `<!doctype html><html><body><script>
window.addEventListener('message', (e) => {
  if (e.data?.name === 'phrase') {
    const words = String(e.data.value || '').trim().split(/\\s+/).filter(Boolean).length;
    window.parent.postMessage({ name: 'words', value: words }, '*');
  }
});
</script></body></html>`;

const withEmbedPages = (proj) => {
  proj.pages = [
    { name: 'gauge', data: utf8DataUrl(GAUGE_HTML) },
    { name: 'counter', data: utf8DataUrl(COUNTER_HTML) },
  ];
  return proj;
};

const ceStart = withEmbedPages(parse(`# App Gauge and Word Counter
- level: 4

# Screen Home
- Title: text "Custom embeds"; x: 20; y: 12; width: 320; height: 32
- Gauge: embed; x: 20; y: 50; width: 220; height: 140; page: "gauge"; listens: "value"
- LevelSlider: slider; x: 20; y: 202; width: 220; height: 32; min: 0; max: 100; value: 50
- NoteInput: text input "rain on Friday"; x: 20; y: 256; width: 220; height: 40
- CountButton: button "Count words"; x: 252; y: 256; width: 130; height: 40
- WordText: text "Words: 0"; x: 20; y: 310; width: 320; height: 34
- WordHelper: embed; x: 260; y: 50; width: 120; height: 60; page: "counter"; sends: "words"; listens: "phrase"; show box: no
`, 'custom-embed#start'));

const ceSol2 = withEmbedPages(parse(`# App Gauge and Word Counter
- level: 4

# Screen Home
- Title: text "Custom embeds"; x: 20; y: 12; width: 320; height: 32
- Gauge: embed; x: 20; y: 50; width: 220; height: 140; page: "gauge"; listens: "value"
- LevelSlider: slider; x: 20; y: 202; width: 220; height: 32; min: 0; max: 100; value: 50
- NoteInput: text input "rain on Friday"; x: 20; y: 256; width: 220; height: 40
- CountButton: button "Count words"; x: 252; y: 256; width: 130; height: 40
- WordText: text "Words: 0"; x: 20; y: 310; width: 320; height: 34
- WordHelper: embed; x: 260; y: 50; width: 120; height: 60; page: "counter"; sends: "words"; listens: "phrase"; show box: no

## LevelSlider moved
- Send value = LevelSlider.value to Gauge
`, 'custom-embed#sol-step-2'));

const ceSol3 = withEmbedPages(parse(`# App Gauge and Word Counter
- level: 4

# Screen Home
- Title: text "Custom embeds"; x: 20; y: 12; width: 320; height: 32
- Gauge: embed; x: 20; y: 50; width: 220; height: 140; page: "gauge"; listens: "value"
- LevelSlider: slider; x: 20; y: 202; width: 220; height: 32; min: 0; max: 100; value: 50
- NoteInput: text input "rain on Friday"; x: 20; y: 256; width: 220; height: 40
- CountButton: button "Count words"; x: 252; y: 256; width: 130; height: 40
- WordText: text "Words: 0"; x: 20; y: 310; width: 320; height: 34
- WordHelper: embed; x: 260; y: 50; width: 120; height: 60; page: "counter"; sends: "words"; listens: "phrase"; show box: no

## LevelSlider moved
- Send value = LevelSlider.value to Gauge

## CountButton clicked
- Send phrase = NoteInput.text to WordHelper

## WordHelper sends words
- WordText.text = "Words: {WordHelper.words}"
`, 'custom-embed#sol-step-3'));

// Sanity-run each done project headlessly in Runtime
for (const [name, proj] of [
  ['containers-tabs', ctSol3],
  ['themes-dropdowns', tdSol3],
  ['cards-filters', cfSol3],
  ['dialogs-toast', dtSol3],
  ['groups-or', goSol3],
  ['copies-grids', cgSol3],
  ['charts', chSol3],
  ['synth-midi', smSol3],
  ['ai-model', aiSol3],
  ['export-backup', exSol3],
  ['event-text', etSol3],
  ['custom-embed', ceSol3],
]) {
  const rt = new Runtime(proj);
  rt.start();
  if (rt.errors?.length) throw new Error(`${name} runtime errors: ${rt.errors.join('; ')}`);
  console.log(`\n--- ${name} sheetText ---\n${sheetText(proj)}`);
}

if (process.argv.includes('--wave-1')) {
  writeAppJson('containers-tabs', { done: ctSol3, start: ctStart, 'sol-step-2': ctSol2, 'sol-step-3': ctSol3, 'sol-make': ctMake });
  writeAppJson('themes-dropdowns', { done: tdSol3, start: tdStart, 'sol-step-2': tdSol2, 'sol-step-3': tdSol3, 'sol-make': tdMake });
  writeAppJson('cards-filters', { done: cfSol3, start: cfStart, 'sol-step-2': cfSol2, 'sol-step-3': cfSol3, 'sol-make': cfMake });
  writeAppJson('dialogs-toast', { done: dtSol3, start: dtStart, 'sol-step-2': dtSol2, 'sol-step-3': dtSol3 });
  writeAppJson('groups-or', { done: goSol3, start: goStart, 'sol-step-2': goSol2, 'sol-step-3': goSol3 });
  writeAppJson('copies-grids', { done: cgSol3, start: cgStart, 'sol-step-2': cgSol2, 'sol-step-3': cgSol3 });
}
writeAppJson('charts', { done: chSol3, start: chStart, 'sol-step-2': chSol2, 'sol-step-3': chSol3, 'sol-make': chMake });
writeAppJson('synth-midi', { done: smSol3, start: smStart, 'sol-step-2': smSol2, 'sol-step-3': smSol3 });
writeAppJson('ai-model', { done: aiSol3, start: aiStart, 'sol-step-2': aiSol2, 'sol-step-3': aiSol3 });
writeAppJson('export-backup', { done: exSol3, start: exStart, 'sol-step-2': exSol2, 'sol-step-3': exSol3 });
writeAppJson('event-text', { done: etSol3, start: etStart, 'sol-step-2': etSol2, 'sol-step-3': etSol3 });
writeAppJson('custom-embed', { done: ceSol3, start: ceStart, 'sol-step-2': ceSol2, 'sol-step-3': ceSol3 });
