---
title: Application log
description: Open the application log for ICA and GlobalG.A.P. audits, check pre-harvest compliance and download it as Excel or PDF.
---

The application log is the audit report: one row for each supply applied on each lot, with its active ingredient, registration number, dose, target, equipment, intervals and the first harvest afterwards. It shows no prices or costs.

You need **View Reports** in Supplies. Someone with **View Reports** in Sanitation and **Read** in Supplies can open it too; that person doesn't see the tabs with costs.

## Open the log

![Application log with its filters, the four compliance cards and a confirmed breach row](../../../../assets/images/applications/application-log-en.webp)

1. Go to **Reports → Supplies**.
2. Open the **Application log** tab.
3. Choose the dates.

You can also get there with the **Application log** button in **Data entry → Supply Exits**.

## Filter

- **What it lists**: **Applications and phytosanitary exits** (the default: tank mixes, plus exits with a target or with intervals), **Applications only (tank mix)** or **All exits**.
- **Pre-harvest compliance**: one status from the table below.
- Lot, **Crop**, supply, **Target**, **Sprayer or machine** and contractor.
- Order: **Newest first** or **Chronological**.

Exits that were returned in full are left out.

## Read the compliance

Four cards sit at the top: **Applications**, **Treated lots**, **Pre-harvest compliance** and **Breaches**. **See breaches** filters the table.

Each row compares the **Harvest allowed from** date, when the pre-harvest and re-entry intervals end, with the lot's first harvest after the application:

| Status | What it means |
|---|---|
| **Compliant** | The first harvest came after the allowed date |
| **In pre-harvest / re-entry interval** | The interval is still running and there is no harvest |
| **No later harvest** | The interval ended and no harvest is recorded |
| **Breach (confirmed)** | It was harvested earlier, and someone confirmed the warning |
| **Breach (unconfirmed)** | It was harvested earlier without confirming: offline, bulk upload or statement |
| **No interval** | The supply has no intervals |

A breach shows who confirmed, the reason and how many more harvests came before the allowed date. Without the Harvest module, the log shows the intervals and the allowed date, without the harvest columns.

## Fill in data before an audit

- **Active ingredient** and **Registration number**: edit them on the [supply](/en/applications/intervals/#set-a-supplys-intervals). The log shows the new value on every row.
- **Target**, **Recommended by** and **Applicator**: edit the [application](/en/applications/record/#edit-or-discard).
- The **Monitoring justification** fills itself: the alert triggered by the route before the application, or **No prior alert / preventive**.

## Download

- **Download Excel**: a single sheet with one column per value, ready to filter.
- **PDF**: landscape, with the farm's letterhead and the **Technical lead** and **Farm manager** signatures. It takes up to 1,000 rows; with more, narrow the dates or download the Excel.

Both follow the filters and download right away.

## Related

- [Pre-harvest and re-entry intervals](/en/applications/intervals/)
- [Targets and control effectiveness](/en/applications/monitoring/)
- [Supply reports](/en/supplies/reports/)
- [Exports](/en/advanced/exports/)
