---
title: Registro de aplicaciones
description: Consulta el registro de aplicaciones para auditorías ICA y GlobalG.A.P., revisa el cumplimiento de la carencia y descárgalo en Excel o PDF.
---

El registro de aplicaciones es el reporte de auditoría: una fila por cada insumo aplicado en cada lote, con su ingrediente activo, registro, dosis, objetivo, equipo, intervalos y la primera cosecha posterior. No muestra precios ni costos.

Necesitas **Ver Reportes** en Insumos. También lo abre quien tiene **Ver Reportes** en Sanidad y **Lectura** en Insumos; esa persona no ve las pestañas con costos.

## Abrir el registro

![Registro de aplicaciones con sus filtros, las cuatro tarjetas de cumplimiento y una fila de incumplimiento confirmado](../../../assets/images/applications/application-log-es.webp)

1. Ve a **Reportes → Insumos**.
2. Abre la pestaña **Registro de aplicaciones**.
3. Elige las fechas.

También llegas con el botón **Registro de aplicaciones** de **Captura de datos → Salida de insumos**.

## Filtrar

- **Qué incluye**: **Aplicaciones y salidas fitosanitarias** (por defecto: las mezclas de tanque y las salidas con objetivo o con intervalos), **Solo aplicaciones (mezcla de tanque)** o **Todas las salidas**.
- **Cumplimiento de carencia**: un estado de la tabla de abajo.
- Lote, **Cultivo**, insumo, **Blanco biológico**, **Fumigadora o máquina** y contratista.
- Orden: **Más recientes** o **Cronológico**.

Las salidas devueltas por completo no aparecen.

## Leer el cumplimiento

Arriba hay cuatro tarjetas: **Aplicaciones**, **Lotes tratados**, **Cumplimiento de carencia** e **Incumplimientos**. **Ver incumplimientos** filtra la tabla.

Cada fila compara la fecha de **Cosecha habilitada**, cuando terminan la carencia y la reentrada, con la primera cosecha del lote después de la aplicación:

| Estado | Qué significa |
|---|---|
| **Cumple** | La primera cosecha fue después de la fecha habilitada |
| **En carencia / reentrada** | El intervalo sigue corriendo y no hay cosecha |
| **Sin cosecha posterior** | El intervalo terminó y no hay cosecha registrada |
| **Incumplimiento (confirmado)** | Se cosechó antes, y alguien confirmó el aviso |
| **Incumplimiento (sin confirmar)** | Se cosechó antes sin confirmar: sin conexión, carga masiva o remisión |
| **Sin carencia** | El insumo no tiene intervalos |

Un incumplimiento muestra quién confirmó, el motivo y cuántas cosechas más hubo antes de la fecha habilitada. Sin el módulo Cosecha, el registro muestra los intervalos y la fecha habilitada, sin las columnas de cosecha.

## Completar datos antes de una auditoría

- **Ingrediente activo** y **Registro ICA / sanitario**: edítalos en el [insumo](/applications/intervals/#definir-los-intervalos-de-un-insumo). El registro muestra el valor nuevo en todas sus filas.
- **Blanco biológico**, **Recomendado por** y **Aplicador**: edita la [aplicación](/applications/record/#editar-o-descartar).
- La **Justificación de monitoreo** sale sola: la alerta que activó la ruta anterior a la aplicación, o **Sin alerta previa / preventiva**.

## Descargar

- **Descargar Excel**: una sola hoja con una columna por dato, lista para filtrar.
- **PDF**: horizontal, con el encabezado de la finca y las firmas **Responsable técnico** y **Administrador / Responsable de finca**. Admite hasta 1.000 filas; si hay más, acota las fechas o descarga el Excel.

Ambos respetan los filtros y se descargan de inmediato.

## Relacionado

- [Carencia y reentrada](/applications/intervals/)
- [Objetivos y eficacia de control](/applications/monitoring/)
- [Reportes de insumos](/supplies/reports/)
- [Exportaciones](/advanced/exports/)
