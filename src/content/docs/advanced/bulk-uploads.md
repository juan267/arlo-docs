---
title: Cargas masivas
description: Dónde está cada importación de Arlo, qué archivo acepta y cómo recibes el resultado.
---

Las cargas masivas crean o actualizan muchos registros desde un archivo. Úsalas al empezar en Arlo o para traer datos históricos.

![Ventana Configurar insumos desde Excel con el botón para descargar la plantilla y subir el archivo](../../../assets/images/advanced/bulk-uploads-es.webp)

## Hacer una carga desde plantilla

1. Abre la página del registro (ver la tabla) y haz clic en el botón de importar.
2. Haz clic en **Descargar plantilla**. La plantilla trae listas con tus lotes, unidades o catálogos.
3. Llena una fila por registro y guarda el archivo.
4. Sube el archivo y confirma.

La mayoría se procesa en segundo plano y te llega un correo con el resultado. Las filas válidas se guardan; el correo lista las filas con error para que las corrijas y las vuelvas a subir.

Por lo general necesitas permiso de escritura en el módulo. Lotes y rebalanceo son solo para dueños y administradores.

## Todas las importaciones

| Qué importas | Dónde | Archivo | Resultado |
|---|---|---|---|
| [Lotes](/getting-started/lots/) | **Lotes → Más acciones (⋯) → Importar lotes** | Shapefile .zip, GeoJSON, KML, KMZ | Vista previa en pantalla; todo o nada |
| [Contratistas](/field-tasks/contractors/) | **Módulos → Labores de campo → Contratistas → Configurar contratistas desde Excel** | CSV, XLSX, XLS | Correo; actualiza por nombre |
| [Labores](/field-tasks/tasks/) | **Módulos → Labores de campo → Labores → Configurar labores desde Excel** | CSV, XLSX, XLS | Correo; actualiza por código |
| [Registros de campo históricos](/field-tasks/backfill/) | **Ciclos de campo** o **Registros de campo → Cargar registros desde Excel** | XLSX (hasta 10 MB y 5.000 filas) | Revisión en pantalla antes de guardar |
| [Insumos e inventario inicial](/supplies/catalog/) | **Insumos → Configurar insumos desde Excel** | XLSX, XLS | Correo |
| [Rebalanceo de inventario](/supplies/stock/) | **Insumos → Rebalancear Inventario** | XLSX, XLS | Correo; todo o nada |
| [Ingresos de cosecha](/harvest/entries/) | **Ingresos de cosecha → Importar ingresos de cosecha** | CSV, XLSX, XLS | Correo; cada fila es un ingreso sin vehículo |
| [Clientes](/statements/clients/) | **Módulos → Ventas → Clientes → Importar clientes** | CSV, XLSX, XLS | Correo; actualiza por nombre |
| [Remisiones históricas](/statements/create/) | **Remisiones → Importar remisiones** | CSV, XLSX, XLS | Remisiones completadas, sin enviar correos |
| [Respuestas de formularios](/custom-forms/export/) | Formulario → **Descargar Plantilla** → **Carga Masiva** | CSV, XLSX | Correo; respuestas completadas a tu nombre |
| [Apertura de embolse](/bagging/record/) | **Embolse → Más acciones (⋯) → Importar apertura** | CSV, XLSX, XLS | **Última carga** al reabrir el panel |

Los ingresos de cosecha no se pueden importar si la finca crea sus ingresos desde las remisiones. Las entradas y salidas de insumos no tienen importación.

:::tip
Para actualizar contratistas o insumos, descarga primero la plantilla: ya trae los registros actuales.
:::

## Preguntas frecuentes

**¿Importo dos veces si subo el mismo archivo?** Depende. Contratistas, clientes, labores e insumos se actualizan por nombre o código. Los registros de campo históricos omiten lo ya registrado. Una remisión completada con el mismo serial se rechaza.

**¿Puedo importar monitores, proveedores, vehículos o grupos de cosecha?** No. Créalos a mano en su módulo.

## Relacionado

- [Exportaciones](/advanced/exports/)
- [Lotes](/getting-started/lots/)
- [Pon en marcha tu finca](/guides/start-your-farm/)
