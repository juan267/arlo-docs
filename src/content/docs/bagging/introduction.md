---
title: Embolse
description: Cuenta los racimos que embolsas cada semana por cinta y sabe cuántos siguen en campo, cuáles toca cosechar y qué kg vienen.
---

Embolse es para fincas de plátano y banano: cuentas los racimos embolsados por semana y cinta, y restas los cosechados o perdidos.

![Planilla de Embolse con los racimos embolsados, cosechados, perdidos y en campo por lote, semana y cinta](../../../assets/images/bagging/bagging-es.webp)

## Cómo funciona

- En **Captura de datos → Embolse**, pestaña **Planilla**, registras el embolse por lote, semana y cinta.
- Al cosechar o perder racimos, los restas de su cohorte.
- **Cosecha y proyección** muestra lo que toca cosechar en 4 semanas.
- Cada lunes, Embolse escribe la proyección de la semana como programaciones de cosecha.

## Antes de empezar

- Un [lote](/getting-started/lots/) de plátano o banano. Embolse aparece solo; al guardar el primer lote, Arlo crea las cintas y la unidad «Racimo plátano» o «Racimo banano».
- El módulo [Cosecha](/harvest/introduction/) activo.
- Para las programaciones del lunes, un grupo de cosecha.

## Conceptos clave

- **Cohorte**: los racimos embolsados en un lote, en una semana, con una cinta.
- **En campo**: embolsados − cosechados − perdidos.
- **Cosecha estimada**: semana de embolse + **Semanas a cosecha**.
- **Dar de baja**: terminar un cohorte cuyos racimos restantes nadie va a contar.

Estados del cohorte: **Cosecha estimada**, **Para cosechar**, **Por revisar** (4 semanas tarde y con racimos en campo), **Terminado**, **Dado de baja** y **Sobreconteo**.

## Ajustes

En **⋯ → Configuración**, dueños y administradores fijan por cultivo las **Semanas a cosecha**, la **Unidad racimo**, el **Peso de racimo** y los **Días de cosecha**. Las semanas mueven la cosecha estimada de los cohortes abiertos; el peso cambia la capacidad de la unidad también en Cosecha.

## Efecto en Cosecha

- Las programaciones del lunes van al ciclo de la semana. Si no hay ciclo, Arlo lo crea.
- Los racimos cosechados no crean ingresos de cosecha en kg. Los kg vienen de [Ingresos de cosecha](/harvest/entries/) o de remisiones.

## Permisos

Ver pide lectura en Cosecha; registrar, escritura; eliminar registros, eliminación. Ver [Usuarios y permisos](/getting-started/users-roles/).

## Relacionado

- [Registrar embolse, cosecha y pérdidas](/bagging/record/)
- [Reportes de embolse](/bagging/reports/)
- [Plan de cosecha e inventario](/harvest/scheduling/)
