---
title: Objetivos y eficacia de control
description: Indica contra qué se aplica cada fumigación, atiende las alertas de sanidad sin aplicación y compara si la plaga bajó por fumigadora, contratista o mezcla.
---

El objetivo de aplicación dice contra qué se aplicó: una plaga, una enfermedad, malezas o nutrición. Cuando apunta a una pregunta de tus formularios de sanidad, Arlo compara las rutas de antes y después y te muestra si la aplicación funcionó.

Para ver el monitoreo necesitas **Ver Reportes** en Sanidad y **Lectura** en Insumos.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/1o7bKixNYKs?rel=0" title="Curso de Sanidad 6 de 7: ¿Bajó la plaga después de fumigar?" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 6 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (3:51).*

## Indicar el objetivo

En una [orden](/applications/orders/) o una [salida](/applications/record/), usa el campo **Objetivo (plaga / enfermedad)**:

- Elige una pregunta de un formulario de sanidad: Si/No o numérica, donde menos es mejor.
- O escribe un motivo, como «malezas» o «foliar», y presiona Enter.

Puedes elegir varios. El campo llega lleno con los **Objetivos de aplicación** de la mezcla o, si no tiene, con los **Objetivos por defecto** de la labor. Estos últimos se definen al editar la labor.

## Atender una alerta sin aplicación

![Pestaña Hallazgos con Para revisar primero, tres lotes con una alerta sin aplicación, y Presión por lote](../../../assets/images/applications/findings-review-es.webp)

1. Ve a **Reportes → Sanidad** y haz clic en **Abrir análisis**.
2. En la pestaña **Hallazgos**, revisa la tarjeta **Para revisar primero**. Lista los lotes cuya última ruta, en los últimos 30 días, activó una alerta y que no tienen una aplicación contra esa pregunta desde entonces.
3. En el lote, haz clic en **Programar** y elige:
   - **Programar labor**: la labor en el ciclo de campo actual, con su orden de aplicación.
   - **Planificar aplicación**: una orden sola para el lote.

Mientras la orden no se despache, el lote sigue en la lista con la marca **Orden OA-… pendiente**.

## Ver el efecto de una aplicación

- **Página de la aplicación**: la tarjeta **Monitoreo antes y después** compara, por objetivo y lote, la última ruta completada hasta 14 días antes con la primera completada de 1 a 21 días después. Dice qué alerta la justificó, o **Sin alerta previa / preventiva**.
- **Presión por lote**, en **Hallazgos**: la columna **Aplicación** dice si la lectura del lote bajó, quedó igual o subió, o si espera ruta.
- **Detalle por plaga**: la vista **Tendencia** marca las aplicaciones sobre la gráfica, y **Ver aplicaciones** abre la lista con **Antes → después** y **Cambio**. La vista **Por lote** muestra cada lote por periodo, con sus aplicaciones y las alertas sin aplicación.

El **Resumen de IA** de una ruta también tiene en cuenta las aplicaciones recientes del lote.

## Comparar la eficacia de control

![Eficacia de control por mezcla: episodios, promedio antes y después y cambio de cada mezcla](../../../assets/images/applications/control-effectiveness-es.webp)

Al final de **Hallazgos**, la tarjeta **Eficacia de control** agrupa los resultados **Por fumigadora**, **Por contratista** o **Por mezcla**. Sirve para saber si un mal control viene del equipo, de quien aplica o del producto.

| Columna | Qué dice |
|---|---|
| **Episodios (n)** | Aplicaciones evaluadas. **n < 3** marca una muestra pequeña |
| **Prom. antes** / **Prom. después** | Lectura promedio antes y después |
| **Cambio prom.** | Cambio promedio de la lectura |
| **% mejoró** o **% bajo umbral** | Episodios en que la lectura bajó o, si el campo tiene alerta, quedó bajo su umbral |

Varias aplicaciones seguidas en el mismo lote y contra el mismo objetivo, sin ruta entre ellas, cuentan como un solo episodio. Un episodio con más de una fumigadora, contratista o mezcla no se atribuye a ninguno; una nota dice cuántos quedaron fuera.

## Relacionado

- [Reportes de sanidad](/sanitation/reports/)
- [Alertas de sanidad](/alerts/configure/)
- [Mezclas y rotación](/applications/tank-mixes/)
- [Registro de aplicaciones](/applications/log/)
