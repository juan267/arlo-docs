---
title: Maintenance plans
description: Schedule a machine's maintenance, cleaning or calibration every so many hours or days, and understand when it is Up to date, Due soon or Overdue.
---

A maintenance plan is recurring work on a machine: every so many hours of use, every so many days, or whichever comes first. Arlo counts what's left and warns you when it's coming due. You need Write in Machinery.

## Add a plan

![New plan form on the Maintenance plans card, above a Due soon plan](../../../../assets/images/machinery/plan-form-en.webp)

1. Go to **Farm → Machinery** and open the machine.
2. Under **Maintenance plans**, click **Add plan**.
3. Enter the **Name**, for example "General greasing".
4. Pick the **Kind**: **Maintenance**, **Cleaning** or **Calibration**.
5. Under **How often is it done?**, fill in **By hours of use**, **By time** (days) or both. With both, it's due at whichever comes first.
6. Under **When was it last done?**, set the **Date** and, if you know them, the **Machine's hours** that day.
7. Click **Save plan**.

If you don't know when it was done, leave today's date and the hours blank: the plan starts counting from today. The date can't be in the future.

The **Kind** decides which maintenance records complete the plan: a cleaning completes cleaning plans, a calibration completes calibration plans. Repairs aren't planned.

## How a plan counts

A plan counts from the latest [maintenance record](/en/machinery/records/) that completed it. If it was never completed, it counts from the date and hours under **When was it last done?**. With no hours entered, it takes the machine's hours on that day.

On the card, each plan shows:

- A bar with what's used, for example "230 of 250 h" or "80 of 365 days", on whichever is closer to due.
- "Every 250 h or 365 days" and where it counts from: "last done Aug 28, 2026" or "since Sep 2, 2026, at 640 h".
- **Completed N times**: opens the list of maintenance records that completed it, with the hours at each.

## States

| State | When |
|---|---|
| **Up to date** | More than 10% of each interval is left. |
| **Due soon** | It's in the last 10% of the hours or the days: "Due soon, 20 h left". |
| **Overdue** | It reached the hours or the days: "Overdue by 3 days" or "Overdue by 12 h". |
| **No hours** | The plan counts by hours only and the machine has no hours. Record a [reading](/en/machinery/hours/). |

A plan on an archived machine has no state.

## Where Arlo warns you

- **Farm → Machinery**: the **Overdue** and **Due soon** tabs count the machines in each state.
- **Dashboard**: the **Field Tasks** card has the **Maintenance overdue** and **Maintenance due soon** rows, with today's state even when you look at another date. Needs Read in Machinery.
- **Daily Pulse**: the morning email has a **Machinery** block under **Today's Plan**, with up to 10 overdue plans and the machines with a plan due soon. It's left out when nothing is coming due.
- **Log field work** and **New exit**: one line for each named machine with an overdue plan. It doesn't stop you from saving.

![Warning line under the Machines field: the sprayer's nozzle cleaning was due 3 days ago](../../../../assets/images/machinery/overdue-warning-en.webp)

## Edit or delete a plan

Use **Edit** or the delete icon on the plan. Deleting a plan doesn't change recorded maintenance: the records only lose their link to the plan.

## Related

- [Record maintenance](/en/machinery/records/)
- [Machine hours](/en/machinery/hours/)
- [Dashboard and weather](/en/getting-started/dashboard/)
- [Settings and email reports](/en/alerts/settings/)
