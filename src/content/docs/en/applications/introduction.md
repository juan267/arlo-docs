---
title: Applications
description: Plan, dispatch and record tank-mix sprays, track pre-harvest and re-entry intervals, and keep the application log ready for audits.
---

An application is a supply exit recorded as a tank mix: a spray, a foliar feed, a herbicide or a drench on one or more lots. Arlo works out each supply from the tanks and the doses, warns before anyone harvests or enters a freshly sprayed lot, and builds the log that ICA and GlobalG.A.P. ask for.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/6Br0FhcOFZw?rel=0&amp;hl=en&amp;cc_lang_pref=en&amp;cc_load_policy=1" title="Tank mixes, intervals and the application log" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video in Spanish with English subtitles: Tank mixes, intervals and the application log (4:31).*

## How it works

![Supply Exits with the To dispatch tab and the Application log, Plan application and New exit buttons](../../../../assets/images/applications/dispatch-queue-en.webp)

1. You define your **tank mixes** once, and the order each field task rotates them in.
2. You plan the spray as an **application order** (`OA-`). It moves no stock.
3. The warehouse **dispatches** it: the exit (`SI-`) is created, stock goes down and the pre-harvest and re-entry intervals start.
4. Arlo **warns** on harvest, field work and routes while the lot is restricted.
5. Sanitation routes show whether the application brought the pest down.
6. The **application log** puts it all together for the audit.

A small farm can skip the order and record the application straight on an exit.

## Where to find things

| What | Where |
|---|---|
| Tank mixes and rotation by lot | **Farm → Tank mixes** |
| A field task's mix rotation | **Farm → Field Tasks**, on the field task's page |
| A supply's pre-harvest and re-entry intervals | **Farm → Supplies**, when editing the supply |
| Orders to dispatch and applications | **Data entry → Supply Exits** |
| Planning inside a cycle | **Planning → Field Cycles** |
| Alerts with no application, and effectiveness | **Reports → Sanitation**, **Findings** tab |
| Application log | **Reports → Supplies** |
| Lots restricted today | **Dashboard** |

## Common tasks

- [Tank mixes and rotation](/en/applications/tank-mixes/)
- [Application orders](/en/applications/orders/)
- [Record an application](/en/applications/record/)
- [Pre-harvest and re-entry intervals](/en/applications/intervals/)
- [Targets and control effectiveness](/en/applications/monitoring/)
- [Application log](/en/applications/log/)

## Permissions

Applications use the [Supplies](/en/supplies/introduction/) permissions; they have none of their own.

- **View** tank mixes and orders: **Read** in Supplies.
- **Create tank mixes and plan orders**: **Read** in Supplies and **Write** in Supplies, Field Tasks or Sanitation.
- **Dispatch and record applications**: **Write** in Supplies.
- **Pre-harvest and re-entry warnings**: shown to anyone with **Read** in Supplies, Harvest, Field Tasks or Sanitation.

## Related

- [Plan and track your applications](/en/guides/spray-program/)
- [Supply exits](/en/supplies/exits/)
- [Sanitation reports](/en/sanitation/reports/)
