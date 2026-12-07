---
title: Monitorea la sanidad cada semana
description: "Arma la rutina semanal de sanidad: formulario, monitores, rutas programadas, trabajo en campo, alertas y reportes."
---

Esta guía arma una rutina semanal de monitoreo de plagas y enfermedades. Al final tendrás rutas programadas por lote, monitores que las hacen desde el teléfono sin internet, alertas por correo cuando algo pasa un umbral y reportes para seguir la tendencia. Si prefieres verlo, el [Curso de Sanidad en video](/sanitation/course/) recorre lo mismo en siete videos.

## 1. Crea el formulario de inspección

El formulario define cómo se recorre el lote y qué se pregunta. Ve a **Módulos → Sanidad → Formularios** y elige **Ver plantillas** para usar uno listo para tu cultivo, **Agregar formulario de sanidad** para crearlo paso a paso, o **Crear con IA**. Un formulario sirve para rutas cuando tiene al menos una pregunta. Si muestrea un porcentaje de árboles, cada lote necesita su número de árboles. Ver [Formularios de sanidad](/sanitation/forms/guide/).

## 2. Agrega a tus monitores

Un monitor es la persona que inspecciona, registrada con su nombre. Ve a **Módulos → Sanidad → Monitores → Agregar monitor de Sanidad**. Quien usa el teléfono necesita además un usuario de Arlo con acceso a Sanidad; el rol Monitor lo trae por defecto. Ver [Monitores](/sanitation/monitors/) y [Usuarios y permisos](/getting-started/users-roles/).

## 3. Programa las rutas de la semana

Cada ruta es un formulario, un lote y un monitor en un día. Ve a **Planificación → Calendario de rutas**, haz clic en **+** sobre el día y elige **Monitor**, **Formulario de sanidad**, **Lote** y **Fecha programada**. No hay programación recurrente: agenda cada ruta de la semana. Si pasa el día sin hacerla, queda **Atrasado**. Ver [Calendario de rutas](/sanitation/calendar/).

## 4. Haz las rutas en campo

En el teléfono, abre **Captura de datos → Iniciar ruta de campo** con internet y toca **Descargar todo**. Desde ahí la ruta funciona sin señal: elige monitor y lote, responde por árbol y por muestra, y cada punto guarda su GPS. Con internet de nuevo, toca **Subir Ruta**. Ver [Hacer una ruta en campo](/sanitation/launcher/).

La ruta subida completa la ruta programada con el mismo lote, monitor y formulario, si su fecha es hoy o anterior. Si no hay ninguna, Arlo crea una nueva con fecha de hoy.

:::caution
No borres los datos del navegador ni desinstales la app antes de subir: perderías las rutas. Si la subida falla, usa **Descargar respaldo**.
:::

## 5. Configura las alertas

En el formulario, la tarjeta **Alertas** tiene **Crear Alerta** para fijar un umbral, por ejemplo incidencia de ácaros mayor que 15%, y **Configurar con IA** para que Arlo cree varias. Las alertas llegan solo por correo. El modo **Tiempo Real** evalúa cada ruta al subirla; las alertas diarias y semanales combinan todos los lotes. Los formularios de plantilla ya traen alertas activas. Ver [Alertas de sanidad](/alerts/configure/).

## 6. Revisa los resultados

Cada ruta completada tiene su reporte: mapa de árboles, resultados por pregunta, alertas activadas y, si tu plan lo incluye, un **Resumen de IA** con hallazgos y acciones. Ábrelo desde el calendario. Para la tendencia, ve a **Reportes → Sanidad**: el mapa muestra las rutas sobre los lotes y las analíticas, el **Puntaje de Salud** y la incidencia por periodo y lote. Ver [Revisar una ruta](/sanitation/route-analysis/) y [Reportes de sanidad](/sanitation/reports/).

## Qué revisar cada semana

- En el calendario, filtra por **Estado** las rutas **Atrasado**. Hazlas, reprográmalas o cancélalas.
- Busca en las tarjetas la marca **Objetivo de muestreo no alcanzado**.
- En las analíticas, mira la tendencia de **Hallazgos** y, en **Operaciones**, los lotes que **Requiere Atención**.
- En **Para revisar primero**, planea la fumigación de los lotes con una alerta sin aplicación. Ver [Planea y controla tus aplicaciones](/guides/spray-program/).

## Relacionado

- [Sanidad](/sanitation/introduction/)
- [Hacer una ruta en campo](/sanitation/launcher/)
- [Alertas de sanidad](/alerts/configure/)
- [Reportes de sanidad](/sanitation/reports/)
