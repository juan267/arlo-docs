---
title: Application orders
description: Plan a spray as an application order, print it, and dispatch it from the warehouse in full or in parts.
---

An application order (`OA-`) is a planned spray: date, field task, lots, tank mix and tanks. It moves no stock and starts no pre-harvest interval until the warehouse dispatches it. Use it when the person who decides the spray is not the one who hands out the supplies.

Planning needs **Read** in Supplies and **Write** in Supplies, Field Tasks or Sanitation. Dispatching needs **Write** in Supplies.

## Plan an order

![Plan application form with the mix next in the rotation, two lots' tanks and the preview](../../../../assets/images/applications/plan-order-en.webp)

1. Go to **Data entry → Supply Exits** and click **Plan application**.
2. Choose the **Planned date**, the **Field task** and the **Lots**. The **Suggested contractor** and the **Sprayer** are optional.
3. Check the **Target (pest / disease)**.
4. Under **Application tank mix**, check the mix that came loaded, each lot's tanks and the doses, as when you [record an application](/en/applications/record/).
5. Click **Plan order**.

If stock falls short, the supply's row shows **Shortfall**; you can still plan.

## Plan from a cycle or from an alert

- **Field cycle, one order**: on the **Supplies** tab, click **Plan → Plan application**. Tick **Add the field task to the cycle** to schedule the work too.
- **Field cycle, several days**: in **Schedule labor**, choose **Tank mix** under **How the supplies are planned**. Arlo creates one order per day. See [Plan a field cycle](/en/field-tasks/cycles/#plan-a-spray).
- **Sanitation alert**: in **Reports → Sanitation**, the **Review first** card has **Schedule** on every lot with an alert and no application.

A cycle's orders count in its **Supply plan** and in its planned cost.

## Print or change an order

![A partial application order with its picking list, recipe per lot and the exit already dispatched](../../../../assets/images/applications/order-en.webp)

Open the order from the **To dispatch** tab:

- **Print PDF**: the order with no prices, with the picking list, the recipe per lot and three signatures.
- **Edit**: only while it is **Pending**.
- **Cancel order**, in the more-actions menu: only while it is **Pending**. The number is not reused.

## Dispatch from the warehouse

![Dispatch screen with the picking quantities, the locked recipe, the dispatch details and the lots to dispatch](../../../../assets/images/applications/dispatch-en.webp)

1. Go to **Data entry → Supply Exits**, **To dispatch** tab.
2. Click **Dispatch** on the order.
3. Check the real **Exited at** date and **Contractor**.
4. Under **Lots to dispatch**, untick the lots left for another day and adjust the **Actual tanks** if they changed.
5. Check **Warehouse picking quantities**: what leaves of each supply against its stock.
6. Click **Dispatch N lots**.

The warehouse doesn't change the doses: the recipe is set by the order. Each dispatch creates an [application](/en/applications/record/) (`SI-`) linked to the order, and its exit slip shows both numbers.

## Order statuses

| Status | When |
|---|---|
| **Pending** | Planned, nothing dispatched |
| **Partial** | Some lots dispatched |
| **Dispatched** | Every lot dispatched |
| **Closed** | Partial, closed with **Close order** without the remaining lots |
| **Cancelled** | Cancelled before dispatch |

If you discard a dispatched application, its lots go back to waiting for dispatch on the order.

## Change the numbering

In **Modules → Supplies → Settings**, the **Application orders** section has the **Application order number prefix** and the **Starting number**.

## Related

- [Record an application](/en/applications/record/)
- [Tank mixes and rotation](/en/applications/tank-mixes/)
- [Plan a field cycle](/en/field-tasks/cycles/)
- [Pre-harvest and re-entry intervals](/en/applications/intervals/)
