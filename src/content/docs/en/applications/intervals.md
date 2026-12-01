---
title: Pre-harvest and re-entry intervals
description: Set each supply's pre-harvest and re-entry intervals, and see where Arlo warns before anyone harvests or enters a freshly sprayed lot.
---

The pre-harvest interval is the number of days between applying a supply and being able to harvest the lot. The re-entry interval is the number of hours nobody enters the lot without protection. You set them on the supply, and Arlo warns while the lot is restricted. A warning never stops you from saving.

## Set a supply's intervals

![A supply's Registration, pre-harvest and re-entry intervals card, with its active ingredient, registration number and intervals](../../../../assets/images/applications/supply-intervals-en.webp)

You need **Write** in Supplies.

1. Go to **Farm → Supplies**, open the supply and edit it.
2. Under **Registration, pre-harvest and re-entry intervals**, enter the **Active ingredient** and the **Registration number**. They show on the [application log](/en/applications/log/).
3. Under **Label intervals**, enter the **Pre-harvest interval (PHI)** in days and the **Re-entry interval (REI)** in hours.
4. Save the supply.

Blank means no restriction; 0 means the label says zero. If the farm grows more than one crop, **Exceptions by crop type** replaces the value on that crop's lots.

If the supply has its **Data Sheet** attached, **Read data sheet with AI** proposes these values. Tick the right ones, click **Use the selected values** and save the supply.

## How they are counted

- **Pre-harvest**: full days starting the day after the application. Applied on day D with N days, you harvest from day D + N + 1.
- **Re-entry**: hours from the exit's date and time.
- The whole lot stays restricted until the latest end across all its exits.
- Each exit keeps the supply's intervals as they were when it was recorded. Changing them later doesn't alter past exits.
- For one application only, change them under **Additional details & notes**.
- Discarding the exit, or returning all of the supply, lifts the restriction.

## Where Arlo warns

| Where | What happens |
|---|---|
| [Harvest entries](/en/harvest/entries/) and [bagging](/en/bagging/record/) | A warning with the supply, the exit and the date the lot is clear. **Save anyway** takes a **Reason (optional)** |
| Harvest recorded offline, by bulk upload or from a statement | It is saved and marked **Unconfirmed** |
| [Harvest plan](/en/harvest/scheduling/) | A warning when scheduling and a mark on the calendar |
| [Field logs](/en/field-tasks/log-work/) | A re-entry warning, except on the spray's own field task that same day |
| [Sanitation routes](/en/sanitation/launcher/) | A warning when scheduling. On the phone, even offline: **Pick another lot** or **Enter anyway** |
| [Statements](/en/statements/create/) | The draft marks the line **Pre-harvest interval** or **Re-entry interval** |
| [WhatsApp and the Assistant](/en/assistant/whatsapp/) | They warn before you confirm the harvest or the field work |

## See the restricted lots

![Dashboard with the notice of lots inside pre-harvest and re-entry intervals and the Pre-harvest and re-entry map layer](../../../../assets/images/applications/restrictions-en.webp)

- **Dashboard**: a notice with the restricted lots and **Show on map**. The **Pre-harvest and re-entry** layer colors each lot: **Re-entry**, **Pre-harvest** or **No restriction**.
- **The lot's page**: the **Re-entry interval** or **Pre-harvest interval** signal.
- **Daily email**: the **Lots inside pre-harvest / re-entry intervals** block, with the harvests made inside a pre-harvest interval the day before.

## Review harvests saved with a warning

In **Data entry → Harvest Entries**, the **With a pre-harvest/re-entry warning** filter lists the entries saved inside an interval, with who confirmed and the reason. On the application log they show as a **Breach**.

## Related

- [Application log](/en/applications/log/)
- [Record an application](/en/applications/record/)
- [Providers and catalog](/en/supplies/catalog/)
- [Dashboard and weather](/en/getting-started/dashboard/)
