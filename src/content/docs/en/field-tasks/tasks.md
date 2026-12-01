---
title: Field task catalog
description: Create your farm's field tasks with their unit, cost method and price, their default supplies, and your own units.
---

The catalog holds each kind of work your contractors do, with its unit and how it's paid. You use it when planning and logging work.

![Field task catalog with code, price and unit](../../../../assets/images/field-tasks/field-tasks-en.webp)

You need at least one [contractor](/en/field-tasks/contractors/) before you create the first field task on this page, and Field Tasks write permission.

## Create a field task

1. Go to **Farm → Field Tasks**.
2. Click **New Field Task**.
3. Enter the **Name**. It can't repeat among active field tasks.
4. Choose the **Default cost method**: **Task/output unit** (quantity × price) or **Work day** (work days × work-day rate).
5. Choose the **Unit**. If you pick jornal, the method is set to **Work day**.
6. Fill the **Price per {unit}**: leave it blank if the price changes each time, or enter 0 for unpaid work.
7. Click **Create Field task**.

Optional fields:

- **Code**: if you leave it blank, Arlo generates one. You can also use **Generate code**.
- **Recommended frequency (days)**: flags overdue lots in [Coverage](/en/field-tasks/reports/#review-a-field-tasks-coverage).
- **Tags**: group field tasks in cost reports. With Bagging on, the **Bagging** tag offers **Record Bagging** when you log on a bagging lot.

:::caution
The price is copied onto each cycle field task and log when it's created. If you change it later, it only applies to new work.
:::

## Add default supplies

On the field task's page, under **How it is done**, find the **Default supplies** card. Click **Add Supply** and enter the **Quantity**. These supplies fill the "Supply plan" when you schedule the task in a cycle, and the field task's supply exit. Requires the [Supplies](/en/supplies/introduction/) module.

## Set up a spray field task

A spray's supplies don't go in as default supplies: they go in a tank mix. Under **How it is done**, the **Mix rotation** card holds the tank mixes the field task alternates, in order. When editing the field task, **Default targets** says what it is sprayed against. See [Tank mixes and rotation](/en/applications/tank-mixes/).

## Assign machines

When editing the field task, the **Machines** field keeps the machines that do it, with one sprayer at most. They are filled in on each new log or exit of the field task. See [Machines on field tasks and exits](/en/machinery/field-work/).

## Manage units

Go to **Modules → Field Tasks → Units**. **Arlo's units** (tree, hectare, jornal, hour…) can't be edited.

- **Add unit**: lowercase, with the same word for one or many. It can't be called jornal or day.
- **Edit**: renames it. If you type another unit's name, you can **Merge**: its field tasks move to that unit, with no change to prices or quantities.
- **Delete**: only when no field task uses the unit.

## Import field tasks from Excel

1. On **Field Tasks**, click **Configure field tasks from Excel**.
2. Click **Download setup template** and fill it in.
3. Click **Upload and process setup** (.csv, .xlsx or .xls).

An existing code updates that field task. The result arrives by email. **Export current field tasks** downloads the catalog.

## Archive or reactivate a field task

Use **Archive** in the row. The task no longer appears in new plans, but its logs and supply exits are kept. To bring it back, go to the **Inactive** tab.

## Related

- [Contractors and crews](/en/field-tasks/contractors/)
- [Plan a field cycle](/en/field-tasks/cycles/)
- [Tank mixes and rotation](/en/applications/tank-mixes/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
