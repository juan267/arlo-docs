---
title: Sanitation alerts
description: Create, edit, disable and delete alerts on a sanitation form's questions, by hand or with AI.
---

A sanitation alert watches one question on a form and sends an email when the value crosses your threshold.

You need write permission on Sanitation. Text, photo and descriptive questions can't be watched.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/G4HPcoeOggY?rel=0&amp;start=19&amp;hl=en&amp;cc_lang_pref=en&amp;cc_load_policy=1" title="Arlo Sanitation Course 3 of 7: Alerts, monitors and the route calendar" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video in Spanish with English subtitles, part 3 of 7 of the [Arlo Sanitation Course](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (4:10). Starts at "Create an alert".*

## Create an alert

![Sanitation alert form with its conditions and recipients](../../../../assets/images/alerts/alert-form-en.webp)

1. Go to **Modules → Sanitation → Forms** and open the form.
2. On the **Alerts** card, click **Create Alert**.
3. Enter the **Alert Name**.
4. Choose the **Evaluation Mode**:
   - **Real-time**: checks each route as soon as it is uploaded.
   - **Daily**: checks the day's routes at 00:00 UTC (7:00 p.m. in Colombia).
   - **Weekly**: checks the Monday–Sunday week.

   Daily and weekly combine every lot. To judge each route, use **Real-time**.
5. Under **Alert Conditions**, choose the **Custom Field**, **Aggregation Method**, **Operator** and **Threshold Value**.
6. Under **Notification Recipients**, keep **Notify global recipients** on, or tick users under **Additional Recipients**.
7. Click **Create Alert**.

After you save, a real-time alert is checked on the next route. Daily and weekly alerts are checked at their next run.

**Methods by question type:**

| Question | Methods |
|---|---|
| Number | **Sum**, **Average**, **Median**, **Minimum**, **Maximum** or **Count** (how many answers) |
| Yes/No | **Percentage of samples** (incidence) or **Number of cases** |
| Select or Radio | With a **Target Choice**: **Average** is the % of answers that pick it; **Sum**, how many |

- **Tree presence %** appears on questions with tree presence turned on.
- **Route value** compares the route's value. Real-time only, for route-level number or calculated questions.
- For percentages, type 10 for 10%, from 0 to 100. **Between** asks for a **Minimum Value** and **Maximum Value**, both included.

## Create alerts with AI

1. On the form's **Alerts** card, click **Configure with AI**.
2. Optional: describe the **Monitoring Focus** and pick the **Alert Sensitivity**: **Conservative**, **Balanced** or **Aggressive**.
3. Click **Next**, then **Create Alerts with AI**.

The AI creates and saves 2 to 6 alerts right away; review them afterwards. You also need the **AI Chat** permission.

## Edit, disable or delete

- **Edit**: in **Farm → Alerts**, click **Edit**. Save with **Update Alert**.
- **Disable**: use the enable button on the form's **Alerts** card. A disabled alert is still checked, but sends no email.
- **Delete**: only from the **Alerts** card, with the trash button. You need delete permission on Sanitation.

:::caution
Deleting a form question also deletes the alerts that use it.
:::

## Related

- [Alerts](/en/alerts/overview/)
- [Form questions](/en/sanitation/forms/custom-fields/)
- [Alert settings and email reports](/en/alerts/settings/)
- [AI assistant](/en/assistant/overview/)
