---
title: Remisiones
description: Emite la remisión de cada carga que envías a un cliente, envíala en PDF y cierra su precio con la liquidación del cliente.
---

Una remisión es el documento con serial de cada carga que sale de la finca hacia un cliente. Arlo la envía en PDF y calcula precio y descarte con la liquidación del cliente.

![Lista de remisiones con su estado y valor total](../../../assets/images/statements/statements-es.webp)

## Cómo funciona

- Configuras clientes, calidades y ajustes en **Módulos → Ventas**.
- Creas la remisión en **Captura de datos → Remisiones**, con o sin precios.
- Al salir de borrador recibe su serial y cuenta como venta en el ciclo de cosecha.
- Revisas ventas y descarte en **Reportes → Remisiones**.

## Estados

| Estado | Qué significa |
|---|---|
| **Borrador** | En edición, sin serial. Solo un borrador se puede eliminar. |
| **Pendiente** | Tiene serial y cuenta como venta. Sigue editable mientras espera precios o la liquidación. |
| **Completado** | Cerrada en su fecha de completado. Los reportes cuentan solo estas. |
| **Cancelado** | Anulada. Conserva el serial; la lista la oculta salvo con **Mostrar canceladas**. |

## Antes de empezar

- El plan de tu finca incluye Remisiones.
- Necesitas un [lote](/getting-started/lots/) con su variedad, un cliente y una calidad de cultivo: ver [Clientes y catálogos](/statements/clients/).
- Define el prefijo del serial en [Ajustes de remisiones](/statements/configuration/).

## Tareas comunes

- [Crear una remisión](/statements/create/): con o sin precios, PDF y correo.
- [Liquidaciones del cliente](/statements/settlements/): lo que el cliente calificó y pagó.
- [Reportes de remisiones](/statements/reports/): ventas, lotes y descarte.

## Permisos

**Lectura** en Remisiones para verlas, **Escritura** para crearlas, **Eliminación** para cancelar una completada. Los montos piden **Ver Precios**; las liquidaciones, **Administrar Precios**. Ver [Usuarios y permisos](/getting-started/users-roles/).

## Relacionado

- [De la cosecha a la venta](/guides/harvest-to-sale/)
- [Plan de cosecha e inventario](/harvest/scheduling/)
