---
title: Carencia y reentrada
description: Define el periodo de carencia y de reentrada de cada insumo, y mira dónde avisa Arlo antes de cosechar o entrar a un lote recién aplicado.
---

El periodo de carencia son los días entre aplicar un insumo y poder cosechar el lote. El de reentrada son las horas en que nadie entra al lote sin protección. Los defines en el insumo, y Arlo avisa mientras el lote está restringido. Un aviso nunca impide guardar.

## Definir los intervalos de un insumo

![Tarjeta Registro sanitario, carencia y reentrada de un insumo, con su ingrediente activo, registro e intervalos](../../../assets/images/applications/supply-intervals-es.webp)

Necesitas **Escritura** en Insumos.

1. Ve a **Finca → Insumos**, abre el insumo y edítalo.
2. En **Registro sanitario, carencia y reentrada**, escribe el **Ingrediente activo** y el **Registro ICA / sanitario**. Salen en el [registro de aplicaciones](/applications/log/).
3. En **Intervalos de la etiqueta**, escribe el **Periodo de carencia (PHI)** en días y el **Periodo de reentrada (REI)** en horas.
4. Guarda el insumo.

Vacío significa sin restricción; 0 significa que la etiqueta dice cero. Si la finca tiene más de un cultivo, **Excepciones por tipo de cultivo** reemplaza el valor en los lotes de ese cultivo.

Si el insumo tiene su **Ficha técnica** adjunta, **Leer ficha técnica con IA** propone estos valores. Marca los correctos, haz clic en **Usar los seleccionados** y guarda el insumo.

## Cómo se cuentan

- **Carencia**: días completos desde el día siguiente a la aplicación. Aplicado el día D con N días, se cosecha desde el día D + N + 1.
- **Reentrada**: horas desde la fecha y hora de la salida.
- El lote completo queda restringido hasta el final más tardío de todas sus salidas.
- Cada salida guarda los intervalos del insumo al registrarse. Cambiarlos después no altera salidas pasadas.
- Para una sola aplicación, cámbialos en **Detalles adicionales y notas**.
- Descartar la salida o devolver todo el insumo quita la restricción.

## Dónde avisa Arlo

| Dónde | Qué pasa |
|---|---|
| [Ingresos de cosecha](/harvest/entries/) y [embolse](/bagging/record/) | Aviso con el insumo, la salida y la fecha libre. **Guardar de todos modos** acepta un **Motivo (opcional)** |
| Cosecha sin conexión, por carga masiva o desde una remisión | Se guarda y queda **Sin confirmar** |
| [Plan de cosecha](/harvest/scheduling/) | Aviso al programar y marca en el calendario |
| [Registros de campo](/field-tasks/log-work/) | Aviso de reentrada, salvo en la labor de la fumigación ese mismo día |
| [Rutas de sanidad](/sanitation/launcher/) | Aviso al programar. En el celular, aun sin conexión: **Elegir otro lote** o **Entrar de todos modos** |
| [Remisiones](/statements/create/) | El borrador marca **Lote en carencia** o **Lote en reentrada** |
| [WhatsApp y Asistente](/assistant/whatsapp/) | Avisan antes de confirmar la cosecha o la labor |

## Ver los lotes restringidos

![Panel de control con el aviso de lotes en carencia y reentrada y la capa Carencia y reentrada del mapa](../../../assets/images/applications/restrictions-es.webp)

- **Panel de Control**: un aviso con los lotes restringidos y **Ver en el mapa**. La capa **Carencia y reentrada** pinta cada lote: **En reentrada**, **En carencia** o **Sin restricción**.
- **Página del lote**: la señal **En reentrada** o **En carencia**.
- **Correo diario**: el bloque **Lotes en carencia / reentrada**, con las cosechas hechas en carencia el día anterior.

## Revisar las cosechas con advertencia

En **Captura de datos → Ingresos de cosecha**, el filtro **Con advertencia de carencia/reentrada** lista los ingresos guardados dentro de un intervalo, con quién confirmó y el motivo. En el registro de aplicaciones aparecen como **Incumplimiento**.

## Relacionado

- [Registro de aplicaciones](/applications/log/)
- [Registrar una aplicación](/applications/record/)
- [Proveedores y catálogo](/supplies/catalog/)
- [Panel de control y clima](/getting-started/dashboard/)
