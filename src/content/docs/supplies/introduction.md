---
title: Insumos
description: Lleva el inventario y el costo promedio de fertilizantes, agroquímicos y otros insumos, desde la compra hasta el lote.
---

Insumos lleva el inventario y el costo promedio de cada insumo. Cada salida se costea sola, y ese costo llega a ciclos de campo, PyG de lotes y reportes.

![Lista de insumos con su inventario y precio promedio](../../../assets/images/supplies/supplies-es.webp)

## Cómo funciona

- Una **entrada** (compra) sube el inventario y recalcula el precio WAVCO.
- Una **salida** baja el inventario y lleva el costo al lote, la labor y el contratista.
- Lo que sobra de una salida vuelve como **devolución**.
- Un **rebalanceo** corrige el inventario a partir de un conteo.

## Antes de empezar

- El plan de tu finca incluye Insumos, y la **Moneda** está definida en **Ajustes → General → Finca**.
- Para registrar salidas necesitas lotes, [contratistas](/field-tasks/contractors/) y [labores](/field-tasks/tasks/).
- La tarjeta de Insumos del panel de control abre **Configuración de Insumos**: proveedores, insumos e inventario inicial.

## Tareas comunes

- [Proveedores y catálogo](/supplies/catalog/): crea proveedores e insumos.
- [Entradas de insumos](/supplies/entries/): registra una compra.
- [Salidas de insumos](/supplies/exits/): registra salidas y devoluciones.
- [Aplicaciones](/applications/introduction/): mezclas de tanque, órdenes de aplicación, carencia y reentrada.
- [Inventario y rebalanceo](/supplies/stock/): revisa y corrige el inventario.
- [Reportes de insumos](/supplies/reports/): compras, consumo y valor.

## Conceptos clave

- **Unidad de compra / de consumo**: cómo compras el insumo (Bulto) y cómo lo aplicas (Kg).
- **Conversión de unidades**: unidades de consumo en una unidad de compra (1 bulto = 50 Kg).
- **Precio WAVCO**: costo promedio ponderado. Costea las salidas.
- **Fecha de vencimiento**: opcional por compra. Las salidas usan primero lo que vence antes.

## Ajustes y permisos

**Módulos → Insumos → Ajustes** tiene un interruptor, **Permitir Stock Negativo**, apagado por defecto. Apagado, Arlo rechaza lo que deje el inventario bajo cero.

Los permisos son **Lectura**, **Escritura**, **Eliminación**, **Ver Reportes** y **Ver Precios**. Ajustes y rebalanceo son solo para propietarios y administradores. Ver [Usuarios y permisos](/getting-started/users-roles/).

## Relacionado

- [Mantén tu inventario de insumos al día](/guides/supply-inventory/)
- [Controla los costos de tu finca](/guides/track-costs/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
