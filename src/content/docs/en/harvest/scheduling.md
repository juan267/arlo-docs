---
title: Harvest plan and inventory
description: Schedule a cycle's harvests and shipments, follow the inventory balance, and simulate changes before turning them into a plan.
---

Inside a [harvest cycle](/en/harvest/cycles/) you plan what each group harvests per day and how many kg go to each client.

![A cycle's harvest plan calendar with schedules by day, lot and group](../../../../assets/images/harvest/harvest-plan-en.webp)

## Schedule a harvest

1. Open the cycle in **Planning → Harvest Cycles**.
2. In **Harvest Plan**, click a day on the calendar or click **Plan Harvest**.
3. Choose the **Schedule Date** (inside the cycle), the lot, the harvest group and the harvest unit.
4. Enter the **Total Harvest Units**, a whole number.
5. Save.

The form shows the **Total Weight**. To edit or delete, click the schedule. **Print schedule PDF** prints the plan.

To record what was harvested, use **Record harvest entry** on the schedule: it opens the [entry](/en/harvest/entries/) with lot, group and date filled in.

:::note
On farms with [Bagging](/en/bagging/introduction/), schedules with the bunches due that week are written every Monday. A lot that already has a schedule that week is skipped. Adjust them here: Bagging never deletes them.
:::

## Plan a shipment

1. In **Shipments**, click a day or click **Plan Shipment**.
2. Choose the **Shipment Date**, the **Client** (active) and the **Crop Type**.
3. Enter the **Weight** and, optionally, a **Note**.
4. Save.

Each shipment shows its statement and fulfillment: **Fulfilled** (95–105%), **Partially Fulfilled**, **Unfulfilled** or **Over Delivered**.

## Create a shipment's statement

Click **Create statement** on the shipment, or **Create shipment statement** in the cycle header. A draft linked to the shipment opens; continue in [Create a statement](/en/statements/create/).

## Review the inventory balance

In **Overview**, the **Inventory Balance** shows each day: opening + harvest − sales = balance, actual and planned. Actual sales are pending or completed statements, by shipping date; planned sales are shipments.

- **Current plan** starts from today's actual inventory.
- **Original plan** shows the plan as scheduled.

**Download Excel** exports the table.

## Simulate changes

1. In the **Inventory Balance**, click **Simulate**.
2. Click cells to change each day's harvest and sales, or use **Add harvest** and **Add sales**.
3. Click **Convert to plan**.
4. Review the rows (**New**, **Updates**, **Deletes**) and assign a lot or client where missing.
5. Click **Create records**.

The simulation doesn't touch actual data until you create the records. Weights round to whole units; 0 kg deletes an existing schedule or shipment.

## Related

- [Harvest cycles](/en/harvest/cycles/)
- [Harvest entries](/en/harvest/entries/)
- [Create a statement](/en/statements/create/)
