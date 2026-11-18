---
title: Track your farm's costs
description: What to record in each module so the Lot P&L shows complete income, costs and net result.
---

By the end of this guide, the **Lot P&L** will show the result of every lot. You don't enter costs twice: Arlo takes them from what you already record in each module.

![Lot P&L with total cards and profitability map](../../../../assets/images/costs/lot-pnl-en.webp)

## Where each number comes from

| Line | Comes from | Date that counts |
|---|---|---|
| Income | Completed statements | Completion |
| Labor | Field logs | Log |
| Supplies | Exits, at weighted average cost (WAVCO) | Exit |
| Harvest | Harvest entries × cycle price, plus loading | Entry; loading, the statement's completion |
| Indirect Cost | The lot's share | Cost date |

Net result = income − labor − supplies − harvest − indirect cost. A module you don't use adds 0.

## 1. Check your lots' area

Indirect costs are split by area. Arlo uses the lot's **Area (ha)** if it is above 0; otherwise, the boundary's area. Changing the area re-splits the lot's past indirect costs, so historic P&L figures change. See [Lots](/en/getting-started/lots/).

## 2. Log field work with a price

Each log adds its cost to the lot on the log date. Use **Data entry → Field logs → Log field work**. The price is copied from the field task or from the contractor's work-day rate; a log with no price costs 0. See [Log field work](/en/field-tasks/log-work/).

## 3. Record supply purchases and exits

Purchases with prices, in **Data entry → Supply Entries**, give each supply its average cost (WAVCO). Each exit with its lot, in **Data entry → Supply Exits**, counts on its exit date. It is priced at the WAVCO of the moment you save it, so record it on time. See [Supply exits](/en/supplies/exits/).

## 4. Price your harvest

Each harvest entry is multiplied by the price of the cycle that covers its date. On the cycle (**Planning → Harvest Cycles**), tick **Enable harvest pricing** and price every crop, **Per kg** or **Per harvest unit**. Without a price, harvest costs 0, and cycles Arlo creates on its own have no prices. See [Harvest cycles](/en/harvest/cycles/).

Loading is the kg on completed statements times the rate in force. An owner or admin sets it in **Reports → Harvest**, tab **Loading Cost Report**, **Manage Rates**.

## 5. Complete statements with prices

Income is the lines of **completed** statements, per lot. It counts on the day they were completed, not the shipping date; drafts, pending and canceled statements don't count. If you complete one without prices, add them with **Set prices**. If your farm requires client settlements, the price comes from the confirmed settlement. See [Create a statement](/en/statements/create/).

## 6. Record indirect costs

Expenses like power, internet or office payroll go in **Data entry → Indirect Cost → Add cost**. Pick the **Expense account**, the amount and the **Date**, which decides the period. Under **Allocation**, choose **All Lots** or **Chosen Lots**; Arlo splits by area. For fixed expenses, use the **Recurring** tab. See [Indirect costs](/en/costs/indirect-costs/).

:::note
Only owners and admins record indirect costs. A lot created later doesn't join costs already saved; on a recurring cost, it joins from the next period.
:::

## What to check every month

- In **Farm → Lot P&L**, pick **Last Month** under quick filters.
- Look for lots with kilos but no harvest cost, or costs but no income: usually a cycle with no prices or statements not completed.
- Expand a lot to see the detail, and use **Compare with → Previous period** to see the trend.

## Who can see the P&L

Owners and admins, and anyone with **View Reports** on Harvest, Field Tasks, Supplies and Statements plus **See Prices**. The organization **P&L report** is for owners and admins only. See [Users and permissions](/en/getting-started/users-roles/).

## Related

- [Lot P&L](/en/costs/lot-pnl/)
- [Indirect costs](/en/costs/indirect-costs/)
- [Log field work](/en/field-tasks/log-work/)
- [Supply exits](/en/supplies/exits/)
