---
title: Indirect costs
description: Record farm overhead, one-time or recurring, and split it across lots by area.
---

An indirect cost is farm overhead, such as energy, internet or road maintenance. Arlo splits it across lots by area and shows it in the [Lot P&L](/en/costs/lot-pnl/). Only the owner and admins can see and edit indirect costs.

![List of indirect cost entries](../../../../assets/images/costs/indirect-costs-en.webp)

Every lot in the cost needs an area: its **Area (ha)** if greater than 0, otherwise the area of its map polygon.

## Record an indirect cost

1. Go to **Data entry → Indirect Cost**.
2. Click **Add cost**.
3. Enter the **Name** and choose the **Expense account**.
4. Enter the **Amount**, in the farm currency.
5. Check the **Date**: it sets the P&L period the cost lands in.
6. Under **Allocation**, choose **All Lots** or **Chosen Lots**. With chosen lots, tick **Include** on each lot or click a lot block.
7. Click **Save**.

Each lot gets its **Share** in the P&L, on the cost's date. The expense account comes from a fixed list and is only used to group and filter.

## Set up a recurring cost

1. In **Indirect Cost**, open the **Recurring** tab.
2. Click **Add recurring cost**.
3. Enter the **Name**, **Expense account** and **Default amount**.
4. Choose the **Frequency**: weekly, biweekly, monthly, quarterly or yearly.
5. Pick a date in **Starts on**. Leave **Ends on** blank if it has no end.
6. Choose the allocation and click **Save**.

Arlo creates one entry per period from the start date up to today, and adds each new one nightly. They show as **Recurring** in the **Entries** tab, and you can edit each one on its own. Changing the template doesn't change entries already created.

To pause it, untick **Active**; when you reactivate it, Arlo creates the missed periods. If you delete the template, past entries are kept.

:::caution
Shares follow each lot's current area. If you change a lot's area, its past indirect costs are re-split and the historic P&L changes.
:::

## FAQ

**Why can't I save?** A lot has no area, and its row is highlighted. Enter its hectares and click **Save area**; it's saved on the lot.

**Does a new lot join existing costs?** No, not even with **All Lots**. In a recurring cost it joins from the next period.

**How do I drop one period of a recurring cost?** Set its amount to 0. If you delete it while the template is active, Arlo recreates it that night.

**Why did a recurring cost stop generating?** A lot in its allocation has no area; a yellow alert names it. Once you fix the area, Arlo creates the missed periods.

## Related

- [Track your farm's costs](/en/guides/track-costs/)
- [Lot P&L](/en/costs/lot-pnl/)
- [Lots](/en/getting-started/lots/)
