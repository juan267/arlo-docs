---
title: Plan de cosecha e inventario
description: Programa la cosecha y los despachos de un ciclo, sigue el balance de inventario y simula cambios antes de volverlos plan.
---

Dentro de un [ciclo de cosecha](/harvest/cycles/) planeas qué cosecha cada grupo por día y qué kg salen a cada cliente.

![Calendario del plan de cosecha de un ciclo con las programaciones por día, lote y grupo](../../../assets/images/harvest/harvest-plan-es.webp)

## Programar una cosecha

1. Abre el ciclo en **Planificación → Ciclos de cosecha**.
2. En **Plan de Cosecha**, haz clic en un día del calendario o en **Planificar Cosecha**.
3. Elige la **Fecha Programada** (dentro del ciclo), el lote, el grupo de cosecha y la unidad de cosecha.
4. Escribe el **Total de Unidades de Cosecha**, un número entero.
5. Guarda.

El formulario muestra el **Peso Total**. Para editar o eliminar, haz clic en la programación. **Imprimir PDF de programación** imprime el plan.

Para registrar lo cosechado, usa **Registrar entrada de cosecha** en la programación: abre el [ingreso](/harvest/entries/) con lote, grupo y fecha llenos.

:::note
En fincas con [Embolse](/bagging/introduction/), cada lunes se escriben programaciones con los racimos que se deben cosechar esa semana. Se omite un lote que ya tiene una programación esa semana. Ajústalas aquí: Embolse nunca las borra.
:::

## Planear un despacho

1. En **Plan de Despachos**, haz clic en un día o en **Planificar Despacho**.
2. Elige la **Fecha de Despacho**, el **Cliente** (activo) y el **Tipo de cultivo**.
3. Escribe el **Peso** y, si quieres, una **Nota**.
4. Guarda.

Cada despacho muestra su remisión y su cumplimiento: **Cumplido** (95–105 %), **Parcialmente Cumplido**, **Sin Cumplir** o **Sobre Entregado**.

## Crear la remisión de un despacho

Haz clic en **Crear remisión** en el despacho, o en **Crear remisión de despacho** en el encabezado del ciclo. Se abre un borrador vinculado al despacho; sigue en [Crear una remisión](/statements/create/).

## Revisar el balance de inventario

En **Resumen**, el **Balance de Inventario** muestra cada día: inicial + cosecha − ventas = balance, real y planeado. Las ventas reales son remisiones pendientes o completadas, por fecha de envío; las planeadas son los despachos.

- **Plan al día** parte del inventario real de hoy.
- **Plan original** muestra el plan tal como se programó.

**Descargar Excel** exporta la tabla.

## Simular cambios

1. En el **Balance de Inventario**, haz clic en **Simular**.
2. Haz clic en las celdas para cambiar la cosecha y las ventas de cada día, o usa **Agregar cosecha** y **Agregar venta**.
3. Haz clic en **Convertir en plan**.
4. Revisa las filas (**Nuevo**, **Actualiza**, **Elimina**) y asigna lote o cliente donde falte.
5. Haz clic en **Crear registros**.

La simulación no toca los datos reales hasta crear los registros. Los pesos se redondean a unidades enteras; 0 kg elimina una programación o despacho existente.

## Relacionado

- [Ciclos de cosecha](/harvest/cycles/)
- [Ingresos de cosecha](/harvest/entries/)
- [Crear una remisión](/statements/create/)
