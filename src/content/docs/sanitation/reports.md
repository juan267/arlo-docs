---
title: Reportes de sanidad
description: Revisa rutas en el mapa, sigue la presión de cada plaga por lote y exporta los datos de sanidad.
---

Los reportes de sanidad juntan todas las rutas completadas de un formulario. Úsalos para ver dónde está una plaga, si mejora o empeora y si los monitores cubren todos los lotes.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/pknQPiI0O4w?rel=0&amp;start=154" title="Curso de Sanidad 5 de 7: Analiza los resultados: ruta, mapa y analíticas" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 5 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (5:38). Empieza en «Reportes de sanidad».*

## Abrir los reportes

1. Ve a **Reportes → Sanidad**.
2. En **Reportes de rutas**, haz clic en **Abrir mapa**, **Abrir análisis** u **Abrir operaciones**.

Cada tarjeta muestra datos de la semana, y **Rutas recientes** lleva a las últimas rutas. Las pestañas **Mapa** y **Analíticas** cambian de reporte.

## Ver las rutas en el mapa

![Reporte de mapa con las rutas de ocho semanas sobre los lotes](../../../assets/images/sanitation/route-map-report-es.webp)

1. Elige el **Formulario de Sanidad**.
2. Opcional: filtra por **Lotes y Bloques**, **Rango de Fechas** (máximo 365 días) y **Agrupar Por**.
3. En **Campos a Mostrar**, haz clic en las preguntas que quieras ver.

Cada ruta aparece como un recorrido; haz clic en una para ver sus árboles y en **Abrir ruta** para ir a ella. **Colorear lotes por campo de ruta** pinta los lotes según el promedio de una pregunta numérica de recorrido. Debajo están **Resumen de Rutas**, **Estadísticas Agregadas** y la lista **Ver Rutas**. El ícono de descarga baja un Excel.

## Analizar tendencias por lote

![Pestaña Hallazgos con Para revisar primero y Presión por lote del formulario de ácaros](../../../assets/images/sanitation/route-reports-es.webp)

Necesitas el permiso de reportes de Sanidad.

1. Elige el formulario.
2. En **Lotes** o **Bloques**, elige de 2 a 5 para comparar, o déjalo vacío para ver **Todos los Lotes (agregado)**.
3. Elige el rango de fechas y **Agrupar Por**.
4. Opcional: **Filtrar por Campos**.

La pestaña **Hallazgos** va en el orden de una decisión:

- **Para revisar primero**: lotes con una alerta sin aplicación o sobre su umbral, con **Programar** para planear la fumigación.
- **Presión por lote**: la última lectura de cada plaga en cada lote, contra el umbral de su alerta.
- **Detalle por plaga**: cada pregunta en la vista **Tendencia**, con las aplicaciones marcadas, o **Por lote**.
- **Confianza del monitoreo**: qué tan bien se hicieron las rutas.
- **Eficacia de control**: si las aplicaciones bajaron la plaga, por fumigadora, contratista o mezcla.

Ver [Objetivos y eficacia de control](/applications/monitoring/). La pestaña **Operaciones** muestra **Eficiencia del Monitor** y **Cobertura de Rutas por Lote**.

El rango máximo depende de la agrupación:

| Agrupar por | Rango máximo |
|---|---|
| Día | 90 días |
| Semana | 365 días |
| Mes | 730 días |

## Exportar los datos

En el reporte analítico, abre **Exportar Datos**:

- **Reporte Procesado**: Excel inmediato para rangos de 30 días o menos; si es más largo, llega por email.
- **Datos Crudos**: siempre llega por email.

## Relacionado

- [Revisar una ruta](/sanitation/route-analysis/)
- [Alertas de sanidad](/alerts/configure/)
- [Objetivos y eficacia de control](/applications/monitoring/)
- [Exportaciones](/advanced/exports/)
