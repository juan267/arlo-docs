---
title: Machine hours
description: How Arlo adds up each machine's hours, how to record an hour meter reading and how to read the History.
---

A machine's hours are what its hour meter shows. Arlo uses them for plans due by hours of use, such as the oil change. You need Write in Machinery to record readings.

## How Arlo counts the hours

Arlo takes the latest hour meter reading and adds the **Machine hours** of the [field task logs](/en/machinery/field-work/#on-a-field-task-log) of the following days. The **Hours** card says where they come from:

| The card says | What it means |
|---|---|
| "Reading of Nov 1 (1,238 h) plus 16 h from 3 logs" | The reading plus the logs after it. |
| "Reading of Nov 21 (870 h), no logs since" | The reading alone. |
| "Sum of 3 logs up to Nov 29, no reading" | The machine has no reading yet: these are only the logged hours. |
| "This machine has no hours." | Neither readings nor logs with hours. |

Without readings, the sum of logs isn't on the hour meter's scale. Record a reading when you start using Machinery.

## Record a reading

![Hours card with the hours to date and the Record new reading form, next to the History](../../../../assets/images/machinery/machine-en.webp)

1. Go to **Farm → Machinery** and open the machine.
2. On the **Hours** card, under **Record new reading**, pick the **Date**.
3. Enter the **Hours**: what the hour meter shows, or an estimate if the machine has none.
4. Click **Save reading**.

Arlo keeps two rules:

- **One reading a day.** If that day already has one, edit it in the **History**.
- **Readings never go down.** A reading can't be lower than an earlier one or higher than a later one. Arlo doesn't handle a replaced hour meter.

The **Machine hours** you enter when [recording maintenance](/en/machinery/records/) also count as that day's reading.

:::tip
For several machines at once, dictate the readings to the [AI Assistant](/en/assistant/overview/), for example: "today the Kubota shows 1,260 and the John Deere 875".
:::

## Read the History

A machine's **History** gathers everything that happened to it, grouped by month. Filter with **All**, **Maintenance**, **Uses** and **Readings**.

| Entry | What it shows |
|---|---|
| **Task log** | Field task, lot, who did it and "+4.5 machine h" if the log has hours. |
| **Supply exit** | Field task, lots and contractor of a supply exit that names the machine. Exits don't add hours. |
| **Hours reading** | Date and "1,238 h in total": the hour meter's total, not that day's hours. |
| Maintenance | Kind, what was done, who did it, the plans it completed and its hours. |

On a reading, **Edit** changes the date or the hours and **Delete** removes it. Deleting needs Delete in Machinery. A maintenance record's reading is changed from the record.

## Related

- [Machines on field tasks and exits](/en/machinery/field-work/)
- [Maintenance plans](/en/machinery/plans/)
- [Record maintenance](/en/machinery/records/)
