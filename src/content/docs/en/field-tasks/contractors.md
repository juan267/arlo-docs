---
title: Contractors and crews
description: Add contractors with their work-day rate, import them from Excel and group them into crews.
---

A contractor is a person or crew that does field work. Contractor groups bring several together so you can assign them to a task at once.

![List of active contractors with their document ID](../../../../assets/images/field-tasks/contractors-en.webp)

You need Field Tasks write permission to create and edit, and delete permission to archive.

## Add a contractor

1. Go to **Modules → Field Tasks → Contractors**.
2. Click **Add Contractor**.
3. Enter the **Contractor name**.
4. Click **Create Contractor**.

Optional fields:

- **Contractor type**: **Field** (default), **Harvest** or **Other**.
- **Work-day rate**: the rate used when this contractor is paid per work day. Without one, Arlo uses the **Default work-day rate** in [settings](/en/field-tasks/introduction/#settings).
- **Email**, **Phone**, **Document ID** and **Address**.

Names and emails are saved in lowercase and can't repeat among active contractors. If you type a rate while planning or logging for a contractor who has none, it's saved to their profile.

## Import or update contractors from Excel

1. On **Contractors**, click **Import contractors**.
2. Click **Download template**. The file already holds your active contractors.
3. Edit or add rows.
4. Click **Upload file** (CSV, XLSX or XLS).

Rows match by name: an existing name is updated and a new one is created. The file is processed in the background and the result arrives by email.

## Create a contractor group

1. On **Contractors**, click **Contractor groups**.
2. Click **Add group**.
3. Enter the **Name**.
4. Tick the **Members**. At least one active contractor is required.
5. Click **Create Contractor group**.

When you assign a group to a task, each active member is added as an assigned person.

## Archive or reactivate

Click the archive icon in the contractor's or group's row. It no longer appears in new assignments, but its history is kept. To bring it back, open the **Inactive** tab and click **Reactivate**.

:::note
You can't archive the farm's last active contractor.
:::

## Related

- [Field task catalog](/en/field-tasks/tasks/)
- [Plan a field cycle](/en/field-tasks/cycles/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
