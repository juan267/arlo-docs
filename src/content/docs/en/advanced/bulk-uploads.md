---
title: Bulk uploads
description: Where each Arlo import lives, which file it takes and how you get the result.
---

Bulk uploads create or update many records from a file. Use them when you start on Arlo or to bring in historical data.

![Configure supplies from Excel window with the button to download the template and upload the file](../../../../assets/images/advanced/bulk-uploads-en.webp)

## Upload from a template

1. Open the record's page (see the table) and click its import button.
2. Click **Download template**. The template includes lists of your lots, units or catalogs.
3. Fill one row per record and save the file.
4. Upload the file and confirm.

Most uploads run in the background and you get an email with the result. Valid rows are saved; the email lists the rows with errors so you can fix them and upload again.

You usually need write permission on the module. Lots and rebalancing are for owners and admins only.

## Every import

| What you import | Where | File | Result |
|---|---|---|---|
| [Lots](/en/getting-started/lots/) | **Lots → More actions (⋯) → Import Lots** | Shapefile .zip, GeoJSON, KML, KMZ | On-screen preview; all or nothing |
| [Contractors](/en/field-tasks/contractors/) | **Modules → Field Tasks → Contractors → Import contractors** | CSV, XLSX, XLS | Email; updates by name |
| [Field tasks](/en/field-tasks/tasks/) | **Modules → Field Tasks → Field Tasks → Configure field tasks from Excel** | CSV, XLSX, XLS | Email; updates by code |
| [Past field logs](/en/field-tasks/backfill/) | **Field Cycles** or **Field logs → Load logs from Excel** | XLSX (up to 10 MB and 5,000 rows) | On-screen review before saving |
| [Supplies and initial inventory](/en/supplies/catalog/) | **Supplies → Configure supplies from Excel** | XLSX, XLS | Email |
| [Inventory rebalancing](/en/supplies/stock/) | **Supplies → Rebalance Inventory** | XLSX, XLS | Email; all or nothing |
| [Harvest entries](/en/harvest/entries/) | **Harvest Entries → Import harvest entries** | CSV, XLSX, XLS | Email; each row is a without-vehicle entry |
| [Clients](/en/statements/clients/) | **Modules → Sales → Clients → Import clients** | CSV, XLSX, XLS | Email; updates by name |
| [Historical statements](/en/statements/create/) | **Statements → Import statements** | CSV, XLSX, XLS | Completed statements, no emails sent |
| [Form responses](/en/custom-forms/export/) | Form → **Download Template** → **Bulk Upload** | CSV, XLSX | Email; completed responses under your name |
| [Bagging opening](/en/bagging/record/) | **Bagging → More actions (⋯) → Import opening cohorts** | CSV, XLSX, XLS | **Last upload** when you reopen the panel |

Harvest entries can't be imported if the farm creates its entries from statements. Supply entries and exits have no import.

:::tip
To update contractors or supplies, download the template first: it already holds the current records.
:::

## FAQ

**Does uploading the same file twice create duplicates?** It depends. Contractors, clients, field tasks and supplies update by name or code. Past field logs skip work already logged. A completed statement with the same serial is refused.

**Can I import monitors, providers, vehicles or harvest groups?** No. Create them by hand in their module.

## Related

- [Exports](/en/advanced/exports/)
- [Lots](/en/getting-started/lots/)
- [Get your farm running](/en/guides/start-your-farm/)
