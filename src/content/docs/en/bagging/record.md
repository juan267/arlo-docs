---
title: Record bagging, harvest and losses
description: Record the bunches bagged, harvested and lost in each cohort, correct entries, write off cohorts and import the ones already in the field.
---

Record the bunches you bag, harvest or lose in **Data entry → Bagging**, or on the lot's **Bagging** tab. You need write permission on Harvest.

## Record bagging

![Record Bagging form with the lot, week, ribbon color and bunches bagged](../../../../assets/images/bagging/bagging-entry-en.webp)

1. Click **Record Bagging**.
2. If there are several bagging lots, choose one in **Which Lot?**.
3. Choose the **Bagging week**.
4. Choose the **Ribbon Color**. **+ New ribbon** creates one without leaving the form.
5. Enter the **Bunches bagged**.
6. Click **Save Bagging**.

:::caution
If the ribbon still has bunches in the field from an earlier cohort on the same lot, you'll see **Ribbon reused on …**: field workers won't be able to tell them apart. To save anyway, click **Save anyway**.
:::

If a [field task](/en/field-tasks/tasks/) has the «Embolse» / "Bagging" tag, logging it on a bagging lot makes Arlo ask **Record the Bagging?** and fills in the count.

## Record harvested bunches

1. Click **Record harvested Bunches** and choose the lot if asked.
2. Choose the **Date** they were harvested.
3. Enter how many bunches were harvested from each cohort. If a ribbon is on several cohorts, one says **oldest**.
4. Click **Save Bunches**.

If the lot is inside a [pre-harvest or re-entry interval](/en/applications/intervals/), Arlo asks you to confirm before saving.

Counting more than what's in the field leaves the cohort **Over-counted**. This doesn't create kg harvest entries or change the cycle or inventory; record the kg in [Harvest entries](/en/harvest/entries/).

## Record losses

Use **Record loss** with the same steps, choose a **Reason (optional)** such as **Fallen / toppled**, and click **Save loss**.

## Record the average bunch weight

In **Harvest and projection**, click **+ weight** under a harvested week, enter each lot's **Average weight** in kg and save. A lot without a weight uses the crop's **Bunch Weight**.

## Correct or delete entries

Click a cohort in the **Grid** to see its **Entries** and edit them. Deleting needs delete permission. The last bagging entry of a cohort with harvests or losses can't be deleted.

## Write off a cohort

Do it when a **Needs review** cohort has bunches nobody will find. First, record the harvests and losses you know about.

1. In the cohort, click **Write off**.
2. Enter the **Note**.
3. Click **Write off**.

The bunches move to **Written off**, the ribbon is free again on the lot, and the entries lock. **Reopen** undoes it. To write off several, use **Review and write off** on the Grid (delete permission).

## Import cohorts already in the field

1. Go to **⋯ → Import opening cohorts** and click **Download template**.
2. Fill one row per cohort: lot, bagging year and week, ribbon, bunches bagged, harvested and lost to date.
3. Choose the **File** and click **Upload**.

The upload runs in the background; reopen the sheet to see the **Last upload** and its errors.

## Related

- [Bagging](/en/bagging/introduction/)
- [Bagging reports](/en/bagging/reports/)
- [Harvest entries](/en/harvest/entries/)
