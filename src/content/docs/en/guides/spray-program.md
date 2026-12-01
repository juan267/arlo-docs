---
title: Plan and track your applications
description: "Set up the spray program: tank mixes and rotation, orders the warehouse dispatches, pre-harvest and re-entry warnings, effectiveness and the audit log."
---

This guide sets up the farm's application program end to end. By the end you will have tank mixes that rotate by lot on their own, orders the warehouse dispatches without redoing the math, warnings before anyone harvests or enters a sprayed lot, and a log ready for ICA or GlobalG.A.P.

You need the Supplies and Field Tasks modules. To see whether an application worked, Sanitation too.

## 1. Complete your supplies

On each agrochemical, fill in the **Registration, pre-harvest and re-entry intervals** card: active ingredient, registration number, pre-harvest interval in days and re-entry interval in hours. If the data sheet is attached, **Read data sheet with AI** proposes the values. Only exits recorded afterwards carry intervals. See [Pre-harvest and re-entry intervals](/en/applications/intervals/).

## 2. Create your tank mixes

Go to **Farm → Tank mixes → New tank mix**. Each tank mix holds its supplies, the dose of each (per tank, per litre, per tree or per hectare), the water and, if you like, what it is sprayed against. If you alternate three products against mites, create "Mites A", "Mites B" and "Mites C". See [Tank mixes and rotation](/en/applications/tank-mixes/).

## 3. Build the rotation on the field task

![Mix rotation of the Control de ácaros field task, with three tank mixes in order](../../../../assets/images/applications/mix-rotation-en.webp)

Open your spray field task in **Farm → Field Tasks**. Under **How it is done**, add the tank mixes to the **Mix rotation** in the order you alternate them. From then on Arlo recommends each lot the mix it is due. Use one field task per pest, not one per product.

## 4. Plan the application

Pick the case that fits:

- **The week's program**: in the field cycle, **Schedule labor**, choose the field task and the lots, and under **How the supplies are planned** choose **Tank mix**. Arlo loads the mix that is due and creates one application order per day.
- **A sanitation alert**: in **Reports → Sanitation → Open analytics**, the **Review first** card lists the lots with an alert and no application. **Schedule** creates the order with the lot and the target filled in.
- **A one-off spray**: in **Data entry → Supply Exits**, click **Plan application**.

The order moves no stock. If a supply falls short, you see it as a **Shortfall** before spraying. See [Application orders](/en/applications/orders/).

## 5. Dispatch from the warehouse

Whoever hands out the supplies opens **Data entry → Supply Exits**, **To dispatch** tab, and clicks **Dispatch**. They confirm the date, contractor, lots and actual tanks; the doses stay untouched. If rain splits the spray, dispatch some lots today and the rest another day. That is when stock goes down and the pre-harvest and re-entry intervals start.

If the person who sprays also hands out the supplies, skip the order: **New exit** in **Tank mix / Application** mode. See [Record an application](/en/applications/record/).

## 6. Respect the pre-harvest and re-entry intervals

While a lot is restricted, Arlo warns when harvest, bagging, field work or routes are recorded on it, on the phone offline and on WhatsApp too. Nobody is blocked: whoever saves anyway leaves their confirmation and their reason. The **Dashboard** and the daily email list the restricted lots.

## 7. Check whether it worked

After the next sanitation route, the application's page shows **Monitoring before and after**. Under **Findings**, **Control effectiveness** compares the results by sprayer, contractor and tank mix. See [Targets and control effectiveness](/en/applications/monitoring/).

## 8. Keep the audit ready

In **Reports → Supplies → Application log**, filter the season and download the Excel or the PDF with signatures. See [Application log](/en/applications/log/).

## What to check every week

- **To dispatch**: pending or partial orders past their date.
- **Review first**: lots with an alert and no application.
- **Rotation by lot**, in **Farm → Tank mixes**: the same letter two weeks in a row is a repeated mix.
- **Breaches**, on the application log: harvests made inside a pre-harvest interval.

## Related

- [Applications](/en/applications/introduction/)
- [Run weekly sanitation monitoring](/en/guides/weekly-sanitation/)
- [Plan and log the week's field work](/en/guides/weekly-field-work/)
- [Keep your supply inventory accurate](/en/guides/supply-inventory/)
