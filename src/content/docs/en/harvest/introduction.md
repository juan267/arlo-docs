---
title: Harvest
description: Plan harvest by cycle, record what comes in from the field, and compare plan against actual, inventory and cost.
---

Harvest lets you plan how much each crew harvests per lot and day, record what comes in from the field, and compare plan against actual.

![An in-progress harvest cycle page, Overview tab, with costs, weights, performance and inventory balance](../../../../assets/images/harvest/harvest-cycle-en.webp)

## How it works

- Set up harvest units, harvest groups and, if you weigh on a scale, vehicles.
- Create a harvest cycle with its initial inventory and, optionally, prices.
- Schedule harvests and client shipments inside the cycle.
- Record harvest entries, by scale or by counting units.
- Review the cycle and the harvest reports.

On farms that use [Bagging](/en/bagging/introduction/), every Monday Bagging writes harvest schedules with the bunches due that week, and creates the harvest cycle if it's missing.

## Before you start

- The Harvest module is turned on by your farm's plan.
- You need at least one [lot](/en/getting-started/lots/), one harvest group and one harvest unit. See [Vehicles, units and groups](/en/harvest/setup/).
- To plan shipments, you need an active client.

## Common tasks

- [Create a harvest cycle](/en/harvest/cycles/)
- [Schedule harvests and shipments](/en/harvest/scheduling/)
- [Record harvest entries](/en/harvest/entries/)
- [View harvest reports](/en/harvest/reports/)

## Key concepts

- **Harvest cycle**: 1 to 4 consecutive weeks, Monday to Sunday. Cycles never overlap.
- **Harvest schedule**: the lot, group, unit and number of units planned for one day.
- **Harvest entry**: what came in from the field, with its net weight.
- **Harvest shipment**: kg of one crop type planned for a client on one day.

## Settings

In **Modules → Harvest → Settings**, owners and admins choose how entries are recorded (**With vehicle**, **Without vehicle** or both) and the **Preferred harvest cycle length (weeks)**, from 1 to 4. Save with **Save Settings**.

## Permissions

Viewing the pages needs Harvest read; creating and editing, write; deleting entries and cycles, delete; reports, the Harvest reports permission. See [Users and permissions](/en/getting-started/users-roles/).

## Related

- [From harvest to sale](/en/guides/harvest-to-sale/)
- [Bagging](/en/bagging/introduction/)
- [Statements](/en/statements/introduction/)
