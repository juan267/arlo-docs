---
title: Bagging
description: Count the bunches you bag each week by ribbon, and know how many are still in the field, which are due and what kg are coming.
---

Bagging is for plantain and banana farms: you count the bunches bagged per week and ribbon, and subtract the ones harvested or lost.

![Bagging grid with bunches bagged, harvested, lost and in field by lot, week and ribbon](../../../../assets/images/bagging/bagging-en.webp)

## How it works

- In **Data entry → Bagging**, tab **Grid**, you record bagging by lot, week and ribbon.
- When bunches are harvested or lost, you subtract them from their cohort.
- **Harvest and projection** shows what's due in the next 4 weeks.
- Every Monday, Bagging writes the week's projection as harvest schedules.

## Before you start

- A plantain or banana [lot](/en/getting-started/lots/). Bagging appears on its own; when you save the first lot, Arlo creates the ribbons and the unit «Racimo plátano» or «Racimo banano».
- The [Harvest](/en/harvest/introduction/) module turned on.
- For the Monday schedules, a harvest group.

## Key concepts

- **Cohort**: the bunches bagged on one lot, in one week, with one ribbon.
- **In field**: bagged − harvested − lost.
- **Expected harvest**: bagging week + **Weeks to Harvest**.
- **Write off**: close a cohort whose leftover bunches nobody will count.

Cohort statuses: **Expected harvest**, **Ready to harvest**, **Needs review** (4 weeks late with bunches in field), **Finished**, **Written off** and **Over-counted**.

## Settings

In **⋯ → Settings**, owners and admins set per crop the **Weeks to Harvest**, **Bunch Unit**, **Bunch Weight** and **Harvest Days**. The weeks move the expected harvest of open cohorts; the weight also changes the unit's capacity in Harvest.

## Effect on Harvest

- The Monday schedules go into the week's harvest cycle. If there's no cycle, Arlo creates it.
- Harvested bunches don't create kg harvest entries. Kg still come from [Harvest entries](/en/harvest/entries/) or statements.

## Permissions

Viewing needs Harvest read; recording, write; deleting entries, delete. See [Users and permissions](/en/getting-started/users-roles/).

## Related

- [Record bagging, harvest and losses](/en/bagging/record/)
- [Bagging reports](/en/bagging/reports/)
- [Harvest plan and inventory](/en/harvest/scheduling/)
