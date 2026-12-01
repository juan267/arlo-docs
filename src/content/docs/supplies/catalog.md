---
title: Proveedores y catálogo
description: Crea proveedores e insumos, configura muchos insumos desde Excel y define el inventario inicial.
---

Antes de registrar compras necesitas al menos un proveedor y un insumo. Necesitas permiso de escritura en Insumos.

![Lista de insumos con su inventario y precio promedio](../../../assets/images/supplies/supplies-es.webp)

## Agregar un proveedor

1. Ve a **Módulos → Insumos → Proveedores**.
2. Haz clic en **Añadir proveedor de insumos**.
3. Escribe el **Nombre** (único en la finca). Email, Teléfono, Dirección, Ciudad y Documento son opcionales.
4. Haz clic en **Crear proveedor de insumos**.

Puedes editar un proveedor con el lápiz, pero no eliminarlo. Los proveedores **Inventario Inicial** y **Rebalanceo de Inventario** llevan la etiqueta **Sistema** y no se editan.

## Agregar un insumo

1. Ve a **Finca → Insumos** y haz clic en **Añadir insumo**.
2. Escribe el **Nombre** y el **Código** (ambos únicos). **Generar código** crea uno.
3. Elige la **Unidad de compra** y la **Unidad de consumo**.
4. Escribe la **Conversión de unidades**: cuántas unidades de consumo trae una de compra (1 bulto = 50 Kg → 50). Se desactiva si eliges **Igual a unidad de compra**.
5. Haz clic en **Crear insumo**.

Opcionales: una foto, la **Ficha técnica** (PDF de hasta 10 MB), **Etiquetas** para agrupar en reportes y la sección **Inventario inicial**. Arlo guarda nombres y códigos en minúsculas.

En un agroquímico, llena también **Registro sanitario, carencia y reentrada**: ingrediente activo, registro ICA e intervalos de la etiqueta. Ver [Carencia y reentrada](/applications/intervals/).

| Unidad de compra | Unidad de consumo |
|---|---|
| Bolsa, Bolsita, Kilogramo, Bulto, Rollo, Caneca, Litro, Galón, Botella, Contenedor, Tarro, Frasco, Unidad | cc, Kg, Gr, metro, Lts, Unidad, Igual a unidad de compra |

:::caution
Cuando un insumo tiene su primer movimiento, sus unidades y su conversión quedan bloqueadas. Para corregirlas, crea un insumo nuevo.
:::

Para eliminar un insumo, usa la papelera en su página. Se archiva: sale de las listas y conserva su historial.

## Configurar muchos insumos desde Excel

1. En **Insumos**, haz clic en **Configurar insumos desde Excel**.
2. Haz clic en **Descargar plantilla de configuración**.
3. Llena código, nombre, unidades, conversión y hasta 3 etiquetas. Un código que ya existe actualiza ese insumo.
4. Opcional: llena cantidad, precio unitario y fecha de compra para el inventario inicial de insumos sin movimientos.
5. Carga el archivo en **Cargar plantilla completada** y haz clic en **Cargar y procesar configuración**.

Recibirás un correo con los insumos creados y el inventario registrado.

## Definir el inventario inicial

El inventario inicial es la existencia y el costo promedio de un insumo que aún no tiene movimientos. Puedes definirlo al crear el insumo, en el Excel de configuración, en el paso **Inventario Inicial** del asistente o en la tarjeta **Define tu inventario inicial** de la página del insumo.

Pide cantidad, costo promedio por unidad de compra y fecha de compra (no futura). Aparece en el historial como **Inventario inicial**. Puedes editarlo o quitarlo hasta que el insumo tenga otro movimiento; después, corrígelo con un [rebalanceo](/supplies/stock/).

## Relacionado

- [Insumos](/supplies/introduction/)
- [Entradas de insumos](/supplies/entries/)
- [Cargas masivas](/advanced/bulk-uploads/)
