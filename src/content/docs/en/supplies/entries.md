---
title: Supply entries
description: Record a purchase with its products, expiration dates and prices, and correct it later.
---

An entry is one purchase document (invoice or delivery note) with one product per supply bought. Each product adds stock and recalculates the WAVCO price. You need at least one [provider and one supply](/en/supplies/catalog/) and write permission in Supplies.

## Record a purchase

![Add Product form on a supply entry](../../../../assets/images/supplies/supply-entry-en.webp)

1. Go to **Data entry → Supply Entries**.
2. Click **New Supply Entry**.
3. Pick the **Supply provider**.
4. Enter the **Document number**.
5. Pick the **Entry date** (date and time).
6. Click **Create supply entry**. The entry page opens.
7. Click **Add Product**.
8. Pick the **Supply**, then enter the quantity in its buying unit and the **Price per** unit. The **Estimated total** updates as you type.
9. Save the product. Repeat steps 7 to 9 for each supply on the invoice.

When you save each product, stock goes up and the WAVCO price is recalculated. Creating the entry alone moves no stock.

You can also start from **Record Entry** on the supply list, the dashboard or Search.

:::tip
Enter the product's **Expiration date** if it has one. Exits use what expires first, and Arlo emails you when something is about to expire.
:::

## Correct an entry

- **Product**: use the pencil to edit it or the trash icon to delete it. Arlo recalculates the supply's whole history. Exits already recorded keep their price.
- **Header** (provider, number, date, notes): edit it from the entry. It doesn't recalculate anything.
- **Whole entry**: click the entry's trash icon and confirm.

If a change would leave stock negative and the farm doesn't allow it, Arlo refuses it and asks you to rebalance that supply.

:::note
Products recorded more than 6 months ago can't be edited or deleted. The limit counts from when they were saved, not from their date. Entries with products archived by a [rebalance](/en/supplies/stock/) can't be changed or deleted either.
:::

## Download entries

On the list, filter by date and provider. **Download Excel** asks for a date range and emails you the file, with the entries and their products.

## Related

- [Providers and catalog](/en/supplies/catalog/)
- [Supply exits](/en/supplies/exits/)
- [Stock and rebalancing](/en/supplies/stock/)
