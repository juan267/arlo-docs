---
title: Ingresos de cosecha
description: Registra lo que entra del campo con báscula o contando unidades, desde la web, el celular sin conexión, WhatsApp o una importación.
---

Un ingreso de cosecha es lo que realmente entró del campo: lote, grupo, unidad, cantidad y peso neto. Arlo suma los ingresos del día por lote y grupo y los compara con la [programación](/harvest/scheduling/).

![Lista de ingresos de cosecha con filtros, pesos de báscula y peso neto](../../../assets/images/harvest/harvest-entries-es.webp)

## Registrar un ingreso

1. Ve a **Captura de datos → Ingresos de cosecha**.
2. Haz clic en **Agregar ingreso de cosecha**.
3. Si la finca usa ambos flujos, elige **Con vehículo** o **Sin vehículo**.
4. Elige la **Fecha de ingreso**, el lote, el grupo de cosecha y la unidad de cosecha.
5. Escribe las **Unidades de cosecha**, un número entero.
6. Con vehículo: elige el vehículo y escribe el **Peso bascula** y el **Peso vehículo vacío**. Sin vehículo: revisa el **Peso neto**.
7. Haz clic en **Guardar Ingreso de Cosecha**.

La cosecha real del día se actualiza. Si ningún ciclo cubre ese día, Arlo [crea uno](/harvest/cycles/).

**Ticket bascula** y **Remisión de campo** son opcionales.

Si el lote está en [carencia o reentrada](/applications/intervals/), Arlo muestra un aviso con el insumo y la fecha desde la que se puede cosechar. **Guardar de todos modos** guarda el ingreso con la marca **Con advertencia**.

## Entender el peso neto

- **Con vehículo**: peso báscula − peso vacío. El primer ingreso del día de un vehículo pide el peso vacío; los siguientes de ese día lo copian.
- **Sin vehículo**: capacidad de la unidad × cantidad. Corrígelo si alguna unidad no iba llena.

## Registrar sin conexión o por WhatsApp

En la [app instalada](/getting-started/mobile-and-search/), el formulario funciona sin internet. Los ingresos quedan **pendientes de sincronizar** y se envían solos al volver la conexión.

Por [WhatsApp](/assistant/whatsapp/), escribe «cosecha» y responde lote, grupo, unidad y cantidad; confirma con «sí». Crea un ingreso sin vehículo, así que el flujo **Sin vehículo** debe estar activo.

## Importar ingresos históricos

1. Haz clic en **Importar ingresos de cosecha** y luego en **Descargar plantilla**.
2. Llena una fila por ingreso: fecha y hora, lote, grupo, unidad y cantidad de unidades.
3. Sube el archivo (CSV, XLSX o XLS).

Cada fila es un ingreso sin vehículo. La carga corre en segundo plano y el resultado llega por correo. **Descargar ingresos actuales** exporta la lista en la misma plantilla.

## Editar o eliminar un ingreso

Usa el lápiz para editar (permiso de escritura) y la papelera para eliminar (permiso de eliminación). Filtra la lista por fecha, vehículo, lote, grupo o semana.

## Ingresos desde remisiones

Con **Crear ingresos de cosecha desde remisiones** activo en [Ajustes de remisiones](/statements/configuration/), cada remisión crea sus ingresos al salir de borrador, con la fecha de envío y la etiqueta **Remisión**. Mientras esté activo, no se pueden crear ingresos a mano, por importación, por el Asistente ni por WhatsApp.

:::note
[Embolse](/bagging/introduction/) cuenta racimos y no crea ingresos de cosecha. Los kg de Cosecha solo vienen de esta página o de las remisiones.
:::

## Relacionado

- [Plan de cosecha e inventario](/harvest/scheduling/)
- [Vehículos, unidades y grupos](/harvest/setup/)
- [WhatsApp](/assistant/whatsapp/)
