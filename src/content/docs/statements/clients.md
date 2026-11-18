---
title: Clientes y catálogos
description: Crea, importa y archiva clientes, y administra calidades de cultivo, variedades y causas de descarte.
---

Clientes, calidades y variedades son los catálogos que usa cada línea de remisión. Las causas de descarte agrupan el descarte de las liquidaciones del cliente.

![Lista de clientes activos](../../../assets/images/statements/clients-es.webp)

## Agregar un cliente

Necesitas **Escritura** en Remisiones.

1. Ve a **Módulos → Ventas → Clientes**.
2. Haz clic en **Agregar cliente**.
3. Escribe el **Nombre Cliente**. Debe ser único.
4. Opcional: **Correo**, **Teléfono**, **Dirección** y **Documento de identidad**.
5. Guarda el formulario.

Si el cliente tiene correo, recibe cada remisión completada con precios. El correo también debe ser único. Puedes crear un cliente sin salir del editor de remisiones.

La página de un cliente muestra **Ingresos Totales**, **Total de Remisiones**, **Valor Promedio por Orden**, **Ultima Venta** y sus remisiones. Desde ahí, **Nueva Remision** crea una remisión para ese cliente.

## Importar clientes

Haz clic en **Importar clientes**, usa **Descargar plantilla**, llena las filas y sube el archivo (CSV, XLSX o XLS). Un nombre que ya existe actualiza ese cliente; uno nuevo lo crea. El resultado llega por correo.

## Archivar o reactivar un cliente

Haz clic en **Archivar** en el cliente. Pasa a la pestaña **Inactivos** y ya no se puede usar en remisiones ni despachos nuevos. **Reactivar** lo devuelve a **Activos**. Archivar requiere **Eliminación** en Remisiones, y no puedes archivar el último cliente de la finca.

## Calidades de cultivo

Una calidad es un grado para un tipo de cultivo. Ve a **Módulos → Ventas → Calidades de cultivo** y haz clic en **Añadir Calidad de Cultivo**. Elige el tipo de cultivo y escribe el nombre, único por tipo. Se pueden editar, no eliminar.

Una línea de remisión solo acepta calidades del cultivo de su lote. Desde el editor, **Crear calidad** crea una en el momento.

## Variedades de cultivo

Ve a **Ajustes → General → Variedades de cultivo** y haz clic en **Añadir Variedad de Cultivo**. Cada variedad pertenece a un tipo de cultivo. Necesitas escritura en Remisiones, Cosecha o Poscosecha, igual que para las calidades.

## Causas de descarte

Ve a **Módulos → Ventas → Causas de descarte**. Necesitas **Escritura** en Remisiones y **Administrar Precios**.

- **Agregar causa** crea una. También se crean al confirmar una [liquidación del cliente](/statements/settlements/).
- **Editar** la renombra. Si usas el nombre de otra causa, Arlo ofrece **Fusionar**: sus líneas pasan a esa causa.
- **Eliminar** solo funciona si la causa no tiene líneas. Si tiene, fusiónala.
- **Sin causa del cliente** viene con Arlo y no se puede renombrar ni eliminar.

## Relacionado

- [Remisiones](/statements/introduction/)
- [Crear una remisión](/statements/create/)
- [Lotes](/getting-started/lots/)
- [Cargas masivas](/advanced/bulk-uploads/)
