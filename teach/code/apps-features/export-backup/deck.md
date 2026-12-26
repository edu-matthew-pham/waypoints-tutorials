---
marp: true
theme: default
html: true
---

# Export, print and backup

App features · Extensions

<!-- Speaker note: Share table readings and make a backup the app can restore. About 20 minutes. -->

---

## Today

- I can export table data for another tool.
- I can restore a backup and test the status message.

<!-- Speaker note: Before class: Students need table rows and button events. Use the made-up data and a backup created in this practice app. Teacher: Print preview is enough. Teacher: The Readings table has Remember between visits turned on. -->

---

## Try the finished feature

Click **CSV** and open the file. Find the two readings. Click **Backup**, then choose that JSON file with **Restore** and confirm in the dialog. Look for **Lab readings restored** below the table.

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/export-backup/?full=step-2#step-2](https://tutorials.learningwaypoints.com/code/apps-features/export-backup/?full=step-2#step-2)

<!-- Speaker note: Turn on **Export & Backup**. Wire **CSV** to download the `Readings` table as CSV, **Excel** to download `"Readings"` as Excel, and **Print** to print `Readings`. Check that each output includes **Beaker A** and **Beaker B**. You can close the print preview after checking. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Try it

Open the lesson at this step and try it together.

[tutorials.learningwaypoints.com/code/apps-features/export-backup/?full=step-3#step-3](https://tutorials.learningwaypoints.com/code/apps-features/export-backup/?full=step-3#step-3)

<!-- Speaker note: Wire **Backup** to **Download backup (.json)** and **Restore** to **Restore backup (.json)**. When **Backup is restored**, set `StatusText` to `"Lab readings restored"`. App Builder also shows its own brief confirmation. Your label stays visible after that message fades. Test once with your own practice backup and confirm the restore. Open Restore a second time and cancel it. When does the confirmation appear? -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Check which file fits the job

**Which file should someone use to restore their saved readings in this app?**

- The CSV file produced by the CSV button
- The Excel file produced by the Excel button
- The JSON file produced by the Backup button

* Answer: The JSON file produced by the Backup button

<!-- Speaker note: The app restores its saved data from a JSON backup. CSV and Excel let other tools use the table. -->

---

<span style="background:#fef3c7; color:#1a1a1a; border:1.5px solid #f59e0b; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✍️ Activity</span>

## Make it yours with a clearer restore message

After the CSV download action, add a second action that sets `StatusText` to `"CSV requested"`. Click **CSV**, then restore a backup and watch the message change. Click **CSV** again, then cancel a restore. The previous message should stay on screen.

[Open this step](https://tutorials.learningwaypoints.com/code/apps-features/export-backup/?full=step-5#step-5)

<!-- Speaker note: For students who need more support: Start with CSV and open it as plain text to match the header and two rows to the table. For early finishers: Compare the spreadsheet output with the backup and explain who would need each. The hard part, on purpose: A click on Restore only opens the file picker. Ask students to cancel the picker and check whether it should change the status label. -->

---

<span style="background:#dcfce7; color:#1a1a1a; border:1.5px solid #22c55e; padding:6px 18px; border-radius:8px; font-size:1em; font-weight:500;">✅ Check</span>

## Exit ticket

**Why does the confirmation belong in Backup is restored?**

* That event fires after a restore succeeds, so cancelling the picker gives no success message.

<!-- Speaker note: Students answer on paper or a mini whiteboard before the reveal. Anyone who cannot answer needs the main idea again next lesson. -->
