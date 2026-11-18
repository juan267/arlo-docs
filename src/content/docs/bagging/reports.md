---
title: Reportes de embolse
description: Revisa el flujo de racimos, el peso, el destino de lo embolsado y la edad a cosecha por lote, y descarga los datos en XLSX.
---

Los reportes de embolse muestran cuántos racimos se embolsaron y cosecharon, cuánto pesaron y qué pasó con cada cohorte. Ve a **Reportes → Embolse**, o usa el botón **Reportes** en la página de Embolse. Necesitas el permiso de reportes de Cosecha.

![Reportes de embolse con filtros, flujo de racimos, peso y destino de lo embolsado](../../../assets/images/bagging/bagging-reports-es.webp)

## Filtrar el reporte

1. Elige el **Cultivo**. El reporte muestra un cultivo a la vez.
2. Elige un **Rango rápido** (**Esta semana**, **Este mes**, **Mes pasado**, **Este trimestre**, **Este año**) o las fechas **Desde** y **Hasta**. Por defecto, el año hasta hoy.
3. Si quieres, elige **Comparar con**: **Período anterior** o **Año anterior**.
4. Elige los **Lotes**.

El reporte se actualiza al cambiar cualquier filtro.

## Entender los períodos

Cada sección dice qué cuenta:

- **Cohortes embolsados en S1–S20**: los cohortes embolsados en las semanas que toca el rango.
- **Registrado del … al …**: los registros con fecha dentro del rango, sin los de la importación de apertura.

Los estados y los racimos en campo siempre son a hoy.

## Leer las tarjetas y gráficas

- **Flujo**: **Racimos embolsados**, **Racimos cosechados** y **Racimos embolsados / ha**. Los lotes sin área quedan fuera de los valores por hectárea.
- **Peso**: **Kg cosechados** y **Peso promedio de racimo**, solo de las semanas pesadas.
- **Racimos en campo**: todos los cohortes, a hoy.
- **Destino de lo embolsado**: cosecha, pérdidas, dados de baja y en campo.

Las gráficas muestran el destino por lote, las pérdidas por motivo, los racimos y kg por semana, y **Edad a cosecha por lote**: las semanas a cosecha configuradas contra la edad real a la que se cosechó.

## Descargar los datos

- **Descargar XLSX** baja dos hojas: **Cohortes** y **Cosecha por semana**.
- En la página de Embolse, **⋯ → Exportar 2026** baja todos los cohortes del año, de ambos cultivos.

El [Asistente de IA](/assistant/overview/) y las [apps de IA conectadas](/assistant/connected-ai-apps/) pueden leer los cohortes y la proyección, pero no registran embolse.

## Relacionado

- [Embolse](/bagging/introduction/)
- [Registrar embolse, cosecha y pérdidas](/bagging/record/)
- [Reportes de cosecha](/harvest/reports/)
