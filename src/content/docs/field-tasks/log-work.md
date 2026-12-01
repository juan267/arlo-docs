---
title: Registrar labores
description: Registra el trabajo hecho en campo, con o sin plan, y revisa, edita o exporta los registros de la finca.
---

Un registro de campo es trabajo hecho: fecha, lote, quién, cantidad y costo.

Necesitas permiso de escritura en Labores.

## Registrar trabajo hecho

![Formulario Registrar labor con labor, lote, contratista y cantidad llenos](../../../assets/images/field-tasks/quick-log-es.webp)

1. Ve a **Captura de datos → Registros de campo** y haz clic en **Registrar labor**. También está en **Buscar…**.
2. Elige la **Fecha**.
3. Elige la **Labor de campo**. Si es nueva, define su **Unidad** y cómo **Se paga**.
4. Elige el **Lote**.
5. Elige el **Contratista o grupo**. Si es nuevo, indica si es **Un contratista** o **Un grupo de contratistas**.
6. Para un grupo, marca los **Participantes** que trabajaron.
7. Llena **Unidades completadas** y **Precio por unidad**, o **Jornales** y **Tarifa de jornal**.
8. Haz clic en **Registrar labor**.

Opcional: **Notas** y **Salidas de insumos**, que quedan como salidas no planeadas.

Si la labor tiene máquinas, revisa **Máquinas** y escribe las **Horas de máquina**: se suman al horómetro de cada máquina. Ver [Máquinas en labores y salidas](/machinery/field-work/).

Si el lote está en [periodo de reentrada](/applications/intervals/), Arlo avisa; **Guardar de todos modos** registra igual.

Al guardar, el registro va al ciclo de esa fecha, que Arlo crea si no existe. Se suma a la labor planeada que coincida ese día, o a una asignación abierta. Si no hay ninguna, Arlo crea una labor **No planificada**.

## Registrar avance en una labor planeada

1. Abre el ciclo en **Planificación → Ciclos de campo**.
2. En la pestaña **Semana**, haz clic en el día de la labor.
3. Llena la **Cantidad completada** y el **Precio por unidad**, o los **Jornales** y el **Valor del jornal**.
4. En **Trabajadores**, desmarca a quien faltó. En una asignación abierta, marca quién trabajó.
5. Haz clic en **Crear ejecución de labor de campo**.

Se actualizan el avance, el estado y el costo de la labor. Las asignaciones abiertas solo se registran desde el ciclo.

:::caution
La fecha debe estar entre el inicio del ciclo y 5 días después de su fin. En una labor de varios días, debe caer en uno de sus días.
:::

## Ver y exportar registros

![Página Registros de campo con filtros y la lista de registros](../../../assets/images/field-tasks/field-logs-es.webp)

**Captura de datos → Registros de campo** lista los registros de la finca. Filtra por **Desde**, **Hasta**, **Labor**, **Lote**, **Contratista** y **Ciclo de campo**. **Actualizado por** muestra quién lo guardó por última vez y desde dónde (Web, WhatsApp, Asistente…).

**Exportar a Excel** descarga los registros filtrados, hasta 5.000 filas. La columna de costo y la exportación requieren permiso para ver precios.

## Editar o eliminar un registro

En la fila, haz clic en **Ver en la labor de ciclo**. Edita o elimina el registro en **Progreso Diario**. Eliminar requiere permiso de eliminación en Labores.

## Registrar por WhatsApp o con el Asistente

- En [WhatsApp](/assistant/whatsapp/), escribe «labor» y responde: día, lote, labor, quién trabajó y cantidad.
- El [Asistente de IA](/assistant/overview/) registra trabajo y crea las labores o contratistas que falten. Guarda solo cuando confirmas.

## Relacionado

- [Planear un ciclo de campo](/field-tasks/cycles/)
- [Cargar registros históricos](/field-tasks/backfill/)
- [Contratistas y cuadrillas](/field-tasks/contractors/)
