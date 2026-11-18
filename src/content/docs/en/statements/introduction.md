---
title: Statements
description: Issue a remisión for each load you send to a client, email it as a PDF, and close its price with the client settlement.
---

A statement (remisión) is the serialed document for each load that leaves the farm for a client. Arlo emails it as a PDF and works out price and descarte from the client settlement.

![Statement list with status and total value](../../../../assets/images/statements/statements-en.webp)

## How it works

- Set up clients, qualities and settings under **Modules → Sales**.
- Create the statement in **Data entry → Statements**, with or without prices.
- When it leaves draft it gets its serial and counts as a sale in the harvest cycle.
- Review sales and descarte in **Reports → Statements**.

## Statuses

| Status | What it means |
|---|---|
| **Draft** | Being edited, no serial. Only a draft can be deleted. |
| **Pending** | Has its serial and counts as a sale. Still editable while it waits for prices or the settlement. |
| **Completed** | Closed on its completion date. Reports count only these. |
| **Canceled** | Voided. Keeps its serial; the list hides it unless you check **Show canceled**. |

## Before you start

- Your farm's plan includes Statements.
- You need a [lot](/en/getting-started/lots/) with its variety, a client and a crop quality: see [Clients and catalogs](/en/statements/clients/).
- Set the serial prefix in [Statement settings](/en/statements/configuration/).

## Common tasks

- [Create a statement](/en/statements/create/): with or without prices, PDF and email.
- [Client settlements](/en/statements/settlements/): what the client graded and paid.
- [Statement reports](/en/statements/reports/): sales, lots and descarte.

## Permissions

**Read** on Statements to see them, **Write** to create them, **Delete** to cancel a completed one. Amounts need **See Prices**; client settlements, **Manage Prices**. See [Users and permissions](/en/getting-started/users-roles/).

## Related

- [From harvest to sale](/en/guides/harvest-to-sale/)
- [Harvest plan and inventory](/en/harvest/scheduling/)
