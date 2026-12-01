---
title: Machines on field tasks and exits
description: Set default machines on a field task, name the machines and their hours when logging work, and pick an application's sprayer.
---

Naming machines on the work fills their **History**, adds up their hours and brings the sprayer's tank to applications. Naming them only needs Write on the log or the exit; the **Machines** field shows once the farm has at least one active machine.

## Set default machines on a field task

![A field task's Machines field with the mower and the tractor](../../../../assets/images/machinery/field-task-machines-en.webp)

1. Go to **Farm → Field Tasks** and edit the field task.
2. Under **Machines**, search for and add the machines that do this task. One sprayer at most.
3. Click **Update Field task**.

These machines are filled in on each new log or exit of the field task. Changing them doesn't touch existing records.

## On a field task log

![Log field work form with the field task's machines and the Machine hours](../../../../assets/images/machinery/log-en.webp)

1. Go to **Data entry → Field logs** and click **Log field work**.
2. Pick the **Field task**: **Machines** fills in with the field task's.
3. Remove or add machines if the work was done with others. One sprayer at most.
4. Enter the **Machine hours**: how many hours the machine worked on this task.
5. Fill in the rest and click **Log work**.

The **Machine hours** are added to the hour counter of each named machine. If the field task is measured in hours, the field follows the log's quantity. It's optional: without hours, the use shows in the **History** without adding hours.

The **Machines** field is also on a field cycle's daily progress. On [WhatsApp](/en/assistant/whatsapp/), **log labor** names the field task's machines and asks for their hours if the task isn't measured in hours.

## On a supply exit or an application

When you create a **New exit**, the **Machines** field brings the field task's. It records which equipment applied; hours go on the field task log, not on the exit. You can also change them when editing the exit.

On an [application](/en/applications/record/), the sprayer you pick fills the **Tank capacity** Arlo uses to work out the tanks. A field task with a default sprayer selects **Tank mix / Application** for you.

## Where they show

- **Field logs** and the **Registered exits** tab of **Supply Exits**: **Machine** column and filter, and their Excel downloads.
- The exit slip, a lot's activity and the machine's **History**.

If you name a machine with an overdue plan, the form says so in one line with **See machine**. It doesn't stop you from saving.

An archived machine can't be added to a new record. Records that already name it keep it.

## Related

- [Log field work](/en/field-tasks/log-work/)
- [Field task catalog](/en/field-tasks/tasks/)
- [Record an application](/en/applications/record/)
- [Machine hours](/en/machinery/hours/)
