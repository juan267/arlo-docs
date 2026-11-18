---
title: Mantén tu inventario de insumos al día
description: Registra compras, salidas y devoluciones, cuadra la bodega con un rebalanceo y recibe avisos de vencimiento.
---

Esta guía mantiene la existencia de Arlo igual a la de tu bodega. Al final, cada compra subirá el inventario, cada salida lo bajará y llevará su costo al lote, y sabrás qué hacer cuando el conteo físico no cuadre.

## 1. Empieza con el inventario real

Crea tus proveedores e insumos, y carga el inventario inicial de cada insumo con su costo promedio. Hazlo uno por uno en **Finca → Insumos → Añadir insumo**, o con **Configurar insumos desde Excel** si son muchos. Revisa las unidades y la conversión antes del primer movimiento: después quedan bloqueadas. Ver [Proveedores y catálogo](/supplies/catalog/).

## 2. Registra cada compra

Ve a **Captura de datos → Entrada de insumos → Agregar entrada de insumos** y llena proveedor, número de factura o remisión y fecha. Crear la entrada todavía no mueve inventario: agrega cada insumo con **Agregar Producto**, con su cantidad y precio. Cada producto sube la existencia y recalcula el costo promedio (WAVCO). Anota la **Fecha de vencimiento** si el producto la tiene. Ver [Entradas de insumos](/supplies/entries/).

Para corregir una compra, edita o elimina sus productos: Arlo recalcula el historial del insumo.

## 3. Registra las salidas a tiempo

Ve a **Captura de datos → Salida de insumos → Nueva salida de insumo**. Elige contratista, labor, fecha y lotes, y escribe la cantidad de cada insumo por lote. Cada salida se valora al WAVCO del momento en que la guardas, aunque tenga fecha pasada, así que regístrala el mismo día. Si la bodega entrega una autorización de salida, adjúntala y usa **Llenar con el archivo**, o reenvía la foto por [WhatsApp](/assistant/whatsapp/). Ver [Salidas de insumos](/supplies/exits/).

## 4. Devuelve lo que no se usó

Si sobra producto de una salida, regístralo como devolución. Abre el insumo en **Finca → Insumos**, busca la salida en **Historial de Transacciones** y haz clic en **Devolver**. La cantidad vuelve a la existencia al precio de esa salida. Una devolución no se puede eliminar, así que revisa la cantidad antes de guardar. Ver [Salidas de insumos](/supplies/exits/).

## 5. Cuenta la bodega y rebalancea

Compara el conteo físico con la existencia de **Finca → Insumos**. Para ver la existencia en una fecha pasada, usa **Viajar en el Tiempo a Cualquier Fecha** en la página del insumo. Si no cuadra, un dueño o administrador usa **Rebalancear** en el insumo con la fecha, la existencia contada y el precio promedio. Para muchos insumos, **Rebalancear Inventario** en la lista trabaja con una plantilla de Excel. Ver [Inventario y rebalanceo](/supplies/stock/).

:::caution
El rebalanceo no se puede deshacer. Los movimientos hasta esa fecha siguen visibles, pero dejan de contar en la existencia y el WAVCO.
:::

## 6. Vigila los vencimientos

Las salidas descuentan primero de la compra que vence antes. Cada día a las 7 a. m., Arlo envía un correo a los destinatarios de **Ajustes → General → Reportes por Email** con lo comprado que ya venció o vence en 7, 15 o 30 días. En la lista de insumos, un ícono de advertencia marca esos insumos, y el filtro **Estado de vencimiento** los separa. Ver [Inventario y rebalanceo](/supplies/stock/).

## Qué revisar cada mes

- En **Reportes → Insumos**, compras contra consumos, y consumo por lote, labor y contratista.
- Los insumos con el ícono de vencimiento.
- Un conteo físico de los insumos que más se mueven, con rebalanceo si hace falta.

## Relacionado

- [Insumos](/supplies/introduction/)
- [Salidas de insumos](/supplies/exits/)
- [Inventario y rebalanceo](/supplies/stock/)
- [Reportes de insumos](/supplies/reports/)
