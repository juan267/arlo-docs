---
title: Registrar una aplicación
description: Registra una fumigación como mezcla de tanque en una salida de insumos, con tanques por lote, dosis y objetivos, y revisa su página.
---

Registra aquí una aplicación que ya se hizo y no tenía orden: Arlo calcula la salida de cada insumo en cada lote con los tanques y las dosis. Si la fumigación se planeó antes, despacha su [orden de aplicación](/applications/orders/). Necesitas **Escritura** en Insumos.

## Registrar la aplicación

![Nueva salida en modo Mezcla / Aplicación con la mezcla cargada, los tanques del lote, las dosis y la vista previa](../../../assets/images/applications/record-application-es.webp)

1. Ve a **Captura de datos → Salida de insumos** y haz clic en **Nueva salida**.
2. Elige el **Contratista**, la **Tarea de campo**, la **Fecha de salida** y los **Lotes**.
3. En **Modo de registro**, elige **Mezcla / Aplicación**. Una labor con rotación de mezclas o fumigadora por defecto lo elige sola.
4. En **1. Mezcla**, revisa la mezcla cargada, la que les toca a los lotes en la rotación. Puedes elegir otra, o ninguna y escribir los insumos.
5. En **2. Tanque y lotes**, revisa la **Capacidad del tanque** y escribe los **Tanques** de cada lote. La **Descarga por árbol objetivo** los calcula con los árboles del lote; con un dron, el **Volumen de agua objetivo** los calcula con el área.
6. En **3. Insumos y dosis**, revisa la **Dosis** y la **Base de dosis** de cada insumo. La dosis es la misma en todos los lotes.
7. Revisa **4. Vista previa de salidas por lote**: son las cantidades que bajan del inventario.
8. Haz clic en **Guardar salidas**.

La capacidad del tanque sale de la fumigadora elegida en **Máquinas**; sin fumigadora, usa un valor rápido de 20, 200, 600 o 2.000 L. Si fumigaste solo parte de un lote, cambia sus **Árboles aplicados** o su **Área aplicada (ha)**.

:::note
Si una dosis es mucho más alta o más baja que la habitual del insumo en tu finca, Arlo muestra un aviso de **Dosis inusualmente alta** o **baja**. Es para revisar errores de unidad; no impide guardar.
:::

## Indicar el objetivo y los datos de auditoría

- **Objetivo (plaga / enfermedad)**: elige una pregunta de tus formularios de sanidad, o escribe un motivo como «malezas» o «foliar». Llega lleno desde la mezcla o la labor. Ver [Objetivos y eficacia de control](/applications/monitoring/).
- **Detalles adicionales y notas**: **Recomendado por**, **Aplicador** (vacío si aplicó el contratista) y, si esta aplicación necesita otros, **Periodo de carencia (PC, días)** y **Periodo de reentrada (PR, horas)**.

## Mezcla del catálogo o personalizada

Si cambias las dosis, la aplicación sigue contando como esa mezcla. Si agregas, quitas o cambias un insumo, queda como **Mezcla personalizada** y no mueve el turno del lote en la rotación.

## Revisar la página de la aplicación

![Página de una aplicación con sus parámetros de mezcla, dosis, desglose por lote y monitoreo antes y después](../../../assets/images/applications/application-es.webp)

En la pestaña **Salidas registradas**, las aplicaciones llevan la marca **Aplic.** y sus objetivos. El filtro **Solo aplicaciones** oculta las demás salidas. Haz clic en el número de la salida para ver:

- **Parámetros de mezcla** y **Dosis de la mezcla**, con lo **Entregado**, lo **Devuelto** y lo **Aplicado neto** de cada insumo.
- **Desglose por lote**: tanques, árboles o área y agua.
- **Monitoreo antes y después**, si la aplicación tiene objetivos monitoreados.
- **Comprobante de salida**, el PDF para firmar.

## Editar o descartar

Usa **Editar** o **Descartar** en la página, hasta 6 meses después de registrarla. Al editar puedes cambiar tanques, dosis y lotes, o pasar de **Mezcla / Aplicación** a **Cantidades directas**; el número de la salida no cambia. Una [devolución](/supplies/exits/#devolver-lo-que-sobró) no cambia la mezcla: se resta en **Aplicado neto**.

## Relacionado

- [Órdenes de aplicación](/applications/orders/)
- [Mezclas y rotación](/applications/tank-mixes/)
- [Carencia y reentrada](/applications/intervals/)
- [Salidas de insumos](/supplies/exits/)
