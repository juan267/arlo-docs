---
title: WhatsApp
description: Connect your number to ask Arlo questions, record harvest, supply exits and field work, and forward documents on WhatsApp.
---

On WhatsApp you can ask the Assistant questions, record work with guided commands and forward documents for Arlo to read.

You need the **AI Chat** permission on at least one farm. To record, you need the same permission as on the web.

## Connect your number

![WhatsApp AI card in Integrations, with the country, phone number and consent checkbox](../../../../assets/images/assistant/whatsapp-en.webp)

1. Open the user menu (your name) → **Integrations** and find the **WhatsApp AI** card.
2. Choose the **Country** and enter your **WhatsApp phone number** without the country code.
3. Tick the consent box and click **Connect**.
4. Scan the QR code with your phone, or click **Open WhatsApp**. Send the message shown from that same number.
5. If you have several farms, reply with the number of the one you want to use.

If the code stops working, click **Generate a new connection code**. **Disconnect** stops new messages and keeps the chat history.

## Record with commands

Send the command as the whole message; case and accents don't matter.

| Command | What it does |
|---|---|
| **help** | Lists the commands |
| **farms** | Shows or changes the active farm |
| **cancel** | Cancels the record in progress |
| **harvest** | Harvest entry without vehicle: lot, group, unit and count |
| **supply exit** | One exit: supply, lot, field task, contractor and quantity |
| **log labor** | Work done: date, field task, lot, contractor or crew, who worked and quantity |

Arlo asks step by step with numbered menus and saves when you reply **yes** to the summary. In **log labor**, **back** corrects the previous step.

Commands only pick records that already exist: first create the missing lot, group, supply or contractor in Arlo.

In **harvest** and **log labor**, a lot inside a [pre-harvest or re-entry interval](/en/applications/intervals/) is marked with ⚠ and the date it is clear. If you reply **yes**, it is saved all the same, and Arlo records that you confirmed it.

## Ask or record in your own words

Any other message goes to the Assistant, for example "record a remisión for Celifrut, 1,200 kg from lot 3". When it proposes saving something, reply **yes** or **no**.

It also plans and dispatches sprays: "plan the mite spray on lots 3 and 4 for Friday" creates an [application order](/en/applications/orders/) with the mix they are due, and "dispatch OA-12" records its exit.

Instead of typing, you can send voice notes of up to about 2 minutes.

## Forward documents

Send photos or PDFs, together or with a caption:

- **Warehouse exit authorization**: Arlo proposes all its exits. It asks for the field task and contractor, and attaches the file to each exit.
- **Paper remisión with its scale ticket**: Arlo proposes a new remisión. If they disagree on net kg, it asks which to use.
- **Client settlement**: Arlo asks which pending remisión it belongs to and loads it there. If nothing needs review, it proposes confirming it; otherwise it sends you the link to the web.

Each farm can have 50 files read by AI per day.

:::note
Arlo answers up to 20 AI messages per 10 minutes and 300 per day. A record with no reply expires after 15 minutes.
:::

## Related

- [AI assistant](/en/assistant/overview/)
- [Log field work](/en/field-tasks/log-work/)
- [Supply exits](/en/supplies/exits/)
- [Client settlements](/en/statements/settlements/)
