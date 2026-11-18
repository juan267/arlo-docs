---
title: Crear un formulario
description: Crea un formulario personalizado, agrega sus campos con condiciones y cálculos, y carga respuestas desde Excel.
---

Crea un formulario con una pregunta por campo. Necesitas permiso de escritura en Formularios Personalizados.

![Campos de un formulario personalizado](../../../assets/images/custom-forms/custom-form-fields-es.webp)

## Crear el formulario

1. Ve a **Módulos → Formularios → Formularios Personalizados**.
2. Haz clic en **Nuevo Formulario Personalizado**.
3. Escribe el **Nombre** y guarda.

El **Código** es opcional y único; no puede empezar con 0 ni tener solo números. Al guardar, llegas a la página del formulario.

## Agregar campos

1. En la tarjeta **Campos**, haz clic en **Añadir Campo**.
2. Escribe el **Nombre**. Se guarda en minúsculas y no se puede repetir en el formulario.
3. Elige el **Tipo de Campo** y completa sus opciones.
4. Marca **Requerido** si la pregunta es obligatoria.
5. Guarda el campo.

| Tipo | Uso |
|---|---|
| **Texto**, **Área de Texto** | Texto corto o largo, con longitud o **Patrón** opcionales. |
| **Número** | Medidas, con **Valor Mínimo**, **Valor Máximo** e **Incremento** opcionales. |
| **Número Descriptivo** | Un número que se lee como texto, como el ID de un árbol. |
| **Si/No** | Sí o no. No puede ser requerido. |
| **Campo de Selección**, **radio** | Una opción de una lista. Agrega cada una con **Agregar Opción**. |
| **Fecha**, **Fecha y Hora** | Fecha, con o sin hora. |
| **Foto/Archivo** | Un archivo por campo. |
| **Asociación** | Un registro de la finca (lote, insumo, contratista…), según el **Modelo asociado**. |
| **Cálculo** | Una fórmula sobre otros campos. |

El tipo no se puede cambiar cuando el campo ya tiene respuestas.

## Mostrar un campo según otra respuesta

En **Visible Si**, elige un campo Si/No del mismo formulario y, en **Valor**, **Sí** o **No**. El campo solo aparece cuando se cumple; oculto, no es obligatorio.

## Calcular un valor

En un campo **Cálculo**, haz clic en campos Número o Cálculo para insertarlos y agrega operadores o funciones (sqrt, round, min, max…). Se calcula al enviar: no se ve al llenar, sí en la respuesta y la exportación.

Si tu plan no incluye cálculos, el tipo aparece como **Cálculo (Plan Avanzado)**.

## Ordenar, duplicar y eliminar campos

Arrastra un campo para reordenarlo; los íconos de su fila lo editan, duplican o eliminan. Eliminar un campo lo quita, con sus dependientes, de las respuestas futuras. Las anteriores lo conservan, y puedes **Recuperar** el campo desde **Campos eliminados**.

## Editar o eliminar el formulario

En **Detalles del Formulario**, usa el ícono de editar o el de eliminar. Para eliminar, marca la casilla de confirmación y haz clic en **Eliminar Formulario**.

:::caution
Eliminar un formulario borra todas sus respuestas y no se puede deshacer.
:::

## Cargar respuestas desde Excel

1. En la página del formulario, haz clic en **Descargar Plantilla**.
2. Llena una fila por respuesta.
3. Haz clic en **Carga Masiva**, elige el archivo CSV o XLSX y haz clic en **Subir**.

Cada fila crea una respuesta enviada a tu nombre. Los campos Foto/Archivo y condicionales no se incluyen. Recibes un correo al terminar.

## Relacionado

- [Llenar formularios](/custom-forms/fill/)
- [Formularios personalizados](/custom-forms/introduction/)
- [Cargas masivas](/advanced/bulk-uploads/)
