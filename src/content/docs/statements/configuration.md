---
title: Ajustes de remisiones
description: Configura el serial, la liquidación del cliente, la cosecha desde remisiones, el PDF, los campos personalizados y los destinatarios.
---

Estos ajustes definen cómo se numeran, se llenan y se envían las remisiones. Ve a **Módulos → Ventas → Ajustes** (página **Configuración de remisiones**). Necesitas **Escritura** en Remisiones.

![Página de configuración de remisiones con información de la empresa y prefijo](../../../assets/images/statements/statement-settings-es.webp)

## Información de la empresa

Nombre y dirección de la finca para el PDF. **Subir logo** agrega el logo.

## Configurar el serial

En **Configuración de prefijo**:

- **Prefijo de serie para remisiones**: por defecto `ST`, así que los seriales quedan `ST-1`, `ST-2`…
- **Número inicial**: dónde empieza la numeración. Se ignora si ya hay seriales más altos con ese prefijo.
- **Próximo serial generado** muestra el siguiente.

La remisión recibe su serial al salir de borrador y lo conserva aunque se cancele.

## Exigir la liquidación del cliente

En **Liquidación del cliente**, activa **Exigir liquidación del cliente para completar remisiones**. Las remisiones **Sin precios** se completan solo al confirmar su [liquidación del cliente](/statements/settlements/), y al quedar pendientes se envían al cliente. Las creadas **Con precios** se completan como siempre.

## Conectar remisiones con cosecha

La tarjeta **Cosecha** aparece si la finca tiene el módulo de Cosecha, y solo para propietarios y administradores.

- **Líneas en unidades de cosecha**: las líneas de remisiones nuevas se escriben en unidades (por ejemplo, 204 canastillas) y la remisión lleva un solo peso de báscula.
- **Crear ingresos de cosecha desde remisiones**: cada línea queda como un [ingreso de cosecha](/harvest/entries/) de su lote en la fecha de envío. Pide un **Grupo de cosecha**.
- **Unidad de cosecha predeterminada**: obligatoria para ambas opciones. Si un cultivo usa otra unidad, elígela en su fila en vez de **Usar la predeterminada**.

Los ingresos se crean cuando la remisión sale de borrador y se borran si se cancela o vuelve a borrador. No se crean para un lote que ya tiene ingreso ese día. Ambas opciones aplican solo a remisiones nuevas.

:::caution
Con **Crear ingresos de cosecha desde remisiones** activo, las remisiones son la única forma de registrar cosecha: no se crean ingresos a mano, por carga masiva, con el Asistente ni por WhatsApp.
:::

## Personalizar el PDF

**Encabezado personalizado** y **Pie de página personalizado** agregan texto con formato a cada PDF.

## Agregar campos personalizados

En **Campos personalizados**, haz clic en **Agregar campo personalizado**. Márcalo **Obligatorio** o muéstralo según otro campo con **Visible si**. **Archivar** lo quita de remisiones nuevas sin borrar valores pasados; **Recuperar** lo devuelve.

## Agregar destinatarios

En **Correos electrónicos**, haz clic en **Agregar destinatario**. Cada destinatario recibe en copia oculta toda remisión completada con precios.

## Relacionado

- [Crear una remisión](/statements/create/)
- [Liquidaciones del cliente](/statements/settlements/)
- [Ingresos de cosecha](/harvest/entries/)
