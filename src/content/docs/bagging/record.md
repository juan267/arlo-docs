---
title: Registrar embolse, cosecha y pérdidas
description: Registra los racimos embolsados, cosechados y perdidos de cada cohorte, corrige registros, da de baja cohortes e importa los que ya están en campo.
---

Registra en **Captura de datos → Embolse**, o en la pestaña **Embolse** del lote, los racimos que embolsas, cosechas o pierdes. Necesitas permiso de escritura en Cosecha.

## Registrar el embolse

![Formulario Registrar embolse con el lote, la semana, el color de cinta y los racimos embolsados](../../../assets/images/bagging/bagging-entry-es.webp)

1. Haz clic en **Registrar embolse**.
2. Si hay varios lotes de embolse, elige uno en **¿En qué lote?**.
3. Elige la **Semana de embolse**.
4. Elige el **Color de cinta**. **+ Nueva cinta** crea una sin salir del formulario.
5. Escribe los **Racimos embolsados**.
6. Haz clic en **Guardar embolse**.

:::caution
Si la cinta todavía tiene racimos en campo de un cohorte anterior del mismo lote, verás **Cinta repetida en …**: en el campo no se podrán distinguir. Para guardar igual, haz clic en **Guardar de todos modos**.
:::

Si una [labor](/field-tasks/tasks/) tiene la etiqueta «Embolse», al registrarla en un lote de embolse Arlo pregunta **¿Registrar el embolse?** y llena la cantidad.

## Registrar racimos cosechados

1. Haz clic en **Registrar racimos cosechados** y elige el lote si te lo pide.
2. Elige la **Fecha** en que se cosechó.
3. Escribe cuántos racimos se cosecharon de cada cohorte. Si una cinta está en varios cohortes, uno dice **el más antiguo**.
4. Haz clic en **Guardar racimos**.

Si el lote está en [carencia o reentrada](/applications/intervals/), Arlo pide confirmar antes de guardar.

Contar más de lo que hay en campo deja el cohorte en **Sobreconteo**. Esto no crea ingresos de cosecha en kg ni cambia el ciclo o el inventario; registra los kg en [Ingresos de cosecha](/harvest/entries/).

## Registrar pérdidas

Usa **Registrar pérdida** con los mismos pasos, elige un **Motivo (opcional)** como **Caído / volcado** y haz clic en **Guardar pérdida**.

## Registrar el peso promedio de racimo

En **Cosecha y proyección**, haz clic en **+ peso** bajo una semana cosechada, escribe el **Peso promedio** de cada lote en kg y guarda. Un lote sin peso usa el **Peso de racimo** del cultivo.

## Corregir o eliminar registros

Haz clic en un cohorte de la **Planilla** para ver sus **Registros** y editarlos. Eliminar pide permiso de eliminación. El último embolse de un cohorte con cosechas o pérdidas no se puede eliminar.

## Dar de baja un cohorte

Hazlo cuando un cohorte **Por revisar** tiene racimos que nadie encontrará. Antes, registra las cosechas y pérdidas que conozcas.

1. En el cohorte, haz clic en **Dar de baja**.
2. Escribe la **Nota**.
3. Haz clic en **Dar de baja**.

Los racimos pasan a **Dados de baja**, la cinta queda libre en el lote y los registros se bloquean. **Reabrir** lo deshace. Para dar de baja varios, usa **Revisar y dar de baja** en la Planilla (permiso de eliminación).

## Importar cohortes que ya están en campo

1. Ve a **⋯ → Importar apertura** y haz clic en **Descargar plantilla**.
2. Llena una fila por cohorte: lote, año y semana de embolse, cinta, racimos embolsados, cosechados y perdidos a la fecha.
3. Elige el **Archivo** y haz clic en **Subir**.

La carga corre en segundo plano; abre la hoja de nuevo para ver la **Última carga** y sus errores.

## Relacionado

- [Embolse](/bagging/introduction/)
- [Reportes de embolse](/bagging/reports/)
- [Ingresos de cosecha](/harvest/entries/)
