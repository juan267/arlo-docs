---
title: Liquidaciones del cliente
description: Sube la liquidación que te envía el cliente, revisa sus líneas y causas de descarte, y completa la remisión con su precio.
---

La liquidación del cliente es el documento con el que el cliente dice cómo calificó y cuánto pagó por una remisión. Al confirmarla, Arlo completa la remisión con su precio y registra el descarte.

![Liquidación del cliente en una remisión, con sus líneas y kg por destino](../../../assets/images/statements/settlement-es.webp)

Solo se carga en remisiones **Pendiente**. Necesitas **Escritura** en Remisiones y **Administrar Precios**.

## Cargar y confirmar una liquidación

1. Ve a **Captura de datos → Remisiones**.
2. En la fila de la remisión, haz clic en **Subir liquidación**.
3. En **Archivos de la liquidación**, sube los PDF o fotos (JPG, PNG o WebP). Si son varios archivos, súbelos juntos.
4. Haz clic en **Leer liquidación**. La IA lee los archivos y la página se actualiza sola.
5. Revisa cada línea: **Clase del cliente**, **Destino**, **Kg**, **Precio por kg** y **Valor pagado**. Usa **Agregar línea** o **Quitar línea** si hace falta.
6. En cada línea con destino **Descarte**, elige la **Causa de descarte** o crea una con **Nueva causa de descarte**.
7. Revisa la **Fecha de completado** y haz clic en **Confirmar y completar remisión**.

Al confirmar, todas las líneas de la remisión quedan con un mismo precio por kg: lo pagado ÷ los kg despachados. La liquidación ya no se puede cambiar.

:::caution
La finca puede leer con IA hasta 50 archivos por día. Si se pasa del límite, llena las líneas a mano.
:::

Arlo avisa, sin bloquear, si las líneas no suman los kg o el total que imprime el cliente, o si el número de remisión no coincide con el serial. Para cambiar los archivos, usa **Subir otros archivos**: reemplazan la liquidación actual.

## Descarte y merma

- **Destinos**: **Exportación TP 1**, **Exportación TP 2**, **Exportación TP Industrial**, **Nacional** y **Descarte**.
- **Descarte**: los kg que fueron a **Nacional** o **Descarte**, como % de los kg calificados.
- **Merma**: kg despachados menos kg calificados. Es lo que se perdió en el camino y no cuenta como descarte.
- **Sin causa del cliente**: causa que ya trae Arlo para las líneas de descarte sin defecto nombrado.

Las causas sugeridas por la IA se crean al confirmar. Para renombrarlas, fusionarlas o eliminarlas, ve a [Clientes y catálogos](/statements/clients/).

## Por WhatsApp

Reenvía la liquidación por [WhatsApp](/assistant/whatsapp/). Arlo pregunta a qué remisión pendiente pertenece y la carga. Si nada requiere revisión, te propone confirmarla; si no, te envía el enlace para revisarla.

## Relacionado

- [Crear una remisión](/statements/create/)
- [Ajustes de remisiones](/statements/configuration/)
- [Reportes de remisiones](/statements/reports/)
