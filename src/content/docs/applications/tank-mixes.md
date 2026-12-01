---
title: Mezclas y rotación
description: Crea las mezclas de tanque de tu finca, define el orden en que cada labor las rota y revisa qué mezcla recibió cada lote.
---

Una mezcla es una receta de fumigación con nombre: sus insumos, sus dosis y el agua en que va. La rotación de mezclas es el orden en que una labor las alterna, para no repetir el mismo producto en un lote.

Necesitas **Lectura** en Insumos y **Escritura** en Insumos, Labores o Sanidad.

## Crear una mezcla

![Página Mezclas con tres mezclas de ácaros y la rotación por lote de las últimas 26 semanas](../../../assets/images/applications/tank-mixes-es.webp)

1. Ve a **Finca → Mezclas**.
2. Haz clic en **Nueva mezcla**.
3. Escribe el **Nombre**, por ejemplo «Ácaros A».
4. Opcional: llena la **Descarga por árbol** (fumigadoras de tierra) o el **Volumen de agua** por hectárea (dron). Con ese dato Arlo calcula los tanques de cada lote.
5. Haz clic en **Agregar insumo**. Elige el **Insumo**, escribe la **Dosis** en su unidad de consumo y elige la **Base de dosis**: **Por tanque**, **Por litro de mezcla**, **Por árbol** o **Por hectárea**.
6. Opcional: elige los **Objetivos de aplicación** y las **Labores** que fumigan con ella.
7. Haz clic en **Crear mezcla**.

Una mezcla no puede dosificar por árbol y por hectárea a la vez.

## Definir la rotación de una labor

![Página de la labor Control de ácaros con su maquinaria, su rotación de tres mezclas y sus insumos por defecto](../../../assets/images/applications/mix-rotation-es.webp)

1. Ve a **Finca → Labores** y abre la labor de fumigación.
2. En **Cómo se hace**, busca la tarjeta **Rotación de mezclas**.
3. Haz clic en **Agregar** y elige una mezcla. **Nueva mezcla** crea una que queda en esta rotación.
4. Ordena la rotación con los botones de cada fila: subir, bajar o quitar.

La lista solo ofrece mezclas que sirven para la fumigadora de la labor. Una mezcla puede estar en varias rotaciones. Si rotas contra dos plagas, usa una labor para cada una.

## Cómo recomienda Arlo la mezcla

Cada lote lleva su propio turno en la rotación:

- A un lote le toca la mezcla que sigue a la última de la rotación que recibió; si no ha recibido ninguna, la primera. Después de la última vuelve a la primera.
- Las aplicaciones de la misma mezcla con 3 días o menos entre una y otra cuentan como un solo turno.
- Una mezcla personalizada o una fuera de la rotación no mueve el turno.

Al planear o registrar, la mezcla que toca llega cargada con la marca **Sigue en la rotación**. Puedes elegir otra. Si la aplicación anterior del lote contra el mismo objetivo usó la misma mezcla, verás un aviso con el lote, la fecha y la salida.

En la página de la labor, el **Mapa de lotes** tiene la vista **Mezcla que le toca**.

## Revisar la rotación por lote

En **Finca → Mezclas**, la tarjeta **Rotación por lote** muestra las últimas 26 semanas: una fila por lote y una columna por semana. Cada letra es una aplicación con su mezcla; **Personalizada** es una sin mezcla del catálogo. La misma letra en semanas seguidas es una mezcla repetida. Haz clic en una letra para abrir la aplicación.

## Editar, duplicar o archivar

Abre la mezcla desde la lista:

- **Editar**: no cambia las aplicaciones ya registradas.
- **Duplicar**: crea una mezcla nueva a partir de esta.
- **Archivar**, en el menú de más acciones: sale del selector y de las rotaciones, y conserva su historial en la pestaña **Archivadas**.
- **Eliminar**: solo si ninguna aplicación la usó.

:::caution
Cuando una aplicación usa una mezcla, sus insumos quedan fijos: solo puedes cambiar las dosis. Para otros productos, duplícala y archiva la anterior.
:::

## Relacionado

- [Órdenes de aplicación](/applications/orders/)
- [Registrar una aplicación](/applications/record/)
- [Catálogo de labores](/field-tasks/tasks/)
- [Objetivos y eficacia de control](/applications/monitoring/)
