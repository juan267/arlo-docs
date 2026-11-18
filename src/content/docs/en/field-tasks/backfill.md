---
title: Load past logs
description: Upload the field work you keep in Excel, review it and save it as logs with their cost.
---

If you keep your field work in Excel, a log backfill turns it into logs with their cost. Nothing is saved until you review and confirm it.

![First step of a log backfill: download the template and upload the file](../../../../assets/images/field-tasks/log-backfill-en.webp)

You need Field Tasks write permission and price visibility.

## Upload the file

1. Go to **Data entry → Field logs** or **Planning → Field Cycles**.
2. Click **Load logs from Excel**.
3. Click **Download template**. It has lists of your contractors, field tasks and lots.
4. Fill one row per contractor, field task and lot, with **Date**, **Quantity** and **Unit price**. For a week total, leave the date empty and fill **Year** and **Week**.
5. Click **Upload and review**.

A contractor or field task that isn't in the list is created when you confirm. A new field task also needs its unit. Lots are never created.

:::note
Only .xlsx files, up to 10 MB and 5,000 rows. Future dates and weeks aren't accepted.
:::

## Review and save

The review shows **Logs to save**, **Period**, **Total cost** and what will be created. Fix the **Rows with errors** in the file and upload it again.

Some rows are held until you answer a question:

- An unknown contractor, field task or lot, or a row with no lot.
- A unit that differs from the field task's.
- A name that is both a contractor and a group.
- A total that differs from what's already logged: choose **Log the difference** or **Log nothing**.

Any question accepts **Discard these rows**. You can save the rest and answer later.

Click **Save N logs**. Each row becomes a log at its own price, on its date or the Monday of its week. Work already logged is skipped, so uploading the same file twice adds nothing.

Rows for a group or an open assignment are only compared with what's logged: they never save new work.

## Undo or discard a backfill

- **Undo this backfill** deletes its logs, even if they were edited since. Created contractors and field tasks are kept.
- **Discard this backfill** removes an upload you didn't confirm.

Find your uploads under **Earlier backfills**.

## Related

- [Log field work](/en/field-tasks/log-work/)
- [Plan a field cycle](/en/field-tasks/cycles/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
