---
title: Statement reports
description: Analyze sales, lots and descarte from your completed statements, and download the detail as XLSX.
---

Statement reports show how much you sold, to whom, from which lots, and how much descarte the client settled. You need **View Reports** on Statements; amounts need **See Prices**.

![Statement report with filters, totals and sales over time](../../../../assets/images/statements/statement-reports-en.webp)

## Open the reports

1. Go to **Reports → Statements**.
2. Pick the period in **Quick filters** (**This month**, **Last month**, **This quarter**, **This year**) or **Custom range**.
3. Optional: click **Filters** to filter by lot or block, variety, quality, client or harvest cycle.

Only **Completed** statements count, by their completion date. Pending ones don't show until they're completed.

## Tabs

| Tab | What it shows |
|---|---|
| **Overview** | Period totals and their trend, against the previous period. |
| **Detail** | A table you group by day, statement, client or lot with **Group by**. Download it with **Download XLSX**. |
| **Compare lots** | Sales and weight of two or more lots side by side. |
| **Descarte** | Descarte from statements with a confirmed client settlement. |

## Review descarte

The **Descarte** tab has data only once you've confirmed [client settlements](/en/statements/settlements/).

- **What to fix first**: each descarte reason with its kg and **% of graded**. With **See Prices**, also the estimated **Descarte loss**.
- **Descarte % over time**: shows whether descarte is going down.
- **By client** and **By lot**: descarte for each one. Statements with several lots are left out of the lot view.
- **Weight by destination** and **Merma**: how the kg were split and how much was lost on the way.

:::note
Descarte loss is an estimate: each descarte line's kg times the gap to the same client's export price over those dates.
:::

## Related

- [Client settlements](/en/statements/settlements/)
- [Harvest reports](/en/harvest/reports/)
- [From harvest to sale](/en/guides/harvest-to-sale/)
