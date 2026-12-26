---
title: "Export, print and backup"
subtitle: "App features · Extensions · Lesson 10"
---

# Export, print and backup

**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}

> **Key question:** Share table readings and make a backup the app can restore.


:::teacher-note

**In one sentence:** Share table readings and make a backup the app can restore.

**Students should be able to say:** I can export table data for another tool. I can restore a backup and test the status message.

**Width:** the unmarked parts are the floor every student does (predict, run, investigate and make). Typical adds the modify practice; wider adds the real-world contexts. They add contexts, not difficulty. Students work in the online tutorial alongside this sheet.

:::


## Try the finished feature

Click **CSV** and open the file. Find the two readings. Click **Backup**, then choose that JSON file with **Restore** and confirm in the dialog. Look for **Lab readings restored** below the table.

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Run

Try it on the board in the tutorial. Was your prediction right? What was different?

{{lines-2}}

## Check which file fits the job


:::keep-together

**Which file should someone use to restore their saved readings in this app?**

☐ The CSV file produced by the CSV button

☐ The Excel file produced by the Excel button

☐ The JSON file produced by the Backup button

:::


:::teacher-note

**Answer:** The JSON file produced by the Backup button

The app restores its saved data from a JSON backup. CSV and Excel let other tools use the table.

:::


## Make it yours with a clearer restore message

After the CSV download action, add a second action that sets `StatusText` to `"CSV requested"`. Click **CSV**, then restore a backup and watch the message change. Click **CSV** again, then cancel a restore. The previous message should stay on screen.

Work in the tutorial. Plan first: what will you change, and how will you test it?

{{box-4}}

## Exit ticket

:::keep-together

**Why does the confirmation belong in Backup is restored?**

{{lines-3}}

:::


:::teacher-note

**Answer:** That event fires after a restore succeeds, so cancelling the picker gives no success message.

:::

