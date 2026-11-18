---
title: Client settlements
description: Upload the settlement your client sends, review its lines and descarte reasons, and complete the statement with its price.
---

A client settlement is the client's own document of how it graded and paid for one statement (remisión). When you confirm it, Arlo completes the statement with its price and records the descarte.

![Client settlement on a statement, with its lines and kg by destination](../../../../assets/images/statements/settlement-en.webp)

You can load one only on **Pending** statements. You need **Write** on Statements and **Manage Prices**.

## Load and confirm a settlement

1. Go to **Data entry → Statements**.
2. On the statement's row, click **Upload settlement**.
3. Under **Settlement files**, upload the PDFs or photos (JPG, PNG or WebP). If there are several files, upload them together.
4. Click **Read settlement**. AI reads the files and the page updates by itself.
5. Check each line: **Client's class**, **Destination**, **Kg**, **Price per kg** and **Amount paid**. Use **Add line** or **Remove line** if needed.
6. On each line with the **Descarte** destination, pick the **Descarte reason** or create one with **New descarte reason**.
7. Check the **Completed at** date and click **Confirm and complete remisión**.

On confirm, every line of the statement gets the same price per kg: the amount paid ÷ the shipped kg. The settlement can no longer change.

:::caution
The farm can read up to 50 files with AI per day. Past the limit, fill in the lines by hand.
:::

Arlo warns, without blocking, if the lines don't add up to the kg or total the client prints, or if the printed remisión number doesn't match the serial. To change the files, use **Upload other files**: they replace the current settlement.

## Descarte and merma

- **Destinations**: **Export TP 1**, **Export TP 2**, **Export TP Industrial**, **National** and **Descarte**.
- **Descarte**: the kg sent to **National** or **Descarte**, as a % of graded kg.
- **Merma**: shipped kg minus graded kg. It's what was lost on the way, and it doesn't count as descarte.
- **Sin causa del cliente**: a built-in reason for descarte lines where the client names no defect.

Reasons suggested by AI are created on confirm. To rename, merge or delete them, see [Clients and catalogs](/en/statements/clients/).

## Over WhatsApp

Forward the settlement over [WhatsApp](/en/assistant/whatsapp/). Arlo asks which pending statement it belongs to and loads it. If nothing needs review, it offers to confirm it; otherwise it sends you the review link.

## Related

- [Create a statement](/en/statements/create/)
- [Statement settings](/en/statements/configuration/)
- [Statement reports](/en/statements/reports/)
