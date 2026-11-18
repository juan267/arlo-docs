---
title: Vehículos, unidades y grupos
description: Crea las unidades de cosecha, los grupos de cosecha y los vehículos que piden los ingresos y las programaciones de cosecha.
---

Todo ingreso de cosecha pide una unidad de cosecha y un grupo de cosecha. Los vehículos solo hacen falta si registras con báscula (**Con vehículo**). Necesitas permiso de escritura en Cosecha.

![Lista de unidades de cosecha con su capacidad en kg](../../../assets/images/harvest/harvest-units-es.webp)

## Agregar una unidad de cosecha

Una unidad de cosecha es el recipiente que se llena en el campo: canastilla, caja o bin.

1. Ve a **Módulos → Cosecha → Unidades de cosecha**.
2. Haz clic en **Agregar unidad de cosecha**.
3. Escribe el **Nombre**. Debe ser único y se guarda en minúsculas.
4. Escribe la **Capacidad**: los kg que lleva la unidad llena.
5. Guarda.

La capacidad calcula el peso planeado de las programaciones y el peso neto de los ingresos sin vehículo.

:::note
Al guardar el primer lote de plátano o banano, Arlo crea la unidad «Racimo plátano» (16 kg) o «Racimo banano» (34 kg) para [Embolse](/bagging/introduction/). Cambiar el **Peso de racimo** en Embolse cambia la capacidad de esa unidad también en Cosecha.
:::

## Agregar un grupo de cosecha

Un grupo de cosecha es una cuadrilla. Los reportes de cosecha lo llaman **Equipo**.

1. Ve a **Módulos → Cosecha → Grupos de cosecha**.
2. Haz clic en **Agregar grupo de cosecha**.
3. Escribe el **Nombre** (único) y elige un **Color**. El botón de mezclar sugiere uno.
4. Guarda.

La descripción es opcional.

## Agregar un vehículo

1. Ve a **Módulos → Cosecha → Vehículos**.
2. Haz clic en **Añadir vehículo**.
3. Escribe el **Nombre** y la **Placa**, que debe ser única en la finca.
4. Escribe el **Valor de capacidad** y elige la **Unidad de capacidad** (kg, lb, t, g, tonelada corta o tonelada larga).
5. Guarda.

El vehículo no guarda un peso vacío. Ese peso se escribe en el [ingreso de cosecha](/harvest/entries/).

## Editar unidades, grupos y vehículos

Edítalos desde su lista. Unidades, grupos y vehículos no se pueden eliminar desde la app.

## Relacionado

- [Cosecha](/harvest/introduction/)
- [Ingresos de cosecha](/harvest/entries/)
- [Ciclos de cosecha](/harvest/cycles/)
