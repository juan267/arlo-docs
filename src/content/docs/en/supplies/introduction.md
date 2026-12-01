---
title: Supplies
description: Track the stock and average cost of fertilizers, agrochemicals and other inputs, from the purchase to the lot.
---

Supplies tracks the stock and average cost of every supply. Each exit is costed automatically, and that cost reaches field cycles, Lot P&L and reports.

![Supply list with stock and average price](../../../../assets/images/supplies/supplies-en.webp)

## How it works

- An **entry** (purchase) adds stock and recalculates the WAVCO price.
- An **exit** removes stock and carries its cost to the lot, field task and contractor.
- Unused quantity from an exit comes back as a **return**.
- A **rebalance** corrects stock from a physical count.

## Before you start

- Your farm's plan includes Supplies, and the **Currency** is set in **Settings → General → Farm**.
- To record exits you need lots, [contractors](/en/field-tasks/contractors/) and [field tasks](/en/field-tasks/tasks/).
- The Supplies card on the dashboard opens **Supplies Setup**: providers, supplies and initial inventory.

## Common tasks

- [Providers and catalog](/en/supplies/catalog/): create providers and supplies.
- [Supply entries](/en/supplies/entries/): record a purchase.
- [Supply exits](/en/supplies/exits/): record exits and returns.
- [Applications](/en/applications/introduction/): tank mixes, application orders, pre-harvest and re-entry intervals.
- [Stock and rebalancing](/en/supplies/stock/): check and correct stock.
- [Supply reports](/en/supplies/reports/): purchases, consumption and value.

## Key concepts

- **Buying unit / Consumption unit**: how you buy the supply (Sack) and how you apply it (Kg).
- **Unit conversion**: consumption units in one buying unit (1 sack = 50 Kg).
- **WAVCO Price**: weighted average cost. It prices exits.
- **Expiration date**: optional per purchase. Exits use what expires first.

## Settings and permissions

**Modules → Supplies → Settings** has one switch, **Allow Negative Supply Stock**, off by default. While it's off, Arlo refuses anything that would push stock below zero.

The permissions are **Read**, **Write**, **Delete**, **View Reports** and **See Prices**. Settings and rebalancing are for owners and admins only. See [Users and permissions](/en/getting-started/users-roles/).

## Related

- [Keep your supply inventory accurate](/en/guides/supply-inventory/)
- [Track your farm's costs](/en/guides/track-costs/)
- [Plan a field cycle](/en/field-tasks/cycles/)
