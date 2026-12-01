---
title: Record an application
description: Record a spray as a tank mix on a supply exit, with tanks per lot, doses and targets, and review its page.
---

Record here an application that was already done and had no order: Arlo works out each supply's exit on each lot from the tanks and the doses. If the spray was planned ahead, dispatch its [application order](/en/applications/orders/) instead. You need **Write** in Supplies.

## Record the application

![New exit in Tank mix / Application mode with the mix loaded, the lot's tanks, the doses and the preview](../../../../assets/images/applications/record-application-en.webp)

1. Go to **Data entry → Supply Exits** and click **New exit**.
2. Choose the **Contractor**, the **Field task**, the **Exited at** date and the **Lots**.
3. Under **Entry mode**, choose **Tank mix / Application**. A field task with a mix rotation or a default sprayer selects it for you.
4. Under **1. Tank mix**, check the mix that came loaded, the one the lots are due in the rotation. You can pick another, or none and type the supplies.
5. Under **2. Tank and lots**, check the **Tank capacity** and enter each lot's **Tanks**. The **Target discharge per tree** works them out from the lot's trees; with a drone, the **Target water volume** works them out from the area.
6. Under **3. Supplies and doses**, check each supply's **Dose** and **Dose basis**. The dose is the same on every lot.
7. Check **4. Per-lot exit preview**: these are the quantities that leave stock.
8. Click **Save exits**.

The tank capacity comes from the sprayer chosen under **Machines**; with no sprayer, use a quick pick of 20, 200, 600 or 2,000 L. If you sprayed only part of a lot, change its **Sprayed trees** or its **Sprayed area (ha)**.

:::note
If a dose is far higher or lower than the supply's usual dose on your farm, Arlo shows an **Unusually high dose** or **Unusually low dose** warning. It is there to catch unit mistakes; it doesn't stop you from saving.
:::

## Set the target and the audit details

- **Target (pest / disease)**: choose a question from your sanitation forms, or type a reason such as "weeds" or "foliar". It comes filled from the tank mix or the field task. See [Targets and control effectiveness](/en/applications/monitoring/).
- **Additional details & notes**: **Recommended by**, **Applicator** (blank if the contractor applied it) and, if this application needs different ones, **Pre-harvest interval (PHI, days)** and **Restricted-entry interval (REI, hours)**.

## Catalog mix or custom mix

If you change the doses, the application still counts as that tank mix. If you add, remove or swap a supply, it becomes a **Custom mix** and doesn't move the lot's turn in the rotation.

## Review the application's page

![An application's page with its mix parameters, doses, per-lot breakdown and monitoring before and after](../../../../assets/images/applications/application-en.webp)

On the **Registered exits** tab, applications carry the **App.** mark and their targets. The **Applications only** filter hides every other exit. Click the exit's number to see:

- **Mix parameters** and **Mix doses**, with what was **Issued**, **Returned** and **Net applied** for each supply.
- **Per-lot breakdown**: tanks, trees or area, and water.
- **Monitoring before and after**, if the application has monitored targets.
- **Exit slip**, the PDF to sign.

## Edit or discard

Use **Edit** or **Discard** on the page, up to 6 months after recording it. When editing you can change tanks, doses and lots, or switch from **Tank mix / Application** to **Direct quantities**; the exit's number stays the same. A [return](/en/supplies/exits/#return-unused-supply) doesn't change the mix: it is subtracted under **Net applied**.

## Related

- [Application orders](/en/applications/orders/)
- [Tank mixes and rotation](/en/applications/tank-mixes/)
- [Pre-harvest and re-entry intervals](/en/applications/intervals/)
- [Supply exits](/en/supplies/exits/)
