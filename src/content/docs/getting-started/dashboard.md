---
title: Panel de control y clima
description: Lee el panel de control de tu finca por fecha, cambia las capas del mapa y revisa el clima y la ventana de aplicación.
---

El **Panel de Control** resume un día de la finca: mapa, clima, una tarjeta por módulo y los números del periodo. Ábrelo en **Finca → Panel de Control**. Necesitas el permiso **Panel de Control**.

![Panel de Control con el mapa de lotes, las capas y el clima de la finca](../../../assets/images/getting-started/dashboard-es.webp)

## Elegir la fecha

La barra **Según fecha** controla todo el panel. Usa las flechas para moverte por semana o por día, y **Hoy** para volver. No puedes elegir un día después de hoy.

## Leer el panel

De arriba abajo:

- **Lotes restringidos.** Si algún lote está en [carencia o reentrada](/applications/intervals/), un aviso los lista con la fecha en que quedan libres. **Ver en el mapa** abre la capa.
- **Mapa de la finca.** En **Capas del Mapa** elige **Estado Tareas**, **Sanidad** (con selector de formulario), **Rendimiento Cosecha**, **Ingresos por Ventas** o **Carencia y reentrada**. Solo ves capas de módulos que puedes abrir.
- **Clima** del día elegido.
- **Tarjetas de módulo.** Muestran las cifras del día y de la semana, con botones como **Ver Reportes**. Una tarjeta con **Configuración requerida** lleva a [configurar el módulo](/getting-started/farm-setup/).
- **Resumen de la Finca**: **Área Total** y, por periodo (**Esta semana**, **Este mes**, **Este trimestre**, **Este año**), **Cosecha Total**, **Rendimiento por Hectárea**, **Precio Promedio**, **Ingreso por Hectárea**, **Costos Totales** (insumos + labores) y **Avance de Labores**.

Las tarjetas de dinero se ocultan sin el permiso **Ver Precios**.

## Revisar el clima

Haz clic en el botón del clima (nube y temperatura) en el encabezado de cualquier página. El panel muestra:

- **Ahora** y la **Ventana de aplicación** de hoy.
- Gráficas de temperatura, lluvia, viento, humedad, punto de rocío, UV y ETo.
- **Lluvia − ETo en 7 días**, salida y puesta del sol y **Pronóstico de la semana**.
- El enlace **Alertas del clima**, que lleva a [Alertas de clima](/alerts/weather/).

El clima se lee en el centro de los lotes de la finca, o en su dirección mientras no hay lotes. Todos los lotes comparten el mismo punto.

## Leer la ventana de aplicación

Cada hora sale como **Buena**, **Marginal** o **No recomendada** para aplicar:

| Factor | Buena | No recomendada |
|---|---|---|
| Viento | 5–15 km/h | menos de 3 o más de 20 km/h |
| Ráfagas | hasta 20 km/h | más de 30 km/h |
| Delta-T | 2–8 °C | más de 10 °C |
| Temperatura | hasta 30 °C | más de 35 °C |

También es **No recomendada** si llueve, si se esperan 0,5 mm o 60 % de probabilidad de lluvia en 2 horas, o si hay inversión térmica (noche o madrugada en calma). Un 40 % de probabilidad la vuelve **Marginal**.

:::note
El clima por hora llega hasta 92 días atrás. Para fechas anteriores, Arlo usa datos diarios de NASA POWER, con una cuadrícula de unos 55 km.
:::

## Relacionado

- [Alertas de clima](/alerts/weather/)
- [Lotes](/getting-started/lots/)
- [PyG de lotes](/costs/lot-pnl/)
