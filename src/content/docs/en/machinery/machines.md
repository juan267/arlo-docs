---
title: Machines
description: Add your tractors, sprayers, implements and other machines with their maintenance plans, and duplicate, edit or archive a machine.
---

Each machine is listed once, with its kind, its details and the maintenance plans you want Arlo to remind you of. You need Write in Machinery.

## Add a machine

![New machine form with the Sprayer kind, the tank, the sprayer type and the suggested plans](../../../../assets/images/machinery/new-machine-en.webp)

1. Go to **Farm → Machinery** and click **Add machine**.
2. Under **1. What kind of machine is it?**, pick the kind. It can't be changed later.
3. Enter the **Name**.
4. On a sprayer, fill in the **Tank capacity (L)** and pick the **Sprayer type**.
5. Optional: open **Brand, model, serial or plate, year, photo and notes (optional)**.
6. Under **Maintenance plans**, tick the ones you want Arlo to remind you of.
7. Click **Save machine**.

## Machine kinds

| Kind | For | Plans Arlo suggests |
|---|---|---|
| **Tractor** | Pulls the implements and the towed sprayers. | Oil and filter change (every 250 h or 365 days); Air and fuel filters (every 500 h or 365 days) |
| **Sprayer** | Applications: towed, stationary, backpack, motorized backpack or drone. | Nozzle cleaning (every 30 days); Calibration (every 365 days) |
| **Implement** | Hitched to the tractor: flail mower, rotary cutter, harrow. | Hammer or blade change (every 150 h or 365 days) |
| **Other machine** | Brush cutter, chainsaw, pressure washer and other powered tools. | None |

## What each field means

| Field | What it is |
|---|---|
| **Name** | How the machine shows on logs, exits and reports. It can't repeat among active machines. |
| **Code** | Arlo generates it (`MACH-001`). You can change it when editing. |
| **Tank capacity (L)** | Sprayers only. The litres in a full tank; on a stationary sprayer, the tank or drum it usually draws from. The shortcuts fill 20, 200, 600 or 2,000 L. Arlo uses it to work out an [application's](/en/applications/record/) tanks. |
| **Sprayer type** | **Towed**, **Stationary**, **Backpack**, **Motorized backpack**, **Drone** or **Other**. |
| **Brand**, **Model**, **Serial or plate**, **Year** | Identify the unit. |
| **Photo** and **Notes** | A picture of the machine and anything you want to remember about it. |

Suggested plans arrive unticked: only the ones you tick are saved, and they start counting on the day you save the machine. **Add another plan** adds a row with a name, a kind and every how many hours or days. If you know when it was last done, edit the plan after saving. See [Maintenance plans](/en/machinery/plans/).

:::tip
With many machines, dictate the list to the [AI Assistant](/en/assistant/overview/): it creates several in one step and asks whether you want the suggested plans.
:::

## Review the list

The **Machines** tab groups machines by kind. Tractors and implements show their **Hours**, the age of the latest reading and each plan's progress. Sprayers show **Type**, **Tank**, **Nozzle cleaning** and **Calibration**.

Filter with **All**, **Overdue**, **Due soon** and **Archived**. A machine counts under the state of its most urgent plan.

## A machine's page

![A tractor's page with its details, its plans, its hours and the History](../../../../assets/images/machinery/machine-en.webp)

Click the machine's name to see:

- Its details, with **Edit**, **Duplicate** and **Archive**.
- **Maintenance plans**: each plan's state. See [Maintenance plans](/en/machinery/plans/).
- **Hours**: the hours to date and where they come from. See [Machine hours](/en/machinery/hours/).
- **History**: maintenance, uses and readings, newest first.

## Duplicate, edit or archive

- **Duplicate**: creates a machine with this one's details and plans, except the serial or plate and the photo. The plans start counting today. Use it for several units of the same model, and change the name.
- **Edit**: changes everything except the kind.
- **Archive**: the machine no longer shows on new logs and exits, and its plans stop warning. Its history is kept.
- **Reactivate**: on the **Archived** tab. Not possible if another active machine already uses its name or code.

Machines are never deleted.

## Related

- [Maintenance plans](/en/machinery/plans/)
- [Machine hours](/en/machinery/hours/)
- [Machines on field tasks and exits](/en/machinery/field-work/)
