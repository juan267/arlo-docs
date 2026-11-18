---
title: From harvest to sale
description: Follow the fruit from the harvest cycle and its entries to the statement, the client settlement and the reports.
---

This guide follows the fruit from the lot to the client's payment. By the end you'll have harvest planned and recorded per cycle, each shipment with its statement, the price confirmed by the client settlement, and the numbers in your reports.

## 1. Prepare the catalogs

Harvest needs harvest groups (crews) and harvest units (crates, bins) with their capacity in kg. Vehicles are only needed if you weigh the truck on a scale. Statements need clients and crop qualities. You'll find them under **Modules → Harvest** and **Modules → Sales**. See [Vehicles, units and groups](/en/harvest/setup/) and [Clients and catalogs](/en/statements/clients/).

## 2. Create the harvest cycle and its prices

Go to **Planning → Harvest Cycles → Add harvest cycle**, pick the week and the length, and enter the initial inventory. Tick **Enable harvest pricing** and set a price per crop so harvest has a cost. On the **Harvest Plan** tab, use **Plan Harvest** to assign lot, group and units per day. If you record harvest in a week with no cycle, Arlo creates one without prices and emails owners and admins. See [Harvest cycles](/en/harvest/cycles/).

## 3. Record what comes in from the field

Go to **Data entry → Harvest Entries → Add harvest entry**. Choose **With vehicle** (scale weight minus empty vehicle) or **Without vehicle** (units times capacity). In the phone app the form works without internet, and on WhatsApp you just send «cosecha». See [Harvest entries](/en/harvest/entries/).

If your farm has **Create harvest entries from statements** on, don't record them by hand: Arlo creates them when each statement is issued. For plantain and banana, bunches in [Bagging](/en/bagging/introduction/) don't create kilos, so you still need harvest entries.

## 4. Plan shipments

On the cycle's **Shipments** tab, use **Plan Shipment** with client, crop type and weight. The **Inventory Balance** on the **Overview** tab shows, each day, opening inventory + harvest − sales, actual and planned. When the load leaves, **Create statement** on the shipment opens a statement already linked to it. See [Harvest plan and inventory](/en/harvest/scheduling/).

## 5. Issue the statement

Go to **Data entry → Statements → Create statement** and choose **With prices** or **Without prices**. Pick the client and the **Shipping date**, and add one line per lot and quality with its kg. Finish with **Complete**, or with **Mark as Pending** if you're waiting for the client settlement. A statement completed with prices is emailed as a PDF to the client. See [Create a statement](/en/statements/create/).

## 6. Close with the client settlement

When the client sends how it graded and paid, find the pending statement and use **Upload settlement**. Upload the PDFs or photos, click **Read settlement** and review each line: destination, kg, price and descarte reason. **Confirm and complete remisión** sets one price per kg (amount paid divided by kg shipped) and completes the statement. You can also forward the settlement on [WhatsApp](/en/assistant/whatsapp/). See [Client settlements](/en/statements/settlements/).

You need write permission on Statements and **Manage Prices**.

## 7. Review the results

- **Reports → Harvest**: actual harvest against plan, by lot and crew, and the loading cost. See [Harvest reports](/en/harvest/reports/).
- **Reports → Statements**: sales from completed statements by completion date, and the **Descarte** tab with the reasons that weigh most. See [Statement reports](/en/statements/reports/).
- **Farm → Lot P&L**: income, cost and net result per lot. See [Track your farm's costs](/en/guides/track-costs/).

## Related

- [Harvest](/en/harvest/introduction/)
- [Statements](/en/statements/introduction/)
- [Client settlements](/en/statements/settlements/)
- [Harvest plan and inventory](/en/harvest/scheduling/)
