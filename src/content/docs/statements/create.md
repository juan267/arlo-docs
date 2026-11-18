---
title: Crear una remisión
description: Crea una remisión con o sin precios, déjala pendiente o complétala, y descarga o envía su PDF.
---

Crea una remisión por cada carga que envías a un cliente. Necesitas permiso de **Escritura** en Remisiones.

![Remisión completada con sus líneas, precios y totales](../../../assets/images/statements/statement-es.webp)

## Crear una remisión

1. Ve a **Captura de datos → Remisiones** y haz clic en **Crear remisión**.
2. Elige **Con precios** o **Sin precios**. Puedes cambiarlo mientras sea borrador.
3. En **Cliente**, elige el cliente. Revisa la **Fecha de envío**, que por defecto es hoy.
4. Si aparece, elige el **Despacho vinculado** del ciclo de cosecha.
5. Llena los **Campos personalizados** obligatorios.
6. Haz clic en **Agregar linea de remisión**, elige el lote y la **Calidad del cultivo**, y escribe el peso en kg. Con precios, escribe el **Precio unitario** por kg. Repite por cada lote.
7. En **Estado**, cuando los **Requisitos** estén listos, haz clic en **Completar** (con su **Fecha de completado**) o en **Marcar como Pendiente**.

Al salir de borrador, la remisión recibe su serial y cuenta como venta en el ciclo que cubre su fecha de envío. Si no elegiste despacho, Arlo la vincula al despacho más cercano del cliente (±5 días).

Si tu finca usa [líneas en unidades de cosecha](/statements/configuration/), cada línea lleva **Unidades** y la remisión un solo **Peso de la remisión (kg)**, que se reparte entre las líneas.

:::note
Una remisión completada con precios se envía en PDF a ti, al cliente (si tiene correo) y a los destinatarios configurados. Sin precios no se envía hasta que los pongas.
:::

## Poner precios, editar o volver a borrador

- **Pendiente**: sigue editable. **Volver a Borrador** la devuelve a edición. Las líneas en unidades de cosecha solo cambian en borrador.
- **Completado sin precios**: muestra **Precios pendientes**. Haz clic en **Establecer precios**, escribe el precio de cada línea y haz clic en **Guardar precios**. Entonces se envía el PDF.
- **Sin precios en una finca que exige liquidación**: se completa al confirmar la [liquidación del cliente](/statements/settlements/).

## Cancelar o eliminar

Un borrador se elimina desde su fila. Una remisión pendiente o completada se cancela: conserva su serial y deja de contar como venta. Cancelar una completada requiere **Eliminación**.

## Descargar el PDF

En una remisión completada, abre **Opciones de descarga** y elige **Descargar con precios** o **Descargar sin precios**. Sin **Ver Precios**, siempre sale sin precios.

## Por WhatsApp o con el Asistente

Reenvía por [WhatsApp](/assistant/whatsapp/) las fotos de la remisión en papel con su ticket de báscula: Arlo propone una remisión pendiente para que la confirmes. El [Asistente](/assistant/overview/) también crea remisiones a partir de lo que le escribes.

## Relacionado

- [Remisiones](/statements/introduction/)
- [Liquidaciones del cliente](/statements/settlements/)
- [Clientes y catálogos](/statements/clients/)
- [Cargas masivas](/advanced/bulk-uploads/)
