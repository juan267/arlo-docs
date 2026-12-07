---
title: Preguntas del formulario
description: Agrega, ordena y elimina las preguntas de un formulario de sanidad, incluidas las condicionales y las de cálculo.
---

Las preguntas son lo que el monitor responde en la ruta, en tres niveles:

- **Preguntas de recorrido**: una vez por ruta. Lote y monitor ya vienen incluidos.
- **Preguntas del Árbol**: por cada árbol, o por cada hallazgo si el formulario registra hallazgos.
- **Preguntas de muestra**: por cada muestra de cada sección.

![Preguntas de recorrido y del árbol de un formulario de sanidad](../../../../assets/images/sanitation/sanitation-form-questions-es.webp)

<iframe class="video" src="https://www.youtube-nocookie.com/embed/kD6a_ZDLCv4?rel=0" title="Curso de Sanidad 2 de 7: Preguntas y tipos de campo" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 2 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (5:43).*

## Agregar una pregunta

1. Abre el formulario en **Módulos → Sanidad → Formularios**.
2. En la tarjeta del nivel, haz clic en **Agregar pregunta**.
3. Escribe el **Nombre**: es lo que ve el monitor.
4. Elige el **Tipo de Campo**: Texto, Área de Texto, Número, Número Descriptivo, Si/No, Campo de Selección, Radio, Fecha, Fecha y Hora, Foto/Archivo o Cálculo.
5. Guarda la pregunta.

**Número Descriptivo** guarda un número que no se suma ni promedia, como el ID de un árbol. **Ver Guía** explica cada tipo. El tipo no se puede cambiar cuando la pregunta ya tiene datos.

Opciones de la pregunta:

| Opción | Para qué sirve |
|---|---|
| **Descripción** | Texto de ayuda bajo la pregunta en el celular. |
| **Visible Si** y **Valor** | Muestra la pregunta solo si una pregunta Si/No del mismo nivel tiene ese valor. |
| **Requerido** | El monitor debe responder para seguir. No aplica a Si/No ni Cálculo. |
| **Opciones** | Las respuestas de Campo de Selección y Radio. |
| **Validaciones** | Longitud y **Patrón** para texto; **Valor Mínimo**, **Valor Máximo** e **Incremento** para números. |
| **Dirección del resultado** | En Si/No, Número y Cálculo: **Más alto es peor** (por defecto), **Más alto es mejor** o **Neutral**. Afecta la incidencia y el puntaje de salud. |
| **Calcular presencia por árbol desde esta cantidad** | En números de muestra: el árbol cuenta como positivo si alguna muestra es mayor que 0. |

## Crear una pregunta de cálculo

Requiere que tu plan incluya preguntas de cálculo.

1. Elige **Cálculo** como tipo de campo.
2. Elige el **Nivel de Cálculo**: Ruta, Árbol o Muestra.
3. Arma la fórmula con clics en **Campos directos**, **Campos agregados** y **Variables globales**, como **Total de árboles del lote**.
4. Usa + − * /, paréntesis y funciones como sqrt, log10, round(x, 2), min y max.

El valor se calcula al subir la ruta, no en el celular. Si cambias la fórmula, Arlo recalcula las rutas pasadas.

## Ordenar, duplicar y eliminar preguntas

- Arrastra las filas para cambiar el orden.
- **Duplicar** copia una pregunta.
- **Vista previa** muestra cada nivel como lo ve el monitor.
- Una pregunta eliminada pasa a **Campos eliminados** y conserva sus resultados. **Recuperar** la devuelve.

:::caution
Eliminar una pregunta también elimina las preguntas que dependen de ella y las alertas que la usan.
:::

Los celulares deben descargar los formularios otra vez para ver los cambios.

## Configurar alertas

En la tarjeta **Alertas** del formulario, **Crear Alerta** o **Configurar con IA** crean alertas que avisan cuando un resultado pasa un umbral. Ver [Alertas de sanidad](/alerts/configure/).

## Relacionado

- [Formularios de sanidad](/sanitation/forms/guide/)
- [Alertas de sanidad](/alerts/configure/)
- [Reportes de sanidad](/sanitation/reports/)
