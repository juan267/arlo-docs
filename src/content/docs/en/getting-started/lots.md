---
title: Lots
description: Draw or import your farm's lots, record population changes, sowings and stages, and group lots into blocks.
---

A lot is a field on the farm with its map, variety, trees and area. Almost every module needs one. Only owners and admins can create, edit and import lots.

![Lots page with the list grouped by crop and the lot map](../../../../assets/images/getting-started/lots-en.webp)

## Create a lot

1. Go to **Farm → Lots** and click **Add Lot**.
2. Fill **Lot Name**, **Crop Type**, **Crop Variety** and **Number of Trees** (above 0).
3. Draw the boundary with **Draw**, or load a file with **Upload file** (Shapefile .zip, GeoJSON, KML or KMZ).
4. Click **Create Lot**.

If the variety is missing, add it in **Settings → Crop Varieties → Add Crop Variety**.

The boundary is required. **Area (ha)** is calculated from the map and you can change it. Optional: **Planting Date**, **Number of Reseedings** and, for plantain or banana, **Weeks to Harvest (override)**.

## Import many lots

1. On **Lots**, open **More actions** (⋯) → **Import Lots**.
2. Choose the **Geographic File** (Shapefile .zip, GeoJSON, KML or KMZ; up to 50 MB and 500 lots) and click **Upload & Preview**.
3. For a Shapefile, in **Confirm how to read your file** pick the name and area columns (m² or ha), and click **Continue to Preview**.
4. In **Review & Configure Lots**, adjust each row or tick **Exclude**. **Bulk Assign** fills variety, trees or reseedings on every row.
5. Click **Import N Lots**.

:::caution
The import is all or nothing: if one row fails, no lot is created and the error shows on the row. The preview expires after 1 hour.
:::

Shapefiles must use WGS84 or MAGNA-SIRGAS and include the .prj file.

## Record a population change

Owners, admins and employees.

1. Open the lot and click **View History**.
2. Click **Record Population Change**.
3. Fill the tree count, date and reason, and click **Save**.

If you change the tree count while editing the lot, fill **Reason for Change** so it goes into the history.

## Record sowings and stages

For seasonal crops (today, Cannabis).

1. On the lot, click **Record sowing**.
2. Fill **Sow date**, **Plant count** and **Cultivar**, and click **Save**.
3. To track progress, click **Record stage**, pick **Stage** (Vegetative, Flowering or Harvesting) and **Start date**.

**New sowing** closes the current cycle and moves it to **Previous sowings**. Sow week 1 runs from the sow date through day 7.

## Group lots into blocks

1. On **Lots**, open **More actions** (⋯) → **Lot Blocks**.
2. Click **Add block**, give it a name and color, and pick the lots.

Filter by block in **Lots and Blocks** and in reports.

## FAQ

**Can I delete a lot?** No. Lots, blocks, varieties, sowings and population changes can't be deleted in the app.

## Related

- [Create and set up your farm](/en/getting-started/farm-setup/)
- [Lot P&L](/en/costs/lot-pnl/)
- [Dashboard and weather](/en/getting-started/dashboard/)
