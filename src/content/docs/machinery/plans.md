---
title: Planes de mantenimiento
description: Programa el mantenimiento, la limpieza o la calibración de una máquina cada tantas horas o días, y entiende cuándo está Al día, Próximo o Vencido.
---

Un plan de mantenimiento es un trabajo que se repite en una máquina: cada tantas horas de uso, cada tantos días, o lo que se cumpla primero. Arlo cuenta cuánto falta y avisa cuando está por vencer. Necesitas permiso de escritura en Maquinaria.

## Agregar un plan

![Formulario de un plan nuevo en la tarjeta Planes de mantenimiento, sobre un plan Próximo](../../../assets/images/machinery/plan-form-es.webp)

1. Ve a **Finca → Maquinaria** y abre la máquina.
2. En **Planes de mantenimiento**, haz clic en **Agregar plan**.
3. Escribe el **Nombre**, por ejemplo «Engrase general».
4. Elige el **Tipo**: **Mantenimiento**, **Limpieza** o **Calibración**.
5. En **¿Cada cuánto se hace?**, llena **Por horas de uso**, **Por tiempo** (días) o los dos. Con los dos, vence con lo que se cumpla primero.
6. En **¿Cuándo se hizo la última vez?**, pon la **Fecha** y, si las sabes, las **Horas de la máquina** de ese día.
7. Haz clic en **Guardar plan**.

Si no sabes cuándo se hizo, deja la fecha de hoy y las horas en blanco: el plan empieza a contar desde hoy. La fecha no puede ser futura.

El **Tipo** decide qué mantenimientos completan el plan: una limpieza completa planes de limpieza, una calibración los de calibración. Las reparaciones no se planean.

## Cómo cuenta un plan

Un plan cuenta desde el último [mantenimiento](/machinery/records/) que lo completó. Si nunca se ha completado, cuenta desde la fecha y las horas de **¿Cuándo se hizo la última vez?**. Sin horas escritas, toma las horas que tenía la máquina ese día.

En la tarjeta, cada plan muestra:

- Una barra con lo usado, por ejemplo «230 de 250 h» u «80 de 365 días», en lo que esté más cerca de vencer.
- «Cada 250 h o 365 días» y desde cuándo cuenta: «última vez el 28 de ago de 2026» o «desde el 2 de sep de 2026, a las 640 h».
- **Completado N veces**: abre la lista de mantenimientos que lo completaron, con las horas de cada uno.

## Estados

| Estado | Cuándo |
|---|---|
| **Al día** | Falta más del 10 % de cada intervalo. |
| **Próximo** | Está en el último 10 % de las horas o de los días: «Próximo, faltan 20 h». |
| **Vencido** | Llegó a las horas o a los días: «Vencido hace 3 días» o «Vencido por 12 h». |
| **Sin horas** | El plan cuenta solo por horas y la máquina no tiene horas. Registra una [lectura](/machinery/hours/). |

Un plan de una máquina archivada no tiene estado.

## Dónde avisa Arlo

- **Finca → Maquinaria**: las pestañas **Vencido** y **Próximo** cuentan las máquinas en cada estado.
- **Panel de Control**: la tarjeta **Labores de Campo** tiene las filas **Mantenimiento vencido** y **Mantenimiento próximo**, con el estado de hoy aunque mires otra fecha. Requiere lectura en Maquinaria.
- **Pulso Diario**: el correo de la mañana trae un bloque **Maquinaria** en **Plan de Hoy**, con hasta 10 planes vencidos y las máquinas con un plan próximo. No aparece si no hay nada por vencer.
- **Registrar labor** y **Nueva salida**: una línea por cada máquina nombrada con un plan vencido. No impide guardar.

![Línea de aviso bajo el campo Máquinas: la limpieza de boquillas de la fumigadora venció hace 3 días](../../../assets/images/machinery/overdue-warning-es.webp)

## Editar o eliminar un plan

Usa **Editar** o el ícono de eliminar en el plan. Eliminar un plan no cambia los mantenimientos registrados: solo pierden el enlace al plan.

## Relacionado

- [Registrar mantenimiento](/machinery/records/)
- [Horas de máquina](/machinery/hours/)
- [Panel de control y clima](/getting-started/dashboard/)
- [Ajustes y reportes por email](/alerts/settings/)
