---
title: Connected AI apps
description: Connect Claude, ChatGPT or Grok to Arlo to query and record your farms' data from that app, and revoke access at any time.
---

Connect Claude, ChatGPT, Grok or Claude Code to Arlo to ask about your farms and record data from that app. The app acts as you on every farm you can access.

![Connected AI apps page with the connector URL and the steps for Claude, ChatGPT, Grok and Claude Code](../../../../assets/images/assistant/connected-ai-apps-en.webp)

<iframe class="video" src="https://www.youtube-nocookie.com/embed/OKR5hso1nWM?rel=0&amp;start=67&amp;hl=en&amp;cc_lang_pref=en&amp;cc_load_policy=1" title="Arlo Sanitation Course 7 of 7: AI sanitation reports" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video in Spanish with English subtitles, part 7 of 7 of the [Arlo Sanitation Course](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (4:00). Starts at "Connect your AI app".*

## Connect an app

1. Open the user menu (your name) → **Integrations** and click **Manage connected AI apps**.
2. Copy the connector URL: `https://arloagro.com/mcp`.
3. Add it to your app as a custom connector:
   - **Claude**: Settings → Connectors → Add custom connector. Paste the URL and click Add.
   - **ChatGPT**: Settings → Apps and search for Arlo. If it isn't listed, turn on Developer mode in Advanced settings, click Create app and paste the URL.
   - **Grok**: on grok.com, Connectors → New Connector → Custom. Paste the URL and save.
   - **Claude Code**: run `claude mcp add --transport http arlo https://arloagro.com/mcp`. Then open `/mcp`, pick arlo and choose Authenticate.
4. Sign in to Arlo. On the **Connect {app} to Arlo** screen, click **Approve**.

The app shows up in **Connected AI apps**. The **Step-by-step guide**, at arloagro.com/connect-ai, has more detail.

## What the app can do

It uses the same tools as the [AI assistant](/en/assistant/overview/), except web search. Name the farm in the conversation so the app knows which one to use.

- **Query**: records and metrics for lots, harvest, field tasks, supplies, sanitation, remisiones and the other modules, plus these docs.
- **Record**: harvest entries, supply exits, application orders and their dispatch, work done, planned field tasks, the field task catalog, a harvest cycle price copy, sanitation alerts, sanitation forms and their questions, remisiones, and confirming client settlements.

The tools have names such as `create_supply_exit` or `log_field_task`.

:::caution
There is no **Confirm** card. The record saves when the app runs the tool, after the app's own approval prompt. Check the values before you approve.
:::

Each query or record needs the **AI Chat** permission on that farm and the same module permission as on the web. Without **See Prices**, the app sees no prices or costs.

## Revoke access

1. Go to **Integrations → Connected AI apps**. Each app shows when it was approved and when it was last used.
2. Click **Revoke** on the app.
3. Confirm.

To use it again, you'll have to reconnect it. **Close All Sessions** on your user also revokes all your connected AI apps.

## Related

- [AI assistant](/en/assistant/overview/)
- [WhatsApp](/en/assistant/whatsapp/)
- [Users and permissions](/en/getting-started/users-roles/)
