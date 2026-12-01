---
title: Salidas de insumos
description: Registra los insumos aplicados en uno o varios lotes, despacha órdenes de aplicación, llena el formulario desde una autorización de salida y registra devoluciones.
---

Una salida es un insumo aplicado en un lote, para una labor, por un contratista. Baja el inventario y lleva su costo al lote. Necesitas permiso de escritura en Insumos.

La página tiene dos pestañas: **Por despachar**, con las [órdenes de aplicación](/applications/orders/) que esperan a bodega, y **Salidas registradas**.

## Registrar salidas

![Formulario de nueva salida con contratista, labor, dos lotes y dos insumos](../../../assets/images/supplies/supply-exit-es.webp)

Cada lote que elijas recibe cada insumo que agregues.

1. Ve a **Captura de datos → Salida de insumos**.
2. Haz clic en **Nueva salida**.
3. Elige el **Contratista** y la **Tarea de campo**.
4. Revisa la **Fecha de salida** (por defecto, ahora).
5. Marca los **Lotes**, o agrega un bloque desde **Bloques de lotes**.
6. En **Modo de registro**, deja **Cantidades directas**.
7. Agrega insumos con **Agregar insumo**, o trae los de la labor con **Cargar predeterminados**.
8. Escribe la cantidad de cada insumo para cada lote, en unidad de consumo. **Aplicar a todos los lotes** copia un valor.
9. Haz clic en **Guardar salidas**.

Se guardan todas o ninguna, y el inventario baja empezando por lo que vence antes. Sin inventario suficiente, la cantidad se rechaza, salvo que la finca permita stock negativo.

:::caution
Cada salida se costea con el precio WAVCO del momento en que guardas, aunque pongas una fecha pasada.
:::

## Registrar una fumigación

Para una mezcla de tanque, elige **Mezcla / Aplicación** en **Modo de registro**: Arlo calcula las cantidades con los tanques y las dosis. Ver [Registrar una aplicación](/applications/record/). Si la fumigación tiene una orden, despáchala desde **Por despachar**.

## Llenar el formulario con una autorización de salida

Es el documento de la finca, en papel o PDF, con los insumos que salieron.

1. En **Adjuntar autorización de salida (opcional)**, elige el PDF o una foto. Queda adjunto de una vez.
2. Haz clic en **Llenar con el archivo** y espera unos 30 segundos.
3. Revisa los campos marcados **Del archivo**: Arlo llena solo fecha, lotes e insumos vacíos.
4. Elige el contratista y la labor, que nunca se llenan, y haz clic en **Guardar salidas**.

La finca tiene 50 lecturas de archivos con IA por día.

## Plan de insumos y «No planeado»

Una salida cuenta contra el **Plan de insumos** del ciclo si coinciden insumo, labor y lote. Si no, lleva la etiqueta **No planeado**. Ver [Planear un ciclo de campo](/field-tasks/cycles/).

## Editar o eliminar una salida

Usa el lápiz o la papelera en la lista. Al editar:

- Cambiar la cantidad ajusta el inventario y conserva el costo unitario original.
- Cambiar el insumo vuelve a costear con el WAVCO de hoy; no se permite si tiene devoluciones.

Al eliminar, el inventario vuelve. Las salidas guardadas hace más de 6 meses no se pueden editar ni eliminar.

## Devolver lo que sobró

1. Abre el insumo en **Finca → Insumos** y busca la salida en el **Historial de Transacciones**.
2. Haz clic en **Devolver**.
3. Escribe la **Cantidad a Devolver** y la **Fecha de Devolución**.
4. Haz clic en **Crear Devolución**.

El inventario sube al precio de esa salida. Una devolución no se puede eliminar.

## Otras formas de registrar

Por [WhatsApp](/assistant/whatsapp/), envía «salida de insumos» o reenvía la autorización. El [Asistente de IA](/assistant/overview/) también propone salidas.

## Relacionado

- [Aplicaciones](/applications/introduction/)
- [Entradas de insumos](/supplies/entries/)
- [Inventario y rebalanceo](/supplies/stock/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
