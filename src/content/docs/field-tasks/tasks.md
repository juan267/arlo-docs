---
title: Catálogo de labores
description: Crea las labores de tu finca con su unidad, método de costo y precio, sus insumos por defecto y tus propias unidades.
---

El catálogo guarda cada tipo de trabajo que hacen tus contratistas, con su unidad y cómo se paga. Lo usas al planear y al registrar labores.

![Catálogo de labores de campo con código, precio y unidad](../../../assets/images/field-tasks/field-tasks-es.webp)

Necesitas al menos un [contratista](/field-tasks/contractors/) antes de crear la primera labor desde esta página, y permiso de escritura en Labores.

## Crear una labor

1. Ve a **Finca → Labores**.
2. Haz clic en **Agregar labor de campo**.
3. Escribe el **Nombre**. No puede repetirse entre labores activas.
4. Elige el **Método de costo**: **Unidad de labor** (cantidad × precio) o **Jornal** (jornales × valor del jornal).
5. Elige la **Unidad de labor**. Si eliges jornal, el método queda en **Jornal**.
6. Llena el **Precio por {unidad}**: déjalo vacío si el precio cambia cada vez, o pon 0 si el trabajo no se paga.
7. Haz clic en **Crear Labor de campo**.

Campos opcionales:

- **Código**: si lo dejas vacío, Arlo genera uno. También puedes usar **Generar código**.
- **Frecuencia recomendada (días)**: marca los lotes atrasados en la [cobertura](/field-tasks/reports/#revisar-la-cobertura-de-una-labor).
- **Etiquetas**: agrupan labores en los reportes de costos. Con Embolse activo, la etiqueta **Embolse** ofrece **Registrar embolse** al registrar en un lote de embolse.

:::caution
El precio se copia a cada labor de ciclo y registro al crearlos. Si lo cambias después, solo aplica al trabajo nuevo.
:::

## Agregar insumos por defecto

En la página de la labor, en **Cómo se hace**, busca la tarjeta **Insumos por defecto**. Haz clic en **Agregar Insumo** y escribe la **Cantidad**. Estos insumos llenan el «Plan de insumos» cuando programas la labor en un ciclo, y la salida de insumos de la labor. Requiere el módulo [Insumos](/supplies/introduction/).

## Preparar una labor de fumigación

Los insumos de una fumigación no van como insumos por defecto: van en una mezcla. En **Cómo se hace**, la tarjeta **Rotación de mezclas** guarda las mezclas que la labor alterna, en orden. Al editar la labor, **Objetivos por defecto** indica contra qué se aplica. Ver [Mezclas y rotación](/applications/tank-mixes/).

## Asignar máquinas

Al editar la labor, el campo **Máquinas** guarda las máquinas que la hacen, con máximo una fumigadora. Se ponen en cada registro o salida nueva de la labor. Ver [Máquinas en labores y salidas](/machinery/field-work/).

## Administrar unidades

Ve a **Módulos → Labores de campo → Unidades**. Las **Unidades de Arlo** (árbol, hectárea, jornal, hora…) no se editan.

- **Agregar unidad**: en minúsculas, con la misma palabra para uno o varios. No puede llamarse jornal ni día.
- **Editar**: cambia el nombre. Si escribes el nombre de otra unidad, puedes **Fusionar**: sus labores pasan a esa unidad, sin cambiar precios ni cantidades.
- **Eliminar**: solo si ninguna labor usa la unidad.

## Importar labores desde Excel

1. En **Labores**, haz clic en **Configurar labores desde Excel**.
2. Haz clic en **Descargar plantilla de configuración** y llénala.
3. Haz clic en **Cargar y procesar configuración** (.csv, .xlsx o .xls).

Un código existente actualiza esa labor. El resultado te llega por correo. **Exportar labores actuales** descarga el catálogo.

## Archivar o reactivar una labor

Usa **Archivar** en la fila. La labor deja de aparecer en planes nuevos, pero sus registros y salidas se conservan. Para recuperarla, ve a la pestaña **Inactivas**.

## Relacionado

- [Contratistas y cuadrillas](/field-tasks/contractors/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
- [Mezclas y rotación](/applications/tank-mixes/)
- [Cargas masivas](/advanced/bulk-uploads/)
