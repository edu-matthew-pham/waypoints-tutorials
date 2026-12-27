---
order: 11
unit: extensions
title: "Export, print and backup"
summary: "Share table readings and make a backup the app can restore."
language: maths
shape: build
---
Imagine your group wants to graph two made-up lab readings in a spreadsheet and keep a copy of the app’s saved data. Those jobs need different files. You’ll connect buttons that share the table and buttons that back up and restore the saved readings. You'll need to recognise a table and its fields.

## Try the finished feature

```step
stage: info
try: { playground: appbuilder, starter: "app.json#done", tab: run, level: 4, height: 560 }
check: { type: reflect, text: "I downloaded a CSV and restored a backup in the practice app." }
```

Click **CSV** and open the file. Find the two readings. Click **Backup**, then choose that JSON file with **Restore** and confirm in the dialog. Look for **Lab readings restored** below the table.

## Share the readings from the table

```step
stage: run
try: { playground: appbuilder, starter: "app.json#start", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "The CSV, Excel and print buttons each read readings."
  rules: {"contains": ["extension export"], "event": [["when CsvButton is clicked", "Download table readings as CSV"], ["when ExcelButton is clicked", "Download tables \"readings\" as Excel"], ["when PrintButton is clicked", "Print table readings"]]}
hint:
  - "Turn on Export & Backup under Options › Extensions. Start by finding the action that downloads one table as CSV."
  - "Use one click event per button. All three actions need the same table name."
  - "The Excel action can take several table names as an expression. For this app, pass \"readings\"."
```

Turn on **Export & Backup**. Wire **CSV** to download the `readings` table as CSV, **Excel** to download `"readings"` as Excel, and **Print** to print `readings`. Check that each output includes **Beaker A** and **Beaker B**. You can close the print preview after checking.

## Save and restore a backup

```step
stage: run
try: { playground: appbuilder, starter: "app.json#sol-step-2", keep: build, level: 4, height: 640 }
guide: open
check:
  type: code
  text: "BackupButton downloads a backup, RestoreButton restores it, and the completion event updates StatusText."
  rules: {"event": [["when BackupButton is clicked", "Download backup (.json)"], ["when RestoreButton is clicked", "Restore backup (.json)"], ["when Backup is restored", "Set StatusText text to \"Lab readings restored\""]]}
hint:
  - "Look in Export for the two actions that use JSON."
  - "Choose Download backup for BackupButton and Restore backup for RestoreButton."
  - "Show the confirmation after the Backup is restored condition. The file picker can be cancelled."
```

Wire **Backup** to **Download backup (.json)** and **Restore** to **Restore backup (.json)**. When **Backup is restored**, set `StatusText` to `"Lab readings restored"`. App Builder also shows its own brief confirmation. Your label stays visible after that message fades. Test once with your own practice backup and confirm the restore. Open Restore a second time and cancel it. When does the confirmation appear?

## Check which file fits the job

```step
stage: investigate
check:
  type: question
  q: "Which file should someone use to restore their saved readings in this app?"
  options:
    - "The CSV file produced by the CSV button"
    - "The JSON file produced by the Backup button"
    - "The Excel file produced by the Excel button"
  answer: 1
  feedback: ["CSV gives a spreadsheet one table. This restore action reads an App Builder backup.", null, "The Excel workbook is for using the exported readings outside the app."]
  explain: "The app restores its saved data from a JSON backup. CSV and Excel let other tools use the table."
```

## Make it yours with a clearer restore message

```step
stage: make
try: { playground: appbuilder, starter: "app.json#sol-step-3", keep: build, level: 4, height: 640 }
check: { type: reflect, text: "I showed the user a different message after exporting CSV and checked the two messages in order." }
```

After the CSV download action, add a second action that sets `StatusText` to `"CSV requested"`. Click **CSV**, then restore a backup and watch the message change. Click **CSV** again, then cancel a restore. The previous message should stay on screen.
