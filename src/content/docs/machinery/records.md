---
title: Registrar mantenimiento
description: Registra mantenimientos, reparaciones, limpiezas y calibraciones de una máquina, reinicia sus planes y descarga la hoja de vida en Excel.
---

Un mantenimiento es un trabajo hecho en una máquina: mantenimiento, reparación, limpieza o calibración. Reinicia los planes que cumple y queda en la hoja de vida de la máquina. Necesitas permiso de escritura en Maquinaria.

## Registrar desde un plan

La forma rápida cuando el trabajo es el de un plan.

![Diálogo Registrar de un plan con la fecha, las horas de la máquina, qué se hizo, quién lo hizo y los archivos](../../../assets/images/machinery/plan-dialog-es.webp)

1. Abre la máquina en **Finca → Maquinaria**.
2. En el plan, haz clic en **Registrar**. El tipo queda fijo y **Qué se hizo** llega con el nombre del plan.
3. Revisa la **Fecha** y escribe las **Horas de la máquina** si las tienes.
4. Opcional: **Realizado por** y **Archivos**.
5. Si la máquina tiene otros planes del mismo tipo, marca en **También completa** los que cubrió este trabajo.
6. Haz clic en **Guardar**.

El plan vuelve a contar desde la fecha que pusiste. Para agregar notas, usa **Abrir el formulario completo**.

## Registrar con el formulario completo

Úsalo para una reparación, para un trabajo que cubre varios planes o para uno sin plan.

![Formulario Registrar mantenimiento de una limpieza con el plan Limpieza de boquillas marcado](../../../assets/images/machinery/record-form-es.webp)

1. Ve a **Finca → Maquinaria**, pestaña **Mantenimientos**, y haz clic en **Registrar mantenimiento**. Desde la página de una máquina, el botón de la **Bitácora** trae la máquina elegida.
2. Llena los campos.
3. Haz clic en **Guardar mantenimiento**.

| Campo | Qué es |
|---|---|
| **Máquina** | La máquina que recibió el trabajo. Solo máquinas activas. |
| **Fecha** | El día en que se hizo. Hoy o antes. |
| **Tipo** | **Mantenimiento**, **Reparación**, **Limpieza** o **Calibración**. |
| **Planes que cumple** | Los planes de la máquina de ese tipo, con su estado. Marca los que cubre este trabajo: muestran **Se reinicia** y vuelven a contar desde esta fecha. Una reparación no completa planes. |
| **Qué se hizo** | Obligatorio. Por ejemplo «Cambio de aceite de motor y filtro». |
| **Realizado por** | Un trabajador, un taller o el concesionario. Obligatorio en una calibración. |
| **Horas de la máquina** | Lo que marca el horómetro ese día, no lo que duró el trabajo. Arlo muestra las horas que tiene. Se guarda como la lectura de ese día. |
| **Archivos** | La factura, la planilla de calibración o una foto (PDF, JPEG, PNG o WebP). Se adjunta al elegirlo. |
| **Notas** | Repuestos usados, observaciones o recomendaciones. |

Si un plan completado tenía horas y no las escribes, Arlo usa las horas que tenía la máquina ese día.

## Revisar los mantenimientos

![Pestaña Mantenimientos con los filtros, la cuadrícula Últimos 12 meses y la tabla](../../../assets/images/machinery/records-es.webp)

La pestaña **Mantenimientos** de **Finca → Maquinaria** muestra:

- **Filtros**: **Fecha** (**Hoy**, **Esta semana**, **Este mes**, **Desde** y **Hasta**), **Máquina** y **Tipo**.
- **Últimos 12 meses**: una fila por máquina y una letra por mantenimiento en su mes (**M** mantenimiento, **R** reparación, **L** limpieza, **C** calibración), con su **Plan más urgente**. Sigue los filtros de máquina y tipo; el de fechas solo aplica a la tabla.
- **La tabla**: **Fecha**, **Máquina**, **Tipo**, **Qué se hizo**, **Realizado por**, **Horas**, **Planes que completó** y **Archivos**.

**Descargar Excel** baja la tabla filtrada: la hoja de vida que piden las auditorías.

## Editar o descartar

Usa el lápiz en la tabla o **Editar** en la **Bitácora**: un mantenimiento se edita en cualquier momento. **Descartar** lo quita del historial: los planes que completó vuelven a contar desde la vez anterior y su lectura de horas se borra. Descartar requiere permiso de eliminación en Maquinaria.

:::tip
También puedes contárselo al [Asistente de IA](/assistant/overview/): «ayer el taller le cambió el aceite al Kubota, marcaba 1.260 horas».
:::

## Relacionado

- [Planes de mantenimiento](/machinery/plans/)
- [Horas de máquina](/machinery/hours/)
- [Exportaciones](/advanced/exports/)
