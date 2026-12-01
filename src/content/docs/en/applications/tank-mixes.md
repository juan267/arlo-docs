---
title: Tank mixes and rotation
description: Create your farm's tank mixes, set the order each field task rotates them in, and review which mix each lot received.
---

A tank mix is a named spray recipe: its supplies, their doses and the water it goes in. A mix rotation is the order a field task alternates its mixes in, so a lot doesn't get the same product twice in a row.

You need **Read** in Supplies and **Write** in Supplies, Field Tasks or Sanitation.

## Create a tank mix

![Tank mixes page with three mite mixes and the rotation by lot over the last 26 weeks](../../../../assets/images/applications/tank-mixes-en.webp)

1. Go to **Farm → Tank mixes**.
2. Click **New tank mix**.
3. Enter the **Name**, for example "Mites A".
4. Optional: fill in the **Discharge per tree** (ground sprayers) or the **Water volume** per hectare (drone). Arlo uses it to work out each lot's tanks.
5. Click **Add supply**. Choose the **Supply**, enter the **Dose** in its consumption unit and choose the **Dose basis**: **Per tank**, **Per litre of mix**, **Per tree** or **Per hectare**.
6. Optional: choose the **Application targets** and the **Field tasks** that spray with it.
7. Click **Create tank mix**.

A tank mix can't dose per tree and per hectare at the same time.

## Set a field task's rotation

![The Control de ácaros field task page with its machines, its rotation of three tank mixes and its default supplies](../../../../assets/images/applications/mix-rotation-en.webp)

1. Go to **Farm → Field Tasks** and open the spray field task.
2. Under **How it is done**, find the **Mix rotation** card.
3. Click **Add** and choose a tank mix. **New mix** creates one that joins this rotation.
4. Order the rotation with each row's buttons: move up, move down or remove.

The list only offers tank mixes that suit the field task's sprayer. A tank mix can be in several rotations. If you rotate against two pests, use one field task for each.

## How Arlo recommends the mix

Each lot keeps its own turn in the rotation:

- A lot is due the mix after the last rotation mix it received; if it has received none, the first. After the last one it goes back to the first.
- Applications of the same mix 3 days apart or less count as one turn.
- A custom mix, or one outside the rotation, doesn't move the turn.

When you plan or record, the mix that is due comes loaded and marked **Next in the rotation**. You can pick another. If the lot's previous application against the same target used the same mix, you see a warning with the lot, the date and the exit.

On the field task's page, the **Lot map** has a **Mix due** view.

## Review the rotation by lot

In **Farm → Tank mixes**, the **Rotation by lot** card shows the last 26 weeks: a row per lot and a column per week. Each letter is an application with its mix; **Custom** is one with no catalog mix. The same letter in consecutive weeks is a repeated mix. Click a letter to open the application.

## Edit, duplicate or archive

Open the tank mix from the list:

- **Edit**: doesn't change applications already recorded.
- **Duplicate**: starts a new tank mix from this one.
- **Archive**, in the more-actions menu: it leaves the picker and the rotations, and keeps its history under the **Archived** tab.
- **Delete**: only if no application has used it.

:::caution
Once an application has used a tank mix, its supplies are fixed: you can only change the doses. For other products, duplicate it and archive the old one.
:::

## Related

- [Application orders](/en/applications/orders/)
- [Record an application](/en/applications/record/)
- [Field task catalog](/en/field-tasks/tasks/)
- [Targets and control effectiveness](/en/applications/monitoring/)
