---
title: Planea y controla tus aplicaciones
description: "Arma el programa de fumigación: mezclas y rotación, órdenes que bodega despacha, avisos de carencia y reentrada, eficacia y registro de auditoría."
---

Esta guía arma el programa de aplicaciones de la finca de principio a fin. Al final tendrás mezclas que rotan solas por lote, órdenes que bodega despacha sin rehacer cuentas, avisos antes de cosechar o entrar a un lote aplicado y un registro listo para ICA o GlobalG.A.P.

Necesitas los módulos Insumos y Labores. Para ver si una aplicación funcionó, también Sanidad.

## 1. Completa tus insumos

En cada agroquímico, llena la tarjeta **Registro sanitario, carencia y reentrada**: ingrediente activo, registro ICA, periodo de carencia en días y de reentrada en horas. Si tiene la ficha técnica adjunta, **Leer ficha técnica con IA** propone los valores. Solo las salidas registradas después quedan con intervalos. Ver [Carencia y reentrada](/applications/intervals/).

## 2. Crea tus mezclas

Ve a **Finca → Mezclas → Nueva mezcla**. Cada mezcla lleva sus insumos, la dosis de cada uno (por tanque, por litro, por árbol o por hectárea), el agua y, si quieres, contra qué se aplica. Si alternas tres productos contra ácaros, crea «Ácaros A», «Ácaros B» y «Ácaros C». Ver [Mezclas y rotación](/applications/tank-mixes/).

## 3. Arma la rotación en la labor

![Rotación de mezclas de la labor Control de ácaros, con tres mezclas en orden](../../../assets/images/applications/mix-rotation-es.webp)

Abre tu labor de fumigación en **Finca → Labores**. En **Cómo se hace**, agrega las mezclas a la **Rotación de mezclas** en el orden en que las alternas. Desde ahí Arlo recomienda a cada lote la mezcla que le toca. Usa una sola labor por plaga, no una labor por producto.

## 4. Planea la aplicación

Elige según el caso:

- **Programa de la semana**: en el ciclo de campo, **Programar labor**, elige la labor y los lotes, y en **Cómo se planean los insumos** elige **Mezcla de tanque**. Arlo carga la mezcla que toca y crea una orden de aplicación por día.
- **Una alerta de sanidad**: en **Reportes → Sanidad → Abrir análisis**, la tarjeta **Para revisar primero** lista los lotes con una alerta sin aplicación. **Programar** crea la orden con el lote y el objetivo listos.
- **Una fumigación suelta**: en **Captura de datos → Salida de insumos**, haz clic en **Planificar aplicación**.

La orden no mueve inventario. Si un insumo no alcanza, lo ves como **Faltante** antes de fumigar. Ver [Órdenes de aplicación](/applications/orders/).

## 5. Despacha desde bodega

Quien entrega los insumos abre **Captura de datos → Salida de insumos**, pestaña **Por despachar**, y hace clic en **Despachar**. Confirma fecha, contratista, lotes y tanques reales; las dosis no se tocan. Si la lluvia parte la fumigación, despacha hoy unos lotes y el resto otro día. En ese momento baja el inventario y empiezan la carencia y la reentrada.

Si quien fumiga también entrega, sáltate la orden: **Nueva salida** en modo **Mezcla / Aplicación**. Ver [Registrar una aplicación](/applications/record/).

## 6. Respeta la carencia y la reentrada

Mientras un lote está restringido, Arlo avisa al registrar cosecha, embolse, labores o rutas en él, también en el celular sin conexión y por WhatsApp. Nadie queda bloqueado: quien guarda de todos modos deja su confirmación y su motivo. El **Panel de Control** y el correo diario listan los lotes restringidos.

## 7. Revisa si funcionó

Después de la siguiente ruta de sanidad, la página de la aplicación muestra **Monitoreo antes y después**. En **Hallazgos**, **Eficacia de control** compara los resultados por fumigadora, contratista y mezcla. Ver [Objetivos y eficacia de control](/applications/monitoring/).

## 8. Ten lista la auditoría

En **Reportes → Insumos → Registro de aplicaciones** filtra la temporada y descarga el Excel o el PDF con firmas. Ver [Registro de aplicaciones](/applications/log/).

## Qué revisar cada semana

- **Por despachar**: órdenes pendientes o parciales que ya pasaron su fecha.
- **Para revisar primero**: lotes con una alerta sin aplicación.
- **Rotación por lote**, en **Finca → Mezclas**: la misma letra dos semanas seguidas es una mezcla repetida.
- **Incumplimientos**, en el registro de aplicaciones: cosechas hechas en carencia.

## Relacionado

- [Aplicaciones](/applications/introduction/)
- [Monitorea la sanidad cada semana](/guides/weekly-sanitation/)
- [Planea y registra las labores de la semana](/guides/weekly-field-work/)
- [Mantén tu inventario de insumos al día](/guides/supply-inventory/)
