---
title: Statement settings
description: Set up the serial, client settlements, harvest from statements, the PDF, custom fields and email recipients.
---

These settings decide how statements are numbered, filled in and sent. Go to **Modules → Sales → Settings** (page **Statement Configuration**). You need **Write** on Statements.

![Statement Configuration page with company information and prefix](../../../../assets/images/statements/statement-settings-en.webp)

## Company Information

The farm name and address for the PDF. **Upload logo** adds the logo.

## Set up the serial

Under **Prefix Configuration**:

- **Statements Serial Prefix**: `ST` by default, so serials read `ST-1`, `ST-2`…
- **Starting number**: where numbering starts. Ignored if higher serials already exist for that prefix.
- **Next generated serial** shows the next one.

A statement gets its serial when it leaves draft and keeps it even if canceled.

## Require the client settlement

Under **Client settlement**, turn on **Require a client settlement to complete remisiones**. Statements **Without prices** then complete only when their [client settlement](/en/statements/settlements/) is confirmed, and are emailed to the client when they turn pending. Statements created **With prices** complete as usual.

## Connect statements with harvest

The **Harvest** card appears if the farm has the Harvest module, and only for owners and admins.

- **Line items in harvest units**: lines on new statements are entered in units (for example, 204 crates), and the statement carries one scale weight.
- **Create harvest entries from statements**: each line becomes a [harvest entry](/en/harvest/entries/) for its lot on the shipping date. It needs a **Harvest group**.
- **Default harvest unit**: required for both options. If a crop uses another unit, pick it on its row instead of **Use the default**.

Entries are created when the statement leaves draft, and deleted if it's canceled or sent back to draft. None is created for a lot that already has an entry that day. Both options apply only to new statements.

:::caution
With **Create harvest entries from statements** on, statements are the only way to record harvest: no entries by hand, by bulk upload, with the Assistant or over WhatsApp.
:::

## Customize the PDF

**Custom Header** and **Custom Footer** add formatted text to every PDF.

## Add custom fields

Under **Custom Fields**, click **Add Custom Field**. Mark it **Required**, or show it based on another field with **Visible if**. **Archive** removes it from new statements without erasing past values; **Recover** brings it back.

## Add email recipients

Under **Email Recipients**, click **Add Recipient**. Each recipient gets a blind copy of every statement completed with prices.

## Related

- [Create a statement](/en/statements/create/)
- [Client settlements](/en/statements/settlements/)
- [Harvest entries](/en/harvest/entries/)
