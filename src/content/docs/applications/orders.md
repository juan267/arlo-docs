---
title: Órdenes de aplicación
description: Planea una fumigación como orden de aplicación, imprímela, y despáchala desde bodega completa o por partes.
---

Una orden de aplicación (`OA-`) es una fumigación planeada: fecha, labor, lotes, mezcla y tanques. No mueve inventario ni empieza la carencia hasta que bodega la despacha. Úsala cuando quien decide la fumigación no es quien entrega los insumos.

Planear requiere **Lectura** en Insumos y **Escritura** en Insumos, Labores o Sanidad. Despachar requiere **Escritura** en Insumos.

## Planear una orden

![Formulario Planificar aplicación con la mezcla que sigue en la rotación, los tanques de dos lotes y la vista previa](../../../assets/images/applications/plan-order-es.webp)

1. Ve a **Captura de datos → Salida de insumos** y haz clic en **Planificar aplicación**.
2. Elige la **Fecha planeada**, la **Labor** y los **Lotes**. El **Contratista sugerido** y la **Fumigadora** son opcionales.
3. Revisa el **Objetivo (plaga / enfermedad)**.
4. En **Mezcla de aplicación**, revisa la mezcla cargada, los tanques de cada lote y las dosis, como al [registrar una aplicación](/applications/record/).
5. Haz clic en **Planificar orden**.

Si el inventario no alcanza, la fila del insumo muestra **Faltante**; puedes planear igual.

## Planear desde un ciclo o desde una alerta

- **Ciclo de campo, una orden**: en la pestaña **Insumos**, haz clic en **Programar → Planificar aplicación**. Marca **Agregar la labor al ciclo** para programar también el trabajo.
- **Ciclo de campo, varios días**: en **Programar labor**, elige **Mezcla de tanque** en **Cómo se planean los insumos**. Arlo crea una orden por día. Ver [Planear un ciclo de campo](/field-tasks/cycles/#planear-una-fumigación).
- **Alerta de sanidad**: en **Reportes → Sanidad**, la tarjeta **Para revisar primero** tiene **Programar** en cada lote con una alerta sin aplicación.

Las órdenes de un ciclo cuentan en su **Plan de insumos** y en su costo planeado.

## Imprimir o cambiar una orden

![Orden de aplicación parcial con su lista de alistamiento, la receta por lote y la salida ya despachada](../../../assets/images/applications/order-es.webp)

Abre la orden desde la pestaña **Por despachar**:

- **Imprimir PDF**: la orden sin precios, con la lista de alistamiento, la receta por lote y tres firmas.
- **Editar**: solo mientras está **Pendiente**.
- **Cancelar orden**, en el menú de más acciones: solo mientras está **Pendiente**. El número no se reutiliza.

## Despachar desde bodega

![Pantalla Despachar con el alistamiento, la receta fijada, los datos del despacho y los lotes a despachar](../../../assets/images/applications/dispatch-es.webp)

1. Ve a **Captura de datos → Salida de insumos**, pestaña **Por despachar**.
2. Haz clic en **Despachar** en la orden.
3. Revisa la **Fecha de salida** y el **Contratista** reales.
4. En **Lotes a despachar**, desmarca los lotes que queden para otro día y ajusta los **Tanques reales** si cambiaron.
5. Revisa **Alistamiento a descontar de bodega**: lo que sale de cada insumo contra su inventario.
6. Haz clic en **Despachar N lotes**.

Bodega no cambia las dosis: la receta queda fijada por la orden. Cada despacho crea una [aplicación](/applications/record/) (`SI-`) ligada a la orden, y su comprobante de salida muestra los dos números.

## Estados de una orden

| Estado | Cuándo |
|---|---|
| **Pendiente** | Planeada, sin despachos |
| **Parcial** | Algunos lotes despachados |
| **Despachada** | Todos los lotes despachados |
| **Cerrada** | Parcial, cerrada con **Cerrar orden** sin los lotes restantes |
| **Cancelada** | Cancelada antes de despachar |

Si descartas una aplicación despachada, sus lotes vuelven a quedar por despachar en la orden.

## Cambiar la numeración

En **Módulos → Insumos → Ajustes**, la sección **Órdenes de aplicación** tiene el **Prefijo del número de orden de aplicación** y el **Número inicial**.

## Relacionado

- [Registrar una aplicación](/applications/record/)
- [Mezclas y rotación](/applications/tank-mixes/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
- [Carencia y reentrada](/applications/intervals/)
