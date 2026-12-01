---
title: Horas de máquina
description: Cómo suma Arlo las horas de cada máquina, cómo registrar una lectura del horómetro y cómo leer la Bitácora.
---

Las horas de una máquina son las que marca su horómetro. Arlo las usa para los planes que vencen por horas de uso, como el cambio de aceite. Necesitas permiso de escritura en Maquinaria para registrar lecturas.

## Cómo cuenta Arlo las horas

Arlo toma la última lectura del horómetro y le suma las **Horas de máquina** de los [registros de labor](/machinery/field-work/#en-un-registro-de-labor) de los días siguientes. La tarjeta **Horas** dice de dónde salen:

| La tarjeta dice | Qué significa |
|---|---|
| «Lectura del 1 de nov (1.238 h) más 16 h de 3 registros» | Lectura más los registros posteriores. |
| «Lectura del 21 de nov (870 h), sin registros desde entonces» | Solo la lectura. |
| «Suma de 3 registros hasta el 29 de nov, sin lectura» | La máquina aún no tiene lectura: son solo las horas registradas. |
| «Esta máquina no tiene horas.» | Ni lecturas ni registros con horas. |

Sin lecturas, la suma de registros no es la escala del horómetro. Registra una lectura al empezar a usar Maquinaria.

## Registrar una lectura

![Tarjeta Horas con las horas a hoy y el formulario Registrar nueva lectura, junto a la Bitácora](../../../assets/images/machinery/machine-es.webp)

1. Ve a **Finca → Maquinaria** y abre la máquina.
2. En la tarjeta **Horas**, bajo **Registrar nueva lectura**, elige la **Fecha**.
3. Escribe las **Horas**: lo que marca el horómetro, o un estimado si la máquina no tiene.
4. Haz clic en **Guardar lectura**.

Arlo cuida dos reglas:

- **Una lectura por día.** Si ya hay una ese día, edítala en la **Bitácora**.
- **Las lecturas no bajan.** Una lectura no puede ser menor que una anterior ni mayor que una posterior. Arlo no maneja el cambio de un horómetro.

Las **Horas de la máquina** que escribes al [registrar un mantenimiento](/machinery/records/) también cuentan como la lectura de ese día.

:::tip
Para varias máquinas a la vez, díctale las lecturas al [Asistente de IA](/assistant/overview/), por ejemplo: «hoy el Kubota marca 1.260 y el John Deere 875».
:::

## Leer la Bitácora

La **Bitácora** de la máquina junta todo lo que le pasó, agrupado por mes. Filtra con **Todo**, **Mantenimientos**, **Usos** y **Lecturas**.

| Entrada | Qué muestra |
|---|---|
| **Registro de labor** | Labor, lote, quién la hizo y «+4,5 h de máquina» si el registro tiene horas. |
| **Salida de bodega** | Labor, lotes y contratista de una salida de insumos que nombra la máquina. Las salidas no suman horas. |
| **Lectura de horas** | Fecha y «1.238 h acumuladas»: el total del horómetro, no horas de ese día. |
| Mantenimiento | Tipo, qué se hizo, quién lo hizo, los planes que completó y sus horas. |

En una lectura, **Editar** cambia la fecha o las horas y **Eliminar** la borra. Eliminar requiere permiso de eliminación en Maquinaria. Las lecturas de un mantenimiento se cambian desde el mantenimiento.

## Relacionado

- [Máquinas en labores y salidas](/machinery/field-work/)
- [Planes de mantenimiento](/machinery/plans/)
- [Registrar mantenimiento](/machinery/records/)
