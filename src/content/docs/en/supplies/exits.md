---
title: Supply exits
description: Record supplies applied on one or more lots, dispatch application orders, fill the form from an exit authorization and record returns.
---

An exit is one supply applied on one lot, for one field task, by one contractor. It removes stock and carries its cost to the lot. You need write permission in Supplies.

The page has two tabs: **To dispatch**, with the [application orders](/en/applications/orders/) waiting for the warehouse, and **Registered exits**.

## Record exits

![New supply exit form with contractor, field task, two lots and two supplies](../../../../assets/images/supplies/supply-exit-en.webp)

Every lot you pick receives every supply you add.

1. Go to **Data entry → Supply Exits**.
2. Click **New exit**.
3. Pick the **Contractor** and the **Field task**.
4. Check **Exited at** (defaults to now).
5. Tick the **Lots**, or add a block from **Lot blocks**.
6. Under **Entry mode**, leave **Direct quantities**.
7. Add supplies with **Add supply**, or bring in the field task's defaults with **Load defaults**.
8. Enter the quantity of each supply for each lot, in its consumption unit. **Apply to all lots** copies one value.
9. Click **Save exits**.

All the exits save or none do, and stock drops starting with what expires first. Without enough stock, the quantity is refused unless the farm allows negative stock.

:::caution
Each exit is priced at the WAVCO price at the moment you save, even if you enter a past date.
:::

## Record a spray

For a tank mix, choose **Tank mix / Application** under **Entry mode**: Arlo works out the quantities from the tanks and the doses. See [Record an application](/en/applications/record/). If the spray has an order, dispatch it from **To dispatch**.

## Fill the form from an exit authorization

It's the farm's own slip, on paper or PDF, listing the supplies that went out.

1. In **Attach exit authorization (optional)**, pick the PDF or a photo. It's attached at once.
2. Click **Fill from the file** and wait about 30 seconds.
3. Review the fields marked **From the file**: Arlo fills only empty date, lots and supplies.
4. Pick the contractor and field task, which are never filled, and click **Save exits**.

The farm has 50 AI file reads per day.

## Supply plan and "Not planned"

An exit counts against the cycle's **Supply plan** when the supply, field task and lot match. If not, it carries the **Not planned** badge. See [Plan a field cycle](/en/field-tasks/cycles/).

## Edit or delete an exit

Use the pencil or trash icon on the list. When editing:

- Changing the quantity adjusts stock and keeps the original unit cost.
- Changing the supply re-prices it at today's WAVCO; it isn't allowed if the exit has returns.

Deleting puts the stock back. Exits saved more than 6 months ago can't be edited or deleted.

## Return unused supply

1. Open the supply in **Farm → Supplies** and find the exit in the **Transaction History**.
2. Click **Return**.
3. Enter the **Return Quantity** and the **Return Date**.
4. Click **Create Return**.

Stock goes up at that exit's price. A return can't be deleted.

## Other ways to record

On [WhatsApp](/en/assistant/whatsapp/), send "supply exit" or forward the authorization. The [AI assistant](/en/assistant/overview/) can also propose exits.

## Related

- [Applications](/en/applications/introduction/)
- [Supply entries](/en/supplies/entries/)
- [Stock and rebalancing](/en/supplies/stock/)
- [Plan a field cycle](/en/field-tasks/cycles/)
