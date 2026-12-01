---
title: Planear un ciclo de campo
description: Crea un ciclo de campo, programa labores por lote y contratista, planea sus insumos y sigue el avance de la semana.
---

Un ciclo de campo es el plan de trabajo de 1 a 4 semanas, de lunes a domingo. Programas labores y registras su avance contra el plan.

![Pestaña Semana de un ciclo de campo con labores planeadas y registradas por lote](../../../assets/images/field-tasks/field-cycle-es.webp)

Necesitas un lote, un contratista, una labor y permiso de escritura en Labores.

## Crear un ciclo

1. Ve a **Planificación → Ciclos de campo**.
2. Haz clic en **Agregar ciclo de campo**.
3. Elige la **Duración del ciclo (semanas)**, de 1 a 4.
4. Elige la **Semana de inicio**. Las semanas con ciclo dicen **Ocupada**.
5. Revisa el **Serial** sugerido. Puedes cambiarlo.
6. Haz clic en **Crear Ciclo de campo**.

Si una semana siguiente está ocupada, el ciclo se acorta. Si editas el inicio (lápiz del encabezado), sus días y registros se mueven igual. Solo puedes eliminar un ciclo sin labores.

## Programar una labor

1. En el ciclo, haz clic en **Programar labor**.
2. En **Labor**, elige una labor o escribe una nueva.
3. En **Cuándo**, marca los días. Los días seguidos forman una sola labor de varios días.
4. En **Asignaciones**, agrega una fila por lote y contratista con **Agregar asignación**. En cada fila elige **Lote**, **Contratista o grupo** y **Cobrar por:**, y llena **Cant** o **Jornales**.
5. Revisa el «Plan de insumos»: trae los insumos por defecto.
6. Haz clic en **Crear labor de ciclo**.

Para trabajo sin contratista aún, elige **Otro → Asignación abierta**: tiene cantidad, pero no costo planeado. En un grupo, **Personas asignadas** fija los jornales y la tarifa de cada persona.

## Planear insumos

En la pestaña **Insumos** del ciclo, haz clic en **Programar → Programar insumo**. Elige **Labor de campo**, **Lote** e **Insumo**, y escribe la **Cantidad esperada**. Las salidas que no coinciden con el plan aparecen como «No planeado» en [Salidas de insumos](/supplies/exits/).

## Planear una fumigación

Una fumigación se planea como [orden de aplicación](/applications/orders/), que bodega despacha después:

- **Con la labor**: en **Programar labor**, elige la labor de fumigación y los lotes. En **Cómo se planean los insumos**, elige **Mezcla de tanque**. Arlo carga la mezcla que les toca a los lotes y crea una orden por cada día marcado.
- **Solo la orden**: en la pestaña **Insumos**, haz clic en **Programar → Planificar aplicación**. **Agregar la labor al ciclo** programa también el trabajo.

Las órdenes del ciclo aparecen en la pestaña **Insumos** y suman al «Plan de insumos» y al costo planeado. Nada baja del inventario hasta el despacho.

## Editar, duplicar o eliminar una labor

Abre el menú de la barra en la semana (**Acciones de la labor**):

- **Editar**: contratista, fechas, cantidad, precio o personas. Tras el primer registro, la labor, el método, el contratista y las personas quedan fijos, y la cantidad no baja de lo registrado.
- **Duplicar**: copia la labor a otras fechas.
- **Eliminar**: solo mientras el avance es 0%.

## Seguir la semana

- **Semana**: filas **Por lote**, **Por contratista** o **Por labor**, con una barra por labor. El encabezado de un día abre la hoja del día, con lo pendiente y lo registrado.
- **Avance**: avance y costo real contra el plan, por lote, contratista o labor.

| Estado | Cuándo |
|---|---|
| Pendiente | Sin fecha ni registros |
| Programado | Fecha hoy o después, sin registros |
| Retrasado | Fecha pasada, sin registros |
| En progreso | Con registros, el ciclo no ha terminado |
| Incompleto | Con registros, el ciclo terminó sin completarla |
| Completado | Se alcanzó la cantidad planeada, o labor no planificada con registro |

## Relacionado

- [Registrar labores](/field-tasks/log-work/)
- [Reportes de labores](/field-tasks/reports/)
- [Planea y registra las labores de la semana](/guides/weekly-field-work/)
