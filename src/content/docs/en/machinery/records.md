---
title: Record maintenance
description: Record a machine's maintenance, repairs, cleanings and calibrations, restart its plans and download the service record in Excel.
---

A maintenance record is work done on a machine: maintenance, a repair, a cleaning or a calibration. It restarts the plans it fulfils and goes into the machine's service record. You need Write in Machinery.

## Record from a plan

The quick way when the work is a plan's.

![A plan's Record dialog with the date, the machine hours, what was done, who did it and the files](../../../../assets/images/machinery/plan-dialog-en.webp)

1. Open the machine in **Farm → Machinery**.
2. On the plan, click **Record**. The kind is fixed and **What was done** comes with the plan's name.
3. Check the **Date** and enter the **Machine hours** if you have them.
4. Optional: **Done by** and **Files**.
5. If the machine has other plans of the same kind, tick under **Also completes** the ones this work covered.
6. Click **Save**.

The plan counts again from the date you entered. To add notes, use **Open the full form**.

## Record with the full form

Use it for a repair, for work that covers several plans or for work with no plan.

![Record maintenance form for a cleaning with the Nozzle cleaning plan ticked](../../../../assets/images/machinery/record-form-en.webp)

1. Go to **Farm → Machinery**, **Maintenance** tab, and click **Record maintenance**. From a machine's page, the button on the **History** brings the machine already chosen.
2. Fill in the fields.
3. Click **Save maintenance record**.

| Field | What it is |
|---|---|
| **Machine** | The machine the work was done on. Active machines only. |
| **Date** | The day it was done. Today or earlier. |
| **Kind** | **Maintenance**, **Repair**, **Cleaning** or **Calibration**. |
| **Plans it fulfils** | The machine's plans of that kind, with their state. Tick the ones this work covers: they show **Restarts** and count again from this date. A repair completes no plans. |
| **What was done** | Required. For example "Engine oil and filter change". |
| **Done by** | A worker, a workshop or the dealer. Required on a calibration. |
| **Machine hours** | What the hour meter shows that day, not how long the job took. Arlo shows the hours it has. Saved as that day's reading. |
| **Files** | The invoice, the calibration sheet or a photo (PDF, JPEG, PNG or WebP). Attached as soon as you pick it. |
| **Notes** | Parts used, remarks or follow-up reminders. |

If a completed plan counts by hours and you don't enter them, Arlo uses the machine's hours that day.

## Review maintenance records

![Maintenance tab with the filters, the Last 12 months grid and the table](../../../../assets/images/machinery/records-en.webp)

The **Maintenance** tab of **Farm → Machinery** shows:

- **Filters**: **Date** (**Today**, **This week**, **This month**, **From** and **To**), **Machine** and **Kind**.
- **Last 12 months**: one row per machine and a letter per record in its month (**M** maintenance, **R** repair, **Cl** cleaning, **Ca** calibration), with its **Most urgent plan**. It follows the machine and kind filters; the date filter applies only to the table.
- **The table**: **Date**, **Machine**, **Kind**, **What was done**, **Done by**, **Hours**, **Plans completed** and **Files**.

**Download Excel** downloads the filtered table: the service record audits ask for.

## Edit or discard

Use the pencil in the table or **Edit** in the **History**: a record can be edited at any time. **Discard** takes it out of the history: the plans it completed count again from the time before, and its hours reading is removed. Discarding needs Delete in Machinery.

:::tip
You can also tell the [AI Assistant](/en/assistant/overview/): "yesterday the workshop changed the Kubota's oil, it showed 1,260 hours".
:::

## Related

- [Maintenance plans](/en/machinery/plans/)
- [Machine hours](/en/machinery/hours/)
- [Exports](/en/advanced/exports/)
