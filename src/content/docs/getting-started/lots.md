---
title: Lotes
description: Dibuja o importa los lotes de tu finca, registra cambios de población, siembras y etapas, y agrupa lotes en bloques.
---

Un lote es un campo de la finca con su mapa, variedad, árboles y área. Casi todos los módulos lo necesitan. Crear, editar e importar lotes es solo para dueños y administradores.

![Página de Lotes con la lista agrupada por cultivo y el mapa de lotes](../../../assets/images/getting-started/lots-es.webp)

## Crear un lote

1. Ve a **Finca → Lotes** y haz clic en **Agregar lote**.
2. Llena **Nombre Lote**, **Tipo de cultivo**, **Variedad de cultivo** y **Número de árboles** (mayor que 0).
3. Dibuja el borde con **Dibujar**, o carga un archivo con **Subir archivo** (Shapefile .zip, GeoJSON, KML o KMZ).
4. Haz clic en **Crear Lote**.

Si falta la variedad, agrégala en **Ajustes → Variedades de cultivo → Añadir Variedad de Cultivo**.

El borde es obligatorio. **Área (ha)** se calcula del mapa y puedes cambiarla. Opcionales: **Fecha de plantación**, **Número de resiembras** y, en plátano o banano, **Semanas a cosecha (excepción)**.

## Importar varios lotes

1. En **Lotes**, abre **Más acciones** (⋯) → **Importar lotes**.
2. Elige el **Archivo geográfico** (Shapefile .zip, GeoJSON, KML o KMZ; hasta 50 MB y 500 lotes) y haz clic en **Subir y previsualizar**.
3. Si es un Shapefile, en **Confirma cómo leer tu archivo** elige las columnas de nombre y área (m² o ha), y haz clic en **Continuar a previsualización**.
4. En **Revisar y configurar lotes**, ajusta cada fila o marca **Excluir**. **Asignación masiva** llena variedad, árboles o resiembras en todas las filas.
5. Haz clic en **Importar N lotes**.

:::caution
La importación es todo o nada: si una fila falla, no se crea ningún lote y el error aparece en la fila. La vista previa vence en 1 hora.
:::

Los Shapefiles deben venir en WGS84 o MAGNA-SIRGAS e incluir el archivo .prj.

## Registrar un cambio de población

Dueños, administradores y empleados.

1. Abre el lote y haz clic en **Ver Historial**.
2. Haz clic en **Registrar Cambio de Poblacion**.
3. Llena la cantidad de árboles, la fecha y la razón, y haz clic en **Guardar**.

Si cambias el número de árboles al editar el lote, llena **Razon del Cambio** para que quede en el historial.

## Registrar siembras y etapas

Para cultivos de ciclo corto (hoy, Cannabis).

1. En el lote, haz clic en **Registrar siembra**.
2. Llena **Fecha de siembra**, **Cantidad de plantas** y **Cultivar**, y haz clic en **Guardar**.
3. Para marcar el avance, haz clic en **Registrar etapa**, elige **Etapa** (Vegetativo, Floración o Cosecha) y **Fecha de inicio**.

**Nueva siembra** cierra el ciclo actual y lo pasa a **Siembras anteriores**. La semana de siembra 1 va del día de siembra al día 7.

## Agrupar lotes en bloques

1. En **Lotes**, abre **Más acciones** (⋯) → **Bloques de lotes**.
2. Haz clic en **Agregar bloque**, ponle nombre y color, y elige los lotes.

Filtra por bloque en **Lotes y bloques** y en los reportes.

## Preguntas frecuentes

**¿Puedo eliminar un lote?** No. Lotes, bloques, variedades, siembras y cambios de población no se eliminan desde la app.

## Relacionado

- [Crear y configurar tu finca](/getting-started/farm-setup/)
- [PyG de lotes](/costs/lot-pnl/)
- [Panel de control y clima](/getting-started/dashboard/)
