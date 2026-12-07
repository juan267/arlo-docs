---
title: Alertas de sanidad
description: Crea, edita, desactiva y elimina alertas sobre las preguntas de un formulario de sanidad, a mano o con IA.
---

Una alerta de sanidad vigila una pregunta de un formulario y envía un correo cuando el valor cruza tu umbral.

Necesitas permiso de escritura en Sanidad. Las preguntas de texto, foto y descriptivas no se pueden vigilar.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/G4HPcoeOggY?rel=0&amp;start=19" title="Curso de Sanidad 3 de 7: Alertas, monitores y calendario de rutas" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 3 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (4:10). Empieza en «Crear una alerta».*

## Crear una alerta

![Formulario de una alerta de sanidad con sus condiciones y destinatarios](../../../assets/images/alerts/alert-form-es.webp)

1. Ve a **Módulos → Sanidad → Formularios** y abre el formulario.
2. En la tarjeta **Alertas**, haz clic en **Crear Alerta**.
3. Escribe el **Nombre de la Alerta**.
4. Elige el **Modo de Evaluación**:
   - **Tiempo real**: revisa cada ruta apenas se sube.
   - **Diaria**: revisa las rutas del día a las 00:00 UTC (7:00 p. m. en Colombia).
   - **Semanal**: revisa la semana de lunes a domingo.

   Diaria y semanal suman todos los lotes. Para juzgar cada ruta, usa **Tiempo real**.
5. En **Condiciones de Alerta**, elige el **Campo Personalizado**, el **Método de Agregación**, el **Operador** y el **Valor de Umbral**.
6. En **Destinatarios de Notificación**, deja activo **Notificar destinatarios globales** o marca usuarios en **Destinatarios Adicionales**.
7. Haz clic en **Crear Alerta**.

Al guardar, una alerta en tiempo real se revisa con la próxima ruta. Las diarias y semanales, en su próxima revisión.

**Métodos según el tipo de pregunta:**

| Pregunta | Métodos |
|---|---|
| Número | **Suma**, **Promedio**, **Mediana**, **Mínimo**, **Máximo** o **Conteo** (cuántas respuestas) |
| Si/No | **Porcentaje de muestras** (incidencia) o **Cantidad de casos** |
| Selección o Radio | Con una **Opción Objetivo**: **Promedio** es el % de respuestas que la marcan; **Suma**, cuántas |

- **% presencia por árbol** aparece en preguntas con presencia por árbol activada.
- **Valor de ruta** compara el valor de la ruta. Solo en tiempo real, para preguntas de número o cálculo a nivel de ruta.
- En porcentajes escribe 10 para 10 %, entre 0 y 100. **Entre** pide **Valor Mínimo** y **Valor Máximo**, ambos incluidos.

## Crear alertas con IA

1. En la tarjeta **Alertas** del formulario, haz clic en **Configurar con IA**.
2. Opcional: describe el **Enfoque de Monitoreo** y elige la **Sensibilidad de Alertas**: **Conservadora**, **Balanceada** o **Agresiva**.
3. Haz clic en **Siguiente** y luego en **Crear Alertas con IA**.

La IA crea y guarda de 2 a 6 alertas de inmediato; revísalas después. Necesitas además el permiso **Chat IA**.

## Editar, desactivar o eliminar

- **Editar**: en **Finca → Alertas**, haz clic en **Editar**. Guarda con **Actualizar Alerta**.
- **Desactivar**: usa el botón de activar en la tarjeta **Alertas** del formulario. Una alerta desactivada se sigue revisando, pero no envía correos.
- **Eliminar**: solo desde la tarjeta **Alertas**, con el botón de papelera. Necesitas permiso de eliminación en Sanidad.

:::caution
Al eliminar una pregunta del formulario se eliminan también las alertas que la usan.
:::

## Relacionado

- [Alertas](/alerts/overview/)
- [Preguntas del formulario](/sanitation/forms/custom-fields/)
- [Ajustes de alertas y reportes por email](/alerts/settings/)
- [Asistente de IA](/assistant/overview/)
