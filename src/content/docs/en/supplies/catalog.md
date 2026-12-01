---
title: Providers and catalog
description: Create providers and supplies, set up many supplies from Excel and set initial inventory.
---

Before you record purchases you need at least one provider and one supply. You need write permission in Supplies.

![Supply list with stock and average price](../../../../assets/images/supplies/supplies-en.webp)

## Add a provider

1. Go to **Modules → Supplies → Providers**.
2. Click **Add Supply Provider**.
3. Enter the **Name** (unique on the farm). Email, Phone, Address, City and Document are optional.
4. Click **Create supply provider**.

You can edit a provider with the pencil icon, but not delete it. The **Inventario Inicial** and **Rebalanceo de Inventario** providers carry the **System** badge and can't be edited.

## Add a supply

1. Go to **Farm → Supplies** and click **New Supply**.
2. Enter the **Name** and **Code** (both unique). **Generate code** creates one.
3. Pick the **Buying unit** and the **Consumption unit**.
4. Enter the **Unit conversion**: how many consumption units are in one buying unit (1 sack = 50 Kg → 50). It's disabled if you pick **Same as buying unit**.
5. Click **Create supply**.

Optional: a photo, the **Data sheet** (PDF up to 10 MB), **Tags** to group supplies in reports, and the **Set initial inventory** section. Arlo saves names and codes in lowercase.

On an agrochemical, also fill in **Registration, pre-harvest and re-entry intervals**: active ingredient, registration number and the label's intervals. See [Pre-harvest and re-entry intervals](/en/applications/intervals/).

| Buying unit | Consumption unit |
|---|---|
| Bag, Small Bag, Kilogram, Sack, Roll, Canister, Liter, Gallon, Bottle, Container, Jar, Flask, Unit | cc, Kg, Gr, Meter, Lts, Unit, Same as buying unit |

:::caution
Once a supply has its first movement, its units and conversion are locked. To fix them, create a new supply.
:::

To delete a supply, use the trash icon on its page. It's archived: it leaves the lists and keeps its history.

## Set up many supplies from Excel

1. On **Supplies**, click **Configure supplies from Excel**.
2. Click **Download setup template**.
3. Fill code, name, units, conversion and up to 3 tags. A code that already exists updates that supply.
4. Optional: fill quantity, unit price and purchase date for the initial inventory of supplies without movements.
5. Upload the file under **Upload completed setup file** and click **Upload and process setup**.

You'll get an email with the supplies created and the inventory recorded.

## Set initial inventory

Initial inventory is the starting stock and average cost of a supply with no movements yet. You can set it when you create the supply, in the setup Excel, in the **Set Initial Inventory** step of the setup wizard, or on the **Set your starting inventory** card of the supply page.

It takes quantity, average cost per buying unit and purchase date (not in the future). It shows in the history as **Initial inventory**. You can edit or remove it until the supply has another movement; after that, correct it with a [rebalance](/en/supplies/stock/).

## Related

- [Supplies](/en/supplies/introduction/)
- [Supply entries](/en/supplies/entries/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
