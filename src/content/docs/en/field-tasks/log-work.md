---
title: Log field work
description: Log field work as it's done, with or without a plan, and review, edit or export the farm's logs.
---

A log is work done: date, lot, who, quantity and cost.

You need Field Tasks write permission.

## Log work done

![Log field work form with field task, lot, contractor and quantity filled in](../../../../assets/images/field-tasks/quick-log-en.webp)

1. Go to **Data entry → Field logs** and click **Log field work**. It's also in **Search…**.
2. Choose the **Date**.
3. Choose the **Field task**. If it's new, set its **Unit** and how it's **Paid**.
4. Choose the **Lot**.
5. Choose the **Contractor or group**. If it's new, say whether it's **A contractor** or **A contractor group**.
6. For a group, tick the **Participants** who worked.
7. Fill **Units completed** and **Task unit price**, or **Jornales** and **Labor rate**.
8. Click **Log work**.

Optional: **Notes** and **Supply exits**, which are recorded as unplanned exits.

If the field task has machines, check **Machines** and enter the **Machine hours**: they are added to each machine's hour counter. See [Machines on field tasks and exits](/en/machinery/field-work/).

If the lot is inside its [re-entry interval](/en/applications/intervals/), Arlo warns you; **Save anyway** logs it all the same.

When you save, the log goes to that date's cycle, which Arlo creates if none exists. It adds to the matching planned task that day, or to an open assignment. If there's none, Arlo creates an **Unplanned** task.

## Log progress on a planned task

1. Open the cycle in **Planning → Field Cycles**.
2. On the **Week** tab, click the task's day.
3. Fill the **Completed quantity** and **Price per unit**, or the **Jornales** and **Work-day rate**.
4. In **Workers**, untick anyone absent. On an open assignment, tick who worked.
5. Click **Save Log**.

The task's progress, status and cost update. Open assignments can only be logged from the cycle.

:::caution
The date must fall between the cycle start and 5 days after its end. On a multi-day task, it must fall on one of the task's days.
:::

## Find and export logs

![Field logs page with filters and the list of logs](../../../../assets/images/field-tasks/field-logs-en.webp)

**Data entry → Field logs** lists the farm's logs. Filter by **From**, **To**, **Field task**, **Lot**, **Contractor** and **Field cycle**. **Updated by** shows who last saved it and from where (Web, WhatsApp, Assistant…).

**Export to Excel** downloads the filtered logs, up to 5,000 rows. The cost column and the export need price visibility.

## Edit or delete a log

In the row, click **View on the cycle field task**. Edit or delete the log under **Daily Progress**. Deleting needs Field Tasks delete permission.

## Log on WhatsApp or with the Assistant

- On [WhatsApp](/en/assistant/whatsapp/), send «labor» and answer: day, lot, field task, who worked and quantity.
- The [AI assistant](/en/assistant/overview/) logs work and creates missing field tasks or contractors. It saves only after you confirm.

## Related

- [Plan a field cycle](/en/field-tasks/cycles/)
- [Load past logs](/en/field-tasks/backfill/)
- [Contractors and crews](/en/field-tasks/contractors/)
