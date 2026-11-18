---
title: Stock and rebalancing
description: Check each supply's stock today or on a past date, get expiration emails and correct stock with a rebalance.
---

The **Farm → Supplies** list shows each supply's stock and average price in both units. A warning icon flags supplies with products that are expired or expire within 30 days.

![Supply page with current stock and transaction history](../../../../assets/images/supplies/supply-detail-en.webp)

## Check a supply

1. Go to **Farm → Supplies**.
2. Click the supply.

The **Transaction History** lists entries (green), exits (red) and returns (blue). On the list, **Expiration status** filters what is expired or about to expire, and **Export current inventory** emails you the inventory.

## See stock on a past date

1. On the supply page, go to **Time Travel to Any Date**.
2. Pick a shortcut (**Today**, **1 Week Ago**…) or **Select Date**, then **View Inventory**.

The **Inventory as of** card shows that day's stock, **WAVCO Price** and **Total Value**.

## Get expiration emails

Every day at 7 AM, Arlo emails the **Email Reports** recipients with products that are expired or expire within 7, 15 or 30 days. Each product is emailed once per threshold. Set the recipients in [Alert settings and email reports](/en/alerts/settings/).

## Rebalance one supply

Rebalance when the physical count doesn't match Arlo. Owners and admins only, on supplies with movements; if a supply has none, set its [initial inventory](/en/supplies/catalog/).

1. On the supply page, click **Rebalance**.
2. Pick the **Rebalance date** (not in the future).
3. Enter the counted **Buying unit stock**. A negative value is allowed.
4. Enter the **Average buying price** per unit. It becomes the new WAVCO.
5. Tick the confirmation and click **Rebalance this supply**.

Movements on or before the date get the **Reference — not in stock/WAVCO** badge: they still count as purchases and cycle consumption, but no longer affect stock. Later exits are priced at the new WAVCO.

:::caution
A rebalance can't be undone. If the stock and price equal today's values, Arlo refuses it.
:::

## Rebalance many supplies from Excel

1. On **Farm → Supplies**, click **Rebalance Inventory**.
2. Click **Download Rebalancing Template**.
3. Enter the date (DD/MM/YYYY) in the top cell.
4. Change stock or price only on the supplies to rebalance. Unchanged rows are ignored; an empty yellow cell counts as zero.
5. Upload the file under **Select Rebalancing File** and click **Confirm and Rebalance**.

If one supply fails, none is rebalanced. You'll get an email with what was archived.

## Related

- [Supply entries](/en/supplies/entries/)
- [Supply exits](/en/supplies/exits/)
- [Keep your supply inventory accurate](/en/guides/supply-inventory/)
