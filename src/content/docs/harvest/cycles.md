---
title: Ciclos de cosecha
description: Crea un ciclo de cosecha con su inventario inicial y precios, lee su página y entiende los ciclos que Arlo crea solo.
---

Un ciclo de cosecha agrupa de 1 a 4 semanas seguidas, de lunes a domingo: programaciones, cosecha real, despachos, inventario inicial y precios. Los ciclos no se cruzan.

![Página de un ciclo de cosecha en progreso, pestaña Resumen, con costos, pesos, rendimiento y balance de inventario](../../../assets/images/harvest/harvest-cycle-es.webp)

## Crear un ciclo

1. Ve a **Planificación → Ciclos de cosecha**.
2. Haz clic en **Agregar ciclo de cosecha**.
3. Elige la **Duración del ciclo (semanas)**, de 1 a 4.
4. En **Semana de inicio**, elige una semana libre. Las semanas con ciclo dicen **Ocupada**.
5. Revisa el **Código de referencia** sugerido, como HC-2026-SEM-33. Puedes cambiarlo; debe ser único.
6. Escribe el **Inventario inicial (kg)** de cada tipo de cultivo, o usa **Reutilizar stock final del ciclo anterior**.
7. Guarda.

Se abre la página del ciclo. Si una semana posterior ya tiene ciclo, el nuevo se acorta a las semanas libres.

## Ponerle precios

Al crear o editar el ciclo, activa **Habilitar precios de cosecha**. Para cada tipo de cultivo elige **Por kg** o **Por unidad de cosecha** y escribe un precio mayor que 0. El ciclo muestra entonces **Costo planificado** y **Costo real**.

## Leer la página del ciclo

El encabezado muestra la fase (**Planificación**, **En Progreso** o **Completado**), **Peso planificado**, **Peso Real**, **Rendimiento** e **Inventario Disponible**. Tiene tres pestañas:

- **Resumen**: cosecha y despachos de hoy, desempeño por lote, tipo de cultivo y cliente, y el balance de inventario.
- **Plan de Cosecha**: el calendario de programaciones.
- **Plan de Despachos**: las entregas planeadas a clientes.

Para trabajar en cada pestaña, ver [Plan de cosecha e inventario](/harvest/scheduling/).

## Ciclos creados automáticamente

Arlo crea un ciclo para la semana cuando:

- guardas un ingreso de cosecha en un día sin ciclo, desde el formulario, una importación, WhatsApp, el Asistente o una remisión;
- [Embolse](/bagging/introduction/) escribe las programaciones del lunes en una semana sin ciclo.

El ciclo usa la duración preferida de **Módulos → Cosecha → Ajustes** y no tiene precios. Si el ciclo anterior termina el domingo antes, copia su inventario final.

Dueños y administradores reciben un correo con un enlace para poner precios. Por WhatsApp, Arlo ofrece copiar los precios del último ciclo con precios: responde «sí». Las importaciones no envían avisos.

## Editar o eliminar un ciclo

Edita con el lápiz del encabezado. Las fechas no pueden dejar por fuera una programación existente. Eliminar (papelera) solo se puede si el ciclo no tiene programaciones y no ha terminado; necesitas permiso de eliminación en Cosecha.

## Relacionado

- [Plan de cosecha e inventario](/harvest/scheduling/)
- [Ingresos de cosecha](/harvest/entries/)
- [Cosecha](/harvest/introduction/)
