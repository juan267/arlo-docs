---
title: Costos indirectos
description: Registra gastos generales de la finca, únicos o recurrentes, y repártelos entre los lotes según su área.
---

Un costo indirecto es un gasto general de la finca, como energía, internet o mantenimiento de vías. Arlo lo reparte entre los lotes según su área y lo muestra en la [PyG de lotes](/costs/lot-pnl/). Solo el propietario y los administradores pueden verlos y editarlos.

![Lista de movimientos de costos indirectos](../../../assets/images/costs/indirect-costs-es.webp)

Cada lote del costo necesita área: su **Área (ha)** si es mayor que 0, o si no el área de su polígono en el mapa.

## Registrar un costo indirecto

1. Ve a **Captura de datos → Costo indirecto**.
2. Haz clic en **Agregar costo**.
3. Escribe el **Nombre** y elige la **Cuenta de gasto**.
4. Escribe el **Monto**, en la moneda de la finca.
5. Revisa la **Fecha**: define el periodo de la PyG donde cae el costo.
6. En **Asignación**, elige **Todos los lotes** o **Lotes elegidos**. Con lotes elegidos, marca **Incluir** en cada lote o haz clic en un bloque de lotes.
7. Haz clic en **Guardar**.

Cada lote recibe su **Cuota** en la PyG, en la fecha del costo. La cuenta de gasto sale de una lista fija y solo sirve para agrupar y filtrar.

## Programar un costo recurrente

1. En **Costo indirecto**, abre la pestaña **Recurrentes**.
2. Haz clic en **Agregar costo recurrente**.
3. Escribe el **Nombre**, la **Cuenta de gasto** y el **Monto predeterminado**.
4. Elige la **Frecuencia**: semanal, quincenal, mensual, trimestral o anual.
5. Elige la fecha en **Inicia el**. Deja **Termina el** en blanco si no tiene fin.
6. Elige la asignación y haz clic en **Guardar**.

Arlo crea un movimiento por cada periodo desde la fecha de inicio hasta hoy, y cada noche agrega el que llega. Aparecen como **Recurrente** en la pestaña **Movimientos** y puedes editar cada uno por separado. Cambiar la plantilla no modifica los movimientos ya creados.

Para pausarlo, desmarca **Activo**; al reactivarlo, Arlo crea los periodos que faltaron. Si eliminas la plantilla, los movimientos pasados se conservan.

:::caution
El reparto sigue el área actual de cada lote. Si cambias el área de un lote, se recalculan sus costos indirectos pasados y cambia la PyG histórica.
:::

## Preguntas frecuentes

**¿Por qué no puedo guardar?** Algún lote no tiene área y su fila aparece resaltada. Escribe sus hectáreas y haz clic en **Guardar área**; queda guardada en el lote.

**¿Un lote nuevo entra en los costos que ya existen?** No, ni siquiera con **Todos los lotes**. En un costo recurrente entra desde el siguiente periodo.

**¿Cómo quito un periodo de un costo recurrente?** Pon su monto en 0. Si lo eliminas con la plantilla activa, Arlo lo vuelve a crear esa noche.

**¿Por qué un costo recurrente dejó de generarse?** Un lote de su asignación no tiene área; un aviso amarillo lo nombra. Al corregirla, Arlo crea los periodos que faltaron.

## Relacionado

- [Controla los costos de tu finca](/guides/track-costs/)
- [PyG de lotes](/costs/lot-pnl/)
- [Lotes](/getting-started/lots/)
