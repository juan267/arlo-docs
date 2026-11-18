---
title: Contratistas y cuadrillas
description: Agrega contratistas con su valor del jornal, impórtalos desde Excel y agrúpalos en cuadrillas.
---

Un contratista es una persona o cuadrilla que hace trabajo de campo. Los grupos de contratistas reúnen a varios para asignarlos juntos a una labor.

![Lista de contratistas activos con su documento de identidad](../../../assets/images/field-tasks/contractors-es.webp)

Necesitas permiso de escritura en Labores para crear y editar, y de eliminación para archivar.

## Agregar un contratista

1. Ve a **Módulos → Labores de campo → Contratistas**.
2. Haz clic en **Agregar contratista**.
3. Escribe el **Nombre Contratista**.
4. Haz clic en **Crear Contratista**.

Campos opcionales:

- **Tipo de contratista**: **Campo** (por defecto), **Cosecha** u **Otro**.
- **Valor del jornal**: la tarifa que se usa cuando a este contratista se le paga por jornal. Si no la tiene, se usa el **Valor por defecto del jornal** de los [ajustes](/field-tasks/introduction/#ajustes).
- **Correo**, **Teléfono**, **Documento de identidad** y **Dirección**.

Los nombres y correos se guardan en minúsculas y no pueden repetirse entre contratistas activos. Si escribes una tarifa al planear o registrar trabajo de un contratista sin tarifa, se guarda en su perfil.

## Importar o actualizar contratistas desde Excel

1. En **Contratistas**, haz clic en **Configurar contratistas desde Excel**.
2. Haz clic en **Descargar plantilla**. El archivo ya trae tus contratistas activos.
3. Edita o agrega filas.
4. Haz clic en **Subir archivo** (CSV, XLSX o XLS).

Las filas se cruzan por nombre: un nombre existente se actualiza y uno nuevo se crea. El archivo se procesa en segundo plano y el resultado te llega por correo.

## Crear un grupo de contratistas

1. En **Contratistas**, haz clic en **Grupos de contratistas**.
2. Haz clic en **Agregar grupo**.
3. Escribe el **Nombre**.
4. Marca los **Integrantes**. Se necesita al menos un contratista activo.
5. Haz clic en **Crear Grupo de contratistas**.

Al asignar un grupo a una labor, cada integrante activo queda como persona asignada.

## Archivar o reactivar

Haz clic en el ícono de archivar en la fila del contratista o del grupo. Deja de aparecer en asignaciones nuevas, pero su historial se conserva. Para recuperarlo, abre la pestaña **Inactivos** y haz clic en **Reactivar**.

:::note
No puedes archivar el último contratista activo de la finca.
:::

## Relacionado

- [Catálogo de labores](/field-tasks/tasks/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
- [Cargas masivas](/advanced/bulk-uploads/)
