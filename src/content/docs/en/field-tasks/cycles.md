---
title: Plan a field cycle
description: Create a field cycle, schedule tasks by lot and contractor, plan their supplies and follow the week's progress.
---

A field cycle is a work plan of 1 to 4 weeks, Monday to Sunday. You schedule tasks and log progress against the plan.

![Week tab of a field cycle with planned and logged tasks by lot](../../../../assets/images/field-tasks/field-cycle-en.webp)

You need a lot, a contractor, a field task and Field Tasks write permission.

## Create a cycle

1. Go to **Planning → Field Cycles**.
2. Click **Add Field Cycle**.
3. Choose the **Cycle length (weeks)**, 1 to 4.
4. Choose the **Start week**. Weeks with a cycle show **Taken**.
5. Check the suggested **Serial**. You can change it.
6. Click **Create Field Cycle**.

If a later week is taken, the cycle is shortened. If you edit the start (pencil in the header), its days and logs move with it. You can only delete a cycle with no tasks.

## Schedule a task

1. In the cycle, click **Schedule labor**.
2. In **Field task**, pick a field task or type a new one.
3. In **When**, tick the days. Consecutive days become one multi-day task.
4. In **Assignments**, add one row per lot and contractor with **Add assignment**. In each row choose **Lot**, **Contractor or group** and **Cost by:**, and fill **Qty** or **Work days**.
5. Check the "Supply plan": it brings the default supplies.
6. Click **Create Line Item**.

For work with no contractor yet, choose **Other → Open assignment**: it has a quantity, but no planned cost. For a group, **Assignment people** sets each person's work days and rate.

## Plan supplies

On the cycle's **Supplies** tab, click **Plan → Plan supply**. Choose the **Field task**, **Lot** and **Supply**, and enter the **Expected quantity**. Exits that don't match the plan show "Not planned" in [Supply exits](/en/supplies/exits/).

## Plan a spray

A spray is planned as an [application order](/en/applications/orders/), which the warehouse dispatches later:

- **With the field task**: in **Schedule labor**, choose the spray field task and the lots. Under **How the supplies are planned**, choose **Tank mix**. Arlo loads the mix the lots are due and creates one order for each day you ticked.
- **The order alone**: on the **Supplies** tab, click **Plan → Plan application**. **Add the field task to the cycle** schedules the work too.

The cycle's orders show on the **Supplies** tab and add to the "Supply plan" and the planned cost. Nothing leaves stock until dispatch.

## Edit, duplicate or delete a task

Open the bar's menu on the week (**Task actions**):

- **Edit**: contractor, dates, quantity, price or people. After the first log, the field task, cost method, contractor and people are locked, and the quantity can't drop below what's logged.
- **Duplicate**: copies the task to other dates.
- **Delete**: only while progress is 0%.

## Follow the week

- **Week**: rows **By lot**, **By contractor** or **By task**, with one bar per task. A day header opens the day sheet, with what's pending and what's logged.
- **Progress**: progress and actual vs planned cost, by lot, contractor or task.

| Status | When |
|---|---|
| Pending | No date and no logs |
| Scheduled | Date today or later, no logs |
| Delayed | Date passed, no logs |
| In Progress | Has logs, the cycle hasn't ended |
| Incomplete | Has logs, the cycle ended before it was finished |
| Completed | The planned quantity was reached, or an unplanned task has a log |

## Related

- [Log field work](/en/field-tasks/log-work/)
- [Field task reports](/en/field-tasks/reports/)
- [Plan and log the week's field work](/en/guides/weekly-field-work/)
