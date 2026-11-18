---
title: Clients and catalogs
description: Create, import and archive clients, and manage crop qualities, varieties and descarte reasons.
---

Clients, qualities and varieties are the catalogs every statement line uses. Descarte reasons group the descarte from client settlements.

![Active clients list](../../../../assets/images/statements/clients-en.webp)

## Add a client

You need **Write** on Statements.

1. Go to **Modules → Sales → Clients**.
2. Click **Add Client**.
3. Enter the **Client name**. It must be unique.
4. Optional: **Email**, **Phone**, **Address** and **Document ID**.
5. Save the form.

If the client has an email, it receives every statement completed with prices. The email must also be unique. You can create a client without leaving the statement editor.

A client's page shows **Total Revenue**, **Total Statements**, **Avg Order Value**, **Last Sale** and its statements. From there, **New Statement** creates a statement for that client.

## Import clients

Click **Import clients**, use **Download template**, fill in the rows and upload the file (CSV, XLSX or XLS). A name that already exists updates that client; a new name creates one. The result arrives by email.

## Archive or reactivate a client

Click **Archive** on the client. It moves to the **Inactive** tab and can't be used on new statements or shipments. **Reactivate** moves it back to **Active**. Archiving needs **Delete** on Statements, and you can't archive the farm's last client.

## Crop qualities

A quality is a grade for one crop type. Go to **Modules → Sales → Crop Qualities** and click **Add Crop Quality**. Pick the crop type and enter the name, unique per type. Qualities can be edited, not deleted.

A statement line only accepts qualities of its lot's crop. From the editor, **Create quality** creates one on the spot.

## Crop varieties

Go to **Settings → General → Crop Varieties** and click **Add Crop Variety**. Each variety belongs to one crop type. You need write access on Statements, Harvest or Post-Harvest, as with qualities.

## Descarte reasons

Go to **Modules → Sales → Descarte reasons**. You need **Write** on Statements and **Manage Prices**.

- **Add reason** creates one. Reasons are also created when you confirm a [client settlement](/en/statements/settlements/).
- **Edit** renames it. If you use another reason's name, Arlo offers to **Merge**: its lines move to that reason.
- **Delete** works only if the reason has no lines. If it has, merge it.
- **Sin causa del cliente** is built in and can't be renamed or deleted.

## Related

- [Statements](/en/statements/introduction/)
- [Create a statement](/en/statements/create/)
- [Lots](/en/getting-started/lots/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
