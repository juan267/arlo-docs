---
title: Dashboard and weather
description: Read your farm's dashboard by date, switch map layers, and check the weather and the spray window.
---

The **Dashboard** sums up one day on the farm: map, weather, one card per module and the period's numbers. Open it from **Farm → Dashboard**. You need the **Dashboard** permission.

![Dashboard with the lot map, map layers and the farm's weather](../../../../assets/images/getting-started/dashboard-en.webp)

## Pick the date

The **As of this date** bar controls the whole dashboard. Use the arrows to move by week or by day, and **Today** to come back. You can't pick a day after today.

## Read the dashboard

From top to bottom:

- **Restricted lots.** If any lot is inside a [pre-harvest or re-entry interval](/en/applications/intervals/), a notice lists them with the date they are clear. **Show on map** opens the layer.
- **Farm map.** Under **Map Layers**, pick **Field Tasks Status**, **Sanitation** (with a form picker), **Harvest Performance**, **Sales Revenue** or **Pre-harvest and re-entry**. You only see layers for modules you can open.
- **Weather** for the chosen day.
- **Module cards.** They show the day's and week's figures, with buttons such as **View Reports**. A card marked **Setup required** leads to [setting up the module](/en/getting-started/farm-setup/).
- **Farm Overview**: **Total Area** and, per period (**This week**, **This month**, **This quarter**, **This year**), **Total Harvest**, **Yield per Hectare**, **Avg Price**, **Revenue per Hectare**, **Total Costs** (supplies + field tasks) and **Task Completion**.

Money cards are hidden without the **See Prices** permission.

## Check the weather

Click the weather button (cloud and temperature) in the header of any page. The panel shows:

- **Now** and today's **Spray Window**.
- Charts for temperature, rain, wind, humidity, dew point, UV and ETo.
- **7-day rain − ETo**, sunrise and sunset, and the **Weekly forecast**.
- The **Weather alerts** link, which leads to [Weather alerts](/en/alerts/weather/).

Weather is read at the center of the farm's lots, or at its address until there are lots. All lots share the same point.

## Read the spray window

Each hour is rated **Good**, **Marginal** or **Not recommended** for spraying:

| Factor | Good | Not recommended |
|---|---|---|
| Wind | 5–15 km/h | below 3 or above 20 km/h |
| Gusts | up to 20 km/h | above 30 km/h |
| Delta-T | 2–8 °C | above 10 °C |
| Temperature | up to 30 °C | above 35 °C |

It is also **Not recommended** if it's raining, if 0.5 mm or a 60% chance of rain is expected within 2 hours, or during a temperature inversion (a calm night or dawn). A 40% chance makes it **Marginal**.

:::note
Hourly weather goes back 92 days. For older dates, Arlo uses daily NASA POWER data on a grid of about 55 km.
:::

## Related

- [Weather alerts](/en/alerts/weather/)
- [Lots](/en/getting-started/lots/)
- [Lot P&L](/en/costs/lot-pnl/)
