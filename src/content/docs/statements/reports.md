---
title: Reportes de remisiones
description: Analiza ventas, lotes y descarte de tus remisiones completadas, y descarga el detalle en XLSX.
---

Los reportes de remisiones muestran cuánto vendiste, a quién, de qué lotes y cuánto descarte te liquidó el cliente. Necesitas **Ver Reportes** en Remisiones; los montos requieren **Ver Precios**.

![Reporte de remisiones con filtros, totales y ventas en el tiempo](../../../assets/images/statements/statement-reports-es.webp)

## Abrir los reportes

1. Ve a **Reportes → Remisiones**.
2. Elige el período en **Filtros rápidos** (**Este mes**, **Mes pasado**, **Este trimestre**, **Este año**) o en **Rango personalizado**.
3. Opcional: haz clic en **Filtros** para filtrar por lote o bloque, variedad, calidad, cliente o ciclo de cosecha.

Solo cuentan las remisiones **Completado**, por su fecha de completado. Las pendientes no aparecen hasta que se completan.

## Pestañas

| Pestaña | Qué muestra |
|---|---|
| **Resumen** | Totales del período y su evolución, frente al período anterior. |
| **Detalle** | Tabla que agrupas por día, remisión, cliente o lote con **Agrupar por**. Se baja con **Descargar XLSX**. |
| **Comparar lotes** | Ventas y peso de dos o más lotes lado a lado. |
| **Descarte** | El descarte de las remisiones con liquidación del cliente confirmada. |

## Revisar el descarte

La pestaña **Descarte** solo tiene datos si confirmaste [liquidaciones del cliente](/statements/settlements/).

- **Qué corregir primero**: cada causa de descarte con sus kg y su **% de lo calificado**. Con **Ver Precios**, también la **Pérdida por descarte** estimada.
- **% de descarte en el tiempo**: muestra si el descarte está bajando.
- **Por cliente** y **Por lote**: el descarte de cada uno. Las remisiones con varios lotes no entran en la vista por lote.
- **Peso por destino** y **Merma**: cómo se repartieron los kg y cuánto se perdió en el camino.

:::note
La pérdida por descarte es un estimado: los kg de cada línea de descarte por la diferencia con el precio de exportación del mismo cliente en esas fechas.
:::

## Relacionado

- [Liquidaciones del cliente](/statements/settlements/)
- [Reportes de cosecha](/harvest/reports/)
- [De la cosecha a la venta](/guides/harvest-to-sale/)
