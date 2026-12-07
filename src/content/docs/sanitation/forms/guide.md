---
title: Formularios de sanidad
description: Crea un formulario de sanidad desde una plantilla, a mano o con IA, y edítalo o elimínalo.
---

Un formulario de sanidad define cómo los monitores recorren el lote y qué responden. Necesitas permiso de escritura en Sanidad.

![Lista de formularios de sanidad con sus alertas](../../../../assets/images/sanitation/sanitation-forms-es.webp)

<iframe class="video" src="https://www.youtube-nocookie.com/embed/AKmQuBy3aHU?rel=0" title="Curso de Sanidad 1 de 7: Crea tu formulario de sanidad" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 1 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (4:39).*

## Usar una plantilla

1. Ve a **Módulos → Sanidad → Formularios**.
2. Haz clic en **Ver plantillas**.
3. Marca los formularios que quieras. **Detalle** muestra el muestreo, las preguntas y las alertas.
4. Haz clic en **Agregar formularios seleccionados** y confirma.

Solo ves plantillas para los cultivos de tus lotes. Cada plantilla se agrega una vez por finca y la copia se puede editar.

:::note
Las alertas de la plantilla se crean activas y avisan a los destinatarios de alertas de la finca.
:::

## Crear un formulario a mano

1. En **Formularios**, haz clic en **Agregar formulario de sanidad**.
2. En **Recorrido**, elige cómo recorren el lote los monitores:
   - **Muestrear parte del lote**: un % de los árboles, con incidencia.
   - **Muestrear todos los árboles/individuos del lote**: todos los árboles, con incidencia.
   - **Registrar hallazgos**: sin número fijo de árboles; solo conteos.
3. En **Cada árbol o individuo**, define el **Porcentaje de árboles o individuos por lote** (por defecto 5), las **Secciones por árbol o individuo** y las **Muestras por sección**.
4. En **Nombre**, escribe un nombre único en la finca.
5. Haz clic en **Crear formulario**.

Cada ruta visita ese % del **Número de árboles** del lote, redondeado hacia arriba. Con 4 secciones, el árbol se divide en norte, este, sur y oeste. Las muestras pueden ser fijas o **El monitor decide cuántas tomar en cada sección**.

Agrega al menos una pregunta para usar el formulario en rutas: ver [Preguntas del formulario](/sanitation/forms/custom-fields/).

## Crear con IA

1. En **Formularios**, haz clic en **Crear con IA**.
2. En **Cultivo**, elige el cultivo o deja que la IA lo sugiera.
3. En **Objetivo**, describe el **Objetivo de Monitoreo**.
4. En **Blancos**, escribe los **Blancos Específicos** o deja que la IA decida.
5. Marca **Estoy listo para crear este formulario** y haz clic en **Crear Formulario con IA**.

La IA elige el muestreo y crea hasta 20 preguntas Si/No, de número, selección, radio o texto. No crea fotos, cálculos ni alertas, y no es un chat. Necesitas el acceso a IA y que tu plan incluya la función.

## Editar un formulario

Abre el formulario y haz clic en el lápiz para cambiar el nombre, el muestreo o el **Color**. El modo de muestreo no cambia después de la primera ruta completada. Los celulares deben descargar los formularios otra vez para ver los cambios.

## Eliminar un formulario

1. En la lista, haz clic en la papelera del formulario.
2. Marca **Entiendo que eliminar este formulario también eliminará todas sus rutas de sanidad asociadas**.
3. Confirma.

:::caution
Eliminar un formulario borra para siempre todas sus rutas y sus datos.
:::

## Relacionado

- [Preguntas del formulario](/sanitation/forms/custom-fields/)
- [Alertas de sanidad](/alerts/configure/)
- [Calendario de rutas](/sanitation/calendar/)
