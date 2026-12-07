---
title: Run weekly sanitation monitoring
description: "Set up a weekly sanitation routine: form, monitors, scheduled routes, field work, alerts and reports."
---

This guide sets up a weekly routine for monitoring pests and diseases. By the end you'll have routes scheduled per lot, monitors doing them on a phone without internet, email alerts when something crosses a threshold, and reports to follow the trend. If you'd rather watch it, the [Sanitation video course](/en/sanitation/course/) covers the same ground in seven videos.

## 1. Create the inspection form

The form sets how the lot is walked and what is asked. Go to **Modules → Sanitation → Forms** and pick **Browse templates** to use a ready-made one for your crop, **Add Sanitation Form** to build it step by step, or **Create with AI**. A form can be used on routes once it has at least one question. If it samples a share of trees, each lot needs its tree count. See [Sanitation forms](/en/sanitation/forms/guide/).

## 2. Add your monitors

A monitor is the person who inspects, recorded by name. Go to **Modules → Sanitation → Monitors → Add Sanitation Monitor**. Whoever uses the phone also needs an Arlo user with Sanitation access; the Monitor role has it by default. See [Monitors](/en/sanitation/monitors/) and [Users and permissions](/en/getting-started/users-roles/).

## 3. Schedule the week's routes

Each route is one form, one lot and one monitor on one day. Go to **Planning → Calendar**, click **+** on the day and pick **Monitor**, **Sanitation form**, **Lot** and **Due date**. There is no recurring scheduling: schedule each route of the week. If the day passes without it, the route turns **Overdue**. See [Route calendar](/en/sanitation/calendar/).

## 4. Do the routes in the field

On the phone, open **Data entry → Start field route** while online and tap **Download all**. From then on the route works without signal: pick the monitor and lot, answer for each tree and sample, and each point saves its GPS. Back online, tap **Upload Route**. See [Do a field route](/en/sanitation/launcher/).

The uploaded route completes the scheduled route with the same lot, monitor and form, if its date is today or earlier. If there is none, Arlo creates a new one dated today.

:::caution
Don't clear browser data or uninstall the app before uploading: you'd lose the routes. If the upload fails, use **Download backup**.
:::

## 5. Set up alerts

On the form, the **Alerts** card has **Create Alert** to set a threshold, for example mite incidence above 15%, and **Configure with AI** to have Arlo create several. Alerts arrive by email only. The **Real-time** mode checks each route when it uploads; daily and weekly alerts combine every lot. Template forms already come with active alerts. See [Sanitation alerts](/en/alerts/configure/).

## 6. Review the results

Each completed route has its report: the tree map, results per question, triggered alerts and, if your plan includes it, an **AI Debrief Summary** with findings and actions. Open it from the calendar. For the trend, go to **Reports → Sanitation**: the map shows routes over the lots, and analytics show the **Health Score** and incidence by period and lot. See [Review a route](/en/sanitation/route-analysis/) and [Sanitation reports](/en/sanitation/reports/).

## What to check every week

- In the calendar, filter **Status** for **Overdue** routes. Do them, reschedule them or cancel them.
- Look for the **Sampling target not met** mark on route cards.
- In analytics, check the **Findings** trend and, under **Operations**, the lots marked **Needs Attention**.
- Under **Review first**, plan the spray for the lots with an alert and no application. See [Plan and track your applications](/en/guides/spray-program/).

## Related

- [Sanitation](/en/sanitation/introduction/)
- [Do a field route](/en/sanitation/launcher/)
- [Sanitation alerts](/en/alerts/configure/)
- [Sanitation reports](/en/sanitation/reports/)
