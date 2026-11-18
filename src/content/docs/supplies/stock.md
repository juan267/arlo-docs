---
title: Inventario y rebalanceo
description: Revisa la existencia de cada insumo hoy o en una fecha pasada, recibe avisos de vencimiento y corrige el inventario con un rebalanceo.
---

La lista de **Finca → Insumos** muestra la existencia y el precio promedio de cada insumo en ambas unidades. Un ícono de advertencia marca los insumos con productos vencidos o que vencen en 30 días.

![Página de un insumo con su inventario actual e historial de transacciones](../../../assets/images/supplies/supply-detail-es.webp)

## Revisar un insumo

1. Ve a **Finca → Insumos**.
2. Haz clic en el insumo.

El **Historial de Transacciones** lista entradas (verde), salidas (rojo) y devoluciones (azul). En la lista, **Estado de vencimiento** filtra lo vencido o por vencer, y **Exportar inventario actual** te envía el inventario por correo.

## Ver el inventario en una fecha pasada

1. En la página del insumo, ve a **Viajar en el Tiempo a Cualquier Fecha**.
2. Elige un atajo (**Hoy**, **Hace 1 Semana**…) o **Seleccionar Fecha** y luego **Ver Inventario en esta fecha**.

La tarjeta **Inventario al** muestra existencia, **Precio WAVCO** y **Valor Total** de ese día.

## Recibir avisos de vencimiento

Cada día a las 7 a. m., Arlo envía un correo a los destinatarios de **Reportes por Email** con los productos vencidos o que vencen en 7, 15 o 30 días. Cada producto se avisa una vez por plazo. Configura los destinatarios en [Ajustes de alertas y reportes por email](/alerts/settings/).

## Rebalancear un insumo

Usa el rebalanceo cuando el conteo físico no coincide con Arlo. Solo propietarios y administradores, en insumos con movimientos; si no tiene, define su [inventario inicial](/supplies/catalog/).

1. En la página del insumo, haz clic en **Rebalancear**.
2. Elige la **Fecha de rebalanceo** (no futura).
3. Escribe el **Inventario en unidad de compra** contado. Se permite un valor negativo.
4. Escribe el **Precio promedio de compra** por unidad. Será el nuevo WAVCO.
5. Marca la confirmación y haz clic en **Rebalancear este insumo**.

Los movimientos en o antes de la fecha quedan con la etiqueta **Referencia — no entra en stock/WAVCO**: siguen contando como compra y consumo del ciclo, pero no afectan el inventario. Las salidas posteriores se costean con el nuevo WAVCO.

:::caution
Un rebalanceo no se puede deshacer. Si la existencia y el precio son iguales a los de hoy, Arlo lo rechaza.
:::

## Rebalancear varios insumos desde Excel

1. En **Finca → Insumos**, haz clic en **Rebalancear Inventario**.
2. Haz clic en **Descargar Plantilla de Rebalanceo**.
3. Escribe la fecha (DD/MM/AAAA) en la celda superior.
4. Cambia existencia o precio solo en los insumos a rebalancear. Las filas sin cambios se ignoran; una celda amarilla vacía vale cero.
5. Carga el archivo en **Seleccionar Archivo de Rebalanceo** y haz clic en **Confirmar y Rebalancear**.

Si un insumo falla, no se rebalancea ninguno. Recibirás un correo con lo que se archivó.

## Relacionado

- [Entradas de insumos](/supplies/entries/)
- [Salidas de insumos](/supplies/exits/)
- [Mantén tu inventario de insumos al día](/guides/supply-inventory/)
