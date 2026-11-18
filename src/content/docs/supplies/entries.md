---
title: Entradas de insumos
description: Registra una compra con sus productos, fechas de vencimiento y precios, y corrígela después.
---

Una entrada es un documento de compra (factura o remisión) con un producto por cada insumo comprado. Cada producto sube el inventario y recalcula el precio WAVCO. Necesitas al menos un [proveedor y un insumo](/supplies/catalog/) y permiso de escritura en Insumos.

## Registrar una compra

![Formulario Agregar Producto en una entrada de insumos](../../../assets/images/supplies/supply-entry-es.webp)

1. Ve a **Captura de datos → Entrada de insumos**.
2. Haz clic en **Agregar entrada de insumos**.
3. Elige el **Proveedor de insumos**.
4. Escribe el **Numero de factura / remisión**.
5. Elige la **Fecha de entrada** (fecha y hora).
6. Haz clic en **Crear entrada de insumo**. Se abre la página de la entrada.
7. Haz clic en **Agregar Producto**.
8. Elige el **Insumo**, escribe la cantidad en su unidad de compra y el **Precio por** unidad. El **Total estimado** se actualiza mientras escribes.
9. Guarda el producto. Repite los pasos 7 a 9 por cada insumo de la factura.

Al guardar cada producto, el inventario sube y el precio WAVCO se recalcula. Crear la entrada sola no mueve inventario.

También puedes empezar desde **Registrar Entrada** en la lista de insumos, el panel de control o el buscador.

:::tip
Escribe la **Fecha de vencimiento** del producto si la trae. Las salidas usan primero lo que vence antes, y Arlo te avisa por correo cuando algo está por vencer.
:::

## Corregir una entrada

- **Producto**: usa el lápiz para editarlo o la papelera para eliminarlo. Arlo recalcula todo el historial del insumo. Las salidas ya registradas conservan su precio.
- **Encabezado** (proveedor, número, fecha, notas): edítalo desde la entrada. No recalcula nada.
- **Entrada completa**: haz clic en la papelera de la entrada y confirma.

Si un cambio deja el inventario negativo y la finca no lo permite, Arlo lo rechaza y te pide rebalancear ese insumo.

:::note
Los productos registrados hace más de 6 meses no se pueden editar ni eliminar. El plazo cuenta desde que se guardaron, no desde su fecha. Las entradas con productos archivados por un [rebalanceo](/supplies/stock/) tampoco se pueden modificar ni eliminar.
:::

## Descargar las entradas

En la lista, filtra por fecha y proveedor. **Descargar Excel** pide un rango de fechas y te envía el archivo por correo, con las entradas y sus productos.

## Relacionado

- [Proveedores y catálogo](/supplies/catalog/)
- [Salidas de insumos](/supplies/exits/)
- [Inventario y rebalanceo](/supplies/stock/)
