---
title: Targets and control effectiveness
description: Say what each spray is against, act on sanitation alerts that have no application, and compare whether the pest came down by sprayer, contractor or tank mix.
---

An application target says what the spray was against: a pest, a disease, weeds or nutrition. When it points to a question on your sanitation forms, Arlo compares the routes before and after and shows whether the application worked.

To see the monitoring you need **View Reports** in Sanitation and **Read** in Supplies.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/1o7bKixNYKs?rel=0&amp;hl=en&amp;cc_lang_pref=en&amp;cc_load_policy=1" title="Arlo Sanitation Course 6 of 7: Did the pest go down after spraying?" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video in Spanish with English subtitles, part 6 of 7 of the [Arlo Sanitation Course](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (3:51).*

## Set the target

On an [order](/en/applications/orders/) or an [exit](/en/applications/record/), use the **Target (pest / disease)** field:

- Choose a question from a sanitation form: Yes/No or numeric, where lower is better.
- Or type a reason, such as "weeds" or "foliar", and press Enter.

You can choose several. The field comes filled with the tank mix's **Application targets** or, if it has none, with the field task's **Default targets**. You set those when editing the field task.

## Act on an alert with no application

![Findings tab with Review first, three lots with an alert and no application, and Pressure by lot](../../../../assets/images/applications/findings-review-en.webp)

1. Go to **Reports → Sanitation** and click **Open analytics**.
2. On the **Findings** tab, check the **Review first** card. It lists the lots whose latest route, in the last 30 days, triggered an alert and that have had no application against that question since.
3. On the lot, click **Schedule** and choose:
   - **Schedule field task**: the field task in the current field cycle, with its application order.
   - **Plan Application**: an order on its own for the lot.

Until the order is dispatched, the lot stays on the list marked **Order OA-… pending**.

## See what an application did

- **The application's page**: the **Monitoring before and after** card compares, per target and lot, the latest route completed up to 14 days before with the first one completed 1 to 21 days after. It names the alert that justified it, or **No prior alert / preventive**.
- **Pressure by lot**, under **Findings**: the **Application** column says whether the lot's reading went down, stayed the same or went up, or is waiting for a route.
- **Detail by pest**: the **Trend** view marks the applications on the chart, and **See Applications** opens the list with **Before → after** and **Change**. The **By lot** view shows each lot by period, with its applications and the alerts with no application.

A route's **AI Debrief Summary** also takes the lot's recent applications into account.

## Compare control effectiveness

![Control effectiveness by tank mix: episodes, average before and after, and each mix's change](../../../../assets/images/applications/control-effectiveness-en.webp)

At the bottom of **Findings**, the **Control effectiveness** card groups the results **By sprayer**, **By contractor** or **By tank mix**. Use it to tell whether poor control comes from the equipment, the person applying or the product.

| Column | What it says |
|---|---|
| **Episodes (n)** | Applications evaluated. **n < 3** marks a small sample |
| **Avg. before** / **Avg. after** | Average reading before and after |
| **Avg. change** | Average change in the reading |
| **% improved** or **% below threshold** | Episodes where the reading went down or, when the field has an alert, ended below its threshold |

Several applications in a row on the same lot and against the same target, with no route in between, count as one episode. An episode with more than one sprayer, contractor or tank mix isn't credited to any of them; a note says how many were left out.

## Related

- [Sanitation reports](/en/sanitation/reports/)
- [Sanitation alerts](/en/alerts/configure/)
- [Tank mixes and rotation](/en/applications/tank-mixes/)
- [Application log](/en/applications/log/)
