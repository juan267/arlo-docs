---
title: Reportes de insumos
description: Revisa compras, consumo y valor del inventario por periodo, insumo, lote, labor o contratista, y descarga el detalle en Excel.
---

Los Reportes de Insumos muestran cuánto compraste, cuánto consumiste y cuánto vale tu inventario. Necesitas el permiso **Ver Reportes** de Insumos; los montos requieren **Ver Precios**.

![Reportes de Insumos con filtros y gráficas de compras y consumos](../../../assets/images/supplies/supply-reports-es.webp)

## Abrir el reporte

1. Ve a **Reportes → Insumos**.
2. Elige un periodo rápido (**Esta Semana** … **Este Año**) o las fechas de inicio y fin. Por defecto, este mes.
3. Opcional: elige la **Granularidad** (día a año) y **Comparar con** el periodo anterior o el mismo periodo del año anterior.
4. Opcional: filtra por **Insumo**, **Ciclo de Campo**, **Proveedor** o **Entrada de Insumo**.

Al filtrar por ciclo de campo, ves todas sus salidas sin importar las fechas.

## Pestaña Resumen

- **Tarjetas**: **Valor Total del Inventario**, **Insumos con Inventario**, totales, montos y promedios de compras y consumos, y **Ratio Compras/Consumos**.
- **Gráficas**: valor del inventario en el tiempo, compras y consumos por periodo, y compras contra consumos.
- **Rankings**: insumos por valor de inventario, monto y cantidad consumida; proveedores por gasto y por número de compras.
- **Consumo por Lote**, **por Tarea de Campo** y **por Contratista**, con filtros propios de **Contratista**, **Lote o Bloque** y **Labor**.

Las compras no incluyen las líneas base de los rebalanceos.

## Pestaña Detalle

Tres tablas agrupadas:

- **Entradas de Insumos**: por año, mes, día, proveedor y entrada.
- **Salidas de Insumos**: por año, mes, contratista, lote y labor.
- **Niveles de Inventario**: en unidad de compra o de consumo.

**Agrupar por** cambia el orden de los niveles, y los botones de expandir y colapsar abren o cierran grupos.

## Pestaña Registro de aplicaciones

El reporte de auditoría de las fumigaciones, sin precios: insumo, ingrediente activo, dosis, objetivo, carencia y primera cosecha posterior. Ver [Registro de aplicaciones](/applications/log/).

## Descargar en Excel

En la pestaña **Detalle**, **Descargar Excel** descarga una tabla o las tres. El archivo se descarga de inmediato, no llega por correo.

## Preguntas frecuentes

**¿Arlo avisa cuando un insumo tiene poco inventario?**
No. **Insumos con Inventario** es un conteo, no una alerta de stock mínimo. Revisa la existencia en la lista de insumos.

**¿Dónde veo el costo de insumos de un lote?**
En **Consumo por Lote** de este reporte, y en el [PyG de lotes](/costs/lot-pnl/), donde las salidas son costo directo.

## Relacionado

- [Salidas de insumos](/supplies/exits/)
- [Registro de aplicaciones](/applications/log/)
- [Inventario y rebalanceo](/supplies/stock/)
- [PyG de lotes](/costs/lot-pnl/)
