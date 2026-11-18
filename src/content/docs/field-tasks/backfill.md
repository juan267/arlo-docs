---
title: Cargar registros históricos
description: Sube el trabajo de campo que llevas en Excel, revísalo y guárdalo como registros con su costo.
---

Si llevas el trabajo de campo en Excel, la carga histórica lo convierte en registros con su costo. Nada se guarda hasta que revisas y confirmas.

![Primer paso de la carga histórica de registros: descargar la plantilla y subir el archivo](../../../assets/images/field-tasks/log-backfill-es.webp)

Necesitas permiso de escritura en Labores y permiso para ver precios.

## Subir el archivo

1. Ve a **Captura de datos → Registros de campo** o **Planificación → Ciclos de campo**.
2. Haz clic en **Cargar registros desde Excel**.
3. Haz clic en **Descargar plantilla**. Trae listas con tus contratistas, labores y lotes.
4. Llena una fila por contratista, labor y lote, con **Fecha**, **Cantidad** y **Valor unitario**. Para un total semanal, deja la fecha vacía y llena **Año** y **Semana**.
5. Haz clic en **Subir y revisar**.

Un contratista o una labor que no esté en la lista se crea al confirmar. Una labor nueva también necesita su unidad. Los lotes nunca se crean.

:::note
Solo archivos .xlsx, de hasta 10 MB y 5.000 filas. No se aceptan fechas ni semanas futuras.
:::

## Revisar y guardar

La revisión muestra **Registros por guardar**, **Período**, **Costo total** y lo que se va a crear. Corrige las **Filas con error** en el archivo y vuelve a subirlo.

Algunas filas quedan pendientes hasta que respondes una pregunta:

- Un contratista, labor o lote desconocido, o una fila sin lote.
- Una unidad distinta de la de la labor.
- Un nombre que es contratista y grupo a la vez.
- Un total distinto de lo ya registrado: elige **Registrar la diferencia** o **No registrar nada**.

Cualquier pregunta acepta **Descartar estas filas**. Puedes guardar el resto y responder después.

Haz clic en **Guardar N registros**. Cada fila queda como un registro con su propio precio, en su fecha o el lunes de su semana. El trabajo ya registrado se omite, así que subir el mismo archivo dos veces no duplica nada.

Las filas de un grupo o una asignación abierta solo se comparan con lo registrado: nunca guardan trabajo nuevo.

## Deshacer o descartar una carga

- **Deshacer esta carga** borra sus registros, aunque se hayan editado después. Los contratistas y labores creados se conservan.
- **Descartar esta carga** elimina una carga que no confirmaste.

Encuentras tus cargas en **Cargas anteriores**.

## Relacionado

- [Registrar labores](/field-tasks/log-work/)
- [Planear un ciclo de campo](/field-tasks/cycles/)
- [Cargas masivas](/advanced/bulk-uploads/)
