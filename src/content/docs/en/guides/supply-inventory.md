---
title: Keep your supply inventory accurate
description: Record purchases, exits and returns, square the warehouse with a rebalance and get expiration emails.
---

This guide keeps Arlo's stock equal to your warehouse. By the end, every purchase will raise stock, every exit will lower it and carry its cost to the lot, and you'll know what to do when the physical count doesn't match.

## 1. Start from real stock

Create your providers and supplies, and load each supply's initial inventory with its average cost. Do it one by one in **Farm → Supplies → New Supply**, or with **Configure supplies from Excel** if there are many. Check the units and conversion before the first movement: they lock afterwards. See [Providers and catalog](/en/supplies/catalog/).

## 2. Record every purchase

Go to **Data entry → Supply Entries → New Supply Entry** and fill in the provider, invoice or delivery number and date. Creating the entry doesn't move stock yet: add each supply with **Add Product**, with its quantity and price. Each product raises stock and recalculates the weighted average cost (WAVCO). Enter the **Expiration date** if the product has one. See [Supply entries](/en/supplies/entries/).

To fix a purchase, edit or delete its products: Arlo recalculates the supply's history.

## 3. Record exits on time

Go to **Data entry → Supply Exits → New Supply Exit**. Pick the contractor, field task, date and lots, and enter each supply's quantity per lot. Each exit is priced at the WAVCO of the moment you save it, even with a past date, so record it the same day. If the warehouse hands out an exit authorization, attach it and use **Fill from the file**, or forward the photo on [WhatsApp](/en/assistant/whatsapp/). See [Supply exits](/en/supplies/exits/).

## 4. Return what wasn't used

If product is left over from an exit, record it as a return. Open the supply in **Farm → Supplies**, find the exit in **Transaction History** and click **Return**. The quantity goes back into stock at that exit's price. A return can't be deleted, so check the quantity before saving. See [Supply exits](/en/supplies/exits/).

## 5. Count the warehouse and rebalance

Compare the physical count with the stock in **Farm → Supplies**. To see stock on a past date, use **Time Travel to Any Date** on the supply's page. If it doesn't match, an owner or admin uses **Rebalance** on the supply with the date, the counted stock and the average price. For many supplies, **Rebalance Inventory** on the list works from an Excel template. See [Stock and rebalancing](/en/supplies/stock/).

:::caution
A rebalance can't be undone. Movements up to that date stay visible but no longer count toward stock and WAVCO.
:::

## 6. Watch expiration dates

Exits draw first from the purchase that expires soonest. Every day at 7 a.m., Arlo emails the recipients in **Settings → General → Email Reports** with stock that has expired or expires within 7, 15 or 30 days. On the supply list, a warning icon flags those supplies, and the **Expiration status** filter isolates them. See [Stock and rebalancing](/en/supplies/stock/).

## What to check every month

- In **Reports → Supplies**, purchases against consumption, and consumption by lot, field task and contractor.
- Supplies with the expiration icon.
- A physical count of your fastest-moving supplies, with a rebalance if needed.

## Related

- [Supplies](/en/supplies/introduction/)
- [Supply exits](/en/supplies/exits/)
- [Stock and rebalancing](/en/supplies/stock/)
- [Supply reports](/en/supplies/reports/)
