---
title: Harvest cycles
description: Create a harvest cycle with its initial inventory and prices, read its page, and understand the cycles Arlo creates on its own.
---

A harvest cycle groups 1 to 4 consecutive weeks, Monday to Sunday: schedules, actual harvest, shipments, initial inventory and prices. Cycles never overlap.

![An in-progress harvest cycle page, Overview tab, with costs, weights, performance and inventory balance](../../../../assets/images/harvest/harvest-cycle-en.webp)

## Create a cycle

1. Go to **Planning → Harvest Cycles**.
2. Click **Add harvest cycle**.
3. Choose the **Cycle length (weeks)**, from 1 to 4.
4. In **Start week**, pick a free week. Weeks that have a cycle say **Taken**.
5. Check the suggested **Reference code**, such as HC-2026-W-33. You can change it; it must be unique.
6. Enter the **Initial inventory (kg)** for each crop type, or use **Reuse previous cycle ending stock**.
7. Save.

The cycle page opens. If a later week already has a cycle, the new one shrinks to the free weeks.

## Add prices

When you create or edit the cycle, turn on **Enable harvest pricing**. For each crop type choose **Per kg** or **Per harvest unit** and enter a price greater than 0. The cycle then shows **Planned cost** and **Actual cost**.

## Read the cycle page

The header shows the phase (**Planning**, **In Progress** or **Completed**), **Planned weight**, **Actual weight**, **Performance** and **On-hand Inventory**. It has three tabs:

- **Overview**: today's harvests and shipments, performance by lot, crop type and client, and the inventory balance.
- **Harvest Plan**: the schedule calendar.
- **Shipments**: planned deliveries to clients.

To work in each tab, see [Harvest plan and inventory](/en/harvest/scheduling/).

## Cycles created automatically

Arlo creates a cycle for the week when:

- you save a harvest entry on a day no cycle covers, from the form, an import, WhatsApp, the Assistant or a statement;
- [Bagging](/en/bagging/introduction/) writes its Monday schedules in a week with no cycle.

The cycle uses the preferred length from **Modules → Harvest → Settings** and has no prices. If the previous cycle ends the Sunday before, it copies that cycle's ending inventory.

Owners and admins get an email with a link to set prices. On WhatsApp, Arlo offers to copy the prices of the last priced cycle: reply yes. Imports send no notices.

## Edit or delete a cycle

Edit with the pencil on the header. The dates can't leave out an existing schedule. Delete (trash) works only if the cycle has no schedules and hasn't ended; you need delete permission on Harvest.

## Related

- [Harvest plan and inventory](/en/harvest/scheduling/)
- [Harvest entries](/en/harvest/entries/)
- [Harvest](/en/harvest/introduction/)
