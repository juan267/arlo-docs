---
title: Harvest entries
description: Record what comes in from the field by scale or by counting units, from the web, a phone offline, WhatsApp or an import.
---

A harvest entry is what actually came in from the field: lot, group, unit, count and net weight. Arlo adds up each day's entries by lot and group and compares them with the [schedule](/en/harvest/scheduling/).

![Harvest entries list with filters, scale weights and net weight](../../../../assets/images/harvest/harvest-entries-en.webp)

## Record an entry

1. Go to **Data entry → Harvest Entries**.
2. Click **Add harvest entry**.
3. If the farm uses both flows, choose **With vehicle** or **Without vehicle**.
4. Choose the **Entry date**, the lot, the harvest group and the harvest unit.
5. Enter the **Harvest units**, a whole number.
6. With vehicle: choose the vehicle and enter the **Scale weight** and **Empty vehicle weight**. Without vehicle: check the **Net weight**.
7. Click **Save harvest entry**.

The day's actual harvest updates. If no cycle covers that day, Arlo [creates one](/en/harvest/cycles/).

**Scale ticket code** and **Field statement code** are optional.

If the lot is inside a [pre-harvest or re-entry interval](/en/applications/intervals/), Arlo shows a warning with the supply and the date the lot can be harvested from. **Save anyway** saves the entry marked **With warning**.

## Understand net weight

- **With vehicle**: scale weight − empty weight. A vehicle's first entry of the day asks for the empty weight; later entries that day copy it.
- **Without vehicle**: unit capacity × count. Correct it if a unit wasn't full.

## Record offline or on WhatsApp

In the [installed app](/en/getting-started/mobile-and-search/), the form works without internet. Entries show as **pending sync** and send on their own when the connection returns.

On [WhatsApp](/en/assistant/whatsapp/), write "harvest" and answer lot, group, unit and count; confirm with "yes". It creates an entry without a vehicle, so the **Without vehicle** flow must be on.

## Import past entries

1. Click **Import harvest entries**, then **Download template**.
2. Fill one row per entry: date and time, lot, group, unit and number of units.
3. Upload the file (CSV, XLSX or XLS).

Each row is an entry without a vehicle. The upload runs in the background and the result arrives by email. **Download current entries** exports the list in the same template.

## Edit or delete an entry

Use the pencil to edit (write permission) and the trash to delete (delete permission). Filter the list by date, vehicle, lot, group or week.

## Entries from statements

With **Create harvest entries from statements** on in [Statement settings](/en/statements/configuration/), each statement creates its entries when it leaves Draft, dated on the shipping date and tagged **Remisión**. While it's on, entries can't be created by hand, by import, by the Assistant or on WhatsApp.

:::note
[Bagging](/en/bagging/introduction/) counts bunches and doesn't create harvest entries. Harvest kg only come from this page or from statements.
:::

## Related

- [Harvest plan and inventory](/en/harvest/scheduling/)
- [Vehicles, units and groups](/en/harvest/setup/)
- [WhatsApp](/en/assistant/whatsapp/)
