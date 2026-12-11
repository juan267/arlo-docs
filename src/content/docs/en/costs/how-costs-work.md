---
title: How Arlo calculates costs
description: Where each of a lot's costs and income comes from, how it is calculated, which date it counts on and how it shows in the Lot P&L.
---

Arlo calculates your farm's costs from what you already record in each module: field work, supply exits, harvest entries, statements and indirect costs. You don't enter them twice. This page explains how each one is calculated and where you see it.

## The general idea

Each lot is a cost center: every income and every cost ends up on a lot, and the farm is the sum of its lots.

**Net result = Income − Direct costs − Indirect cost**

- **Direct costs**: labor, supplies and harvest. They go to the lot where they happened.
- **Indirect cost**: the farm's overhead. It is split across lots by area.

Each item counts on the date it happened, and a module you don't use adds 0.

## Labor

It comes from **Field logs**. Each log says which task was done, on which lot, by whom and how much. It counts on the log date.

### Contractors

Each task is paid one of two ways:

- **Per task unit**: quantity × the task's price. For example, 300 trees × $1,500 = $450,000.
- **Per work day**: work days × the worker's work-day rate. If they have no rate of their own, the farm's default from **Field Tasks Configuration** is used. If the log names several workers, each adds their work days times their rate.

The price and the rate are stored on the log. If they change later, what was already logged doesn't. A log with no price costs 0.

### Salaried employees

A worker whose **Pay kind** is **Employee** is on the farm's payroll. You only record their **Monthly salary**: what they cost the farm each month, as one figure including benefits and social security. A raise is recorded with **Record a raise**, from a month on.

![Employee worker with their salary, work-day rate and the cost of each month](../../../../assets/images/costs/worker-salary-en.webp)

This is how the salary is split:

1. **The salary accrues day by day.** A period covers only the days it spans: the current month runs to today, and the first and last months as an employee are prorated.
2. **Days worked are counted.** On a per-work-day task, their work days. On per-unit tasks, each date with a log counts as one day, less the work days they logged that date; if they did several that day, the day is shared equally.
3. **Days worked go to the tasks.** Each day is worth the salary ÷ **Work days per month**, a **Field Tasks Configuration** setting (30 by default). That is also the employee's **Work-day rate**, which Arlo calculates: you don't type it.
4. **The rest is split by area.** Days with no logged work show as **Unlogged salary** and are split across all the farm's lots by area. If they worked more days than the work days per month, the whole salary goes to the tasks.

In the screenshot, in November Óscar worked 16 of 30 days on a $2,400,000 salary. Each day is worth $80,000: $1,280,000 goes to the tasks he did (4 days of brush cutting carry $320,000) and $1,120,000 is split by area.

If a month's pay was different, click **Edit** on that month under **Months** and enter what was paid. Arlo recalculates that month; the salary and the work-day rate don't change.

When you save a salary, Arlo recalculates the value of the employee's per-work-day logs from the salary's month on, and asks you to confirm how many logs change. Field cycles show that **work value** to compare it with the budget; the P&L and the reports use the salary. Who sees and edits salaries is set by the **See Salaries** and **Manage Salaries** permissions.

### Review employee productivity

In **Reports → Field Tasks**, the **Employee productivity** tab shows each month's **Accrued salary**, the **Days worked** against the work days per month, the **Cost on tasks** and what was left as **Unlogged salary**. Expand an employee to see their tasks, or use **Download Excel**.

![Employee productivity tab of the field tasks report](../../../../assets/images/costs/employee-productivity-en.webp)

## Supplies

- **Purchases**: each **Supply Entry** with a price updates the supply's **WAVCO Price**, its weighted average cost: the value in stock plus the purchase's, divided by the quantity in stock plus the quantity bought.
- **Exits**: each **Supply Exit** carries its lot and its task. It costs quantity × the supply's average cost at the moment you save the exit. A later purchase doesn't change exits already saved, so record them on time.
- The cost reaches the lot on the exit date, not when the supply is bought. What stays in the warehouse is inventory, the supply's **Total Value**.

![A supply's inventory with its WAVCO price and the history of purchases and exits](../../../../assets/images/costs/supply-average-cost-en.webp)

## Harvest

- **Picking**: on each harvest cycle, **Enable harvest pricing** gives each crop a price **Per kg** or **Per harvest unit** (crate, bunch). Each harvest entry costs its kilos or units × that price, using the cycle that covers its date, and goes to its lot. Without a price, picking adds no cost, and cycles Arlo creates on its own have no prices.
- **Loading**: if the farm sets a rate in **Reports → Harvest**, tab **Loading Cost Report**, **Manage Rates**, rate × kilos is added for each completed statement, at the rate in force when it was completed.

![A cycle's harvest prices, per kg or per harvest unit](../../../../assets/images/costs/harvest-prices-en.webp)

## Indirect costs

These are expenses that don't belong to a field task: utilities, leases, maintenance, insurance, administration. Each one has an **Expense account**, a **Date** and an **Allocation**: all lots or the ones you choose. Arlo splits it across those lots by area. Repeating ones, such as monthly internet, are created as recurring and generate themselves. See [Indirect costs](/en/costs/indirect-costs/).

## Income

It comes from completed statements: what each lot sold, at its price, on the date the statement was completed. Drafts, pending and cancelled statements don't count. If the farm requires client settlements, the price comes from the confirmed settlement.

## How it shows in the Lot P&L

In **Farm → Lot P&L**, expand a lot to see where its result comes from: **Sales**, **Labor**, **Supplies**, **Harvest** and **Indirect Cost**. Under **Labor**, **Logged labor** is the cost of the tasks (contractors and the worked part of salaries) and **Salary not covered by logged labor** is the part of salaries split by area.

![Expanded lot in the Lot P&L with the labor detail](../../../../assets/images/costs/lot-pnl-detail-en.webp)

The indicators are calculated like this:

- **Cost/kg**: (direct costs + indirect cost) ÷ kilos harvested.
- **Cost/ha** and **Net/ha**: total cost or net result ÷ the lot's area. In the farm totals only active lots count: those with income, direct costs or kilos in the period.
- **Margin**: net result ÷ income.

## When each item counts

| What | Date that counts |
|---|---|
| Labor | The log date |
| Salary | Every day of the month, in equal parts |
| Supply | The exit date |
| Picking | The harvest entry date |
| Loading and income | The date the statement was completed |
| Indirect cost | Its **Date** |

## Avoid counting twice

- Field workers' pay goes in their salary, not in indirect costs. **Personnel expenses** is only for administration and office staff.
- Harvest isn't linked to workers. If salaried employees also pick, leave that crop unpriced on the cycle; otherwise both their salary and the picking count.

## Related

- [Track your farm's costs](/en/guides/track-costs/)
- [Lot P&L](/en/costs/lot-pnl/)
- [Indirect costs](/en/costs/indirect-costs/)
- [Contractors and crews](/en/field-tasks/contractors/)
