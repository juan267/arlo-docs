---
title: Create a statement
description: Create a statement with or without prices, leave it pending or complete it, and download or email its PDF.
---

Create one statement (remisión) for each load you send to a client. You need **Write** permission on Statements.

![Completed statement with its lines, prices and totals](../../../../assets/images/statements/statement-en.webp)

## Create a statement

1. Go to **Data entry → Statements** and click **Create statement**.
2. Choose **With prices** or **Without prices**. You can change it while it's a draft.
3. Under **Client**, pick the client. Check the **Shipping date**, which defaults to today.
4. If it appears, pick the **Linked Shipment** from the harvest cycle.
5. Fill in the required **Custom fields**.
6. Click **Add statement item**, pick the lot and the **Crop quality**, and enter the weight in kg. With prices, enter the **Unit price** per kg. Repeat for each lot.
7. Under **Status**, once the **Requirements** are met, click **Complete** (with its **Completion date**) or **Mark as Pending**.

When it leaves draft, the statement gets its serial and counts as a sale in the cycle that covers its shipping date. If you picked no shipment, Arlo links it to the client's closest shipment (±5 days).

If your farm uses [line items in harvest units](/en/statements/configuration/), each line takes **Units** and the statement one **Remisión weight (kg)**, shared among the lines.

:::note
A statement completed with prices is emailed as a PDF to you, the client (if it has an email) and the configured recipients. Without prices, nothing is sent until you set them.
:::

## Set prices, edit or go back to draft

- **Pending**: still editable. **Back to Draft** returns it to editing. Lines in harvest units change only in draft.
- **Completed without prices**: shows **Prices pending**. Click **Set prices**, enter each line's price and click **Save prices**. The PDF is then emailed.
- **Without prices on a farm that requires settlements**: it completes when you confirm the [client settlement](/en/statements/settlements/).

## Cancel or delete

Delete a draft from its row. Cancel a pending or completed statement instead: it keeps its serial and stops counting as a sale. Canceling a completed one needs **Delete**.

## Download the PDF

On a completed statement, open **Download options** and pick **Download with prices** or **Download without prices**. Without **See Prices**, you always get it without prices.

## Over WhatsApp or with the Assistant

Forward the photos of the paper remisión and its scale ticket over [WhatsApp](/en/assistant/whatsapp/): Arlo proposes a pending statement for you to confirm. The [Assistant](/en/assistant/overview/) also creates statements from what you type.

## Related

- [Statements](/en/statements/introduction/)
- [Client settlements](/en/statements/settlements/)
- [Clients and catalogs](/en/statements/clients/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
