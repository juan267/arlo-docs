---
title: De la cosecha a la venta
description: Sigue la fruta desde el ciclo de cosecha y sus ingresos hasta la remisión, la liquidación del cliente y los reportes.
---

Esta guía sigue la fruta desde el lote hasta el pago del cliente. Al final tendrás la cosecha planeada y registrada por ciclo, cada despacho con su remisión, el precio confirmado con la liquidación del cliente y los números en los reportes.

## 1. Prepara los catálogos

Cosecha necesita grupos de cosecha (cuadrillas) y unidades de cosecha (canastillas, bines) con su capacidad en kg. Los vehículos solo hacen falta si pesas el camión en báscula. Remisiones necesita clientes y calidades de cultivo. Los encuentras en **Módulos → Cosecha** y **Módulos → Ventas**. Ver [Vehículos, unidades y grupos](/harvest/setup/) y [Clientes y catálogos](/statements/clients/).

## 2. Crea el ciclo de cosecha y sus precios

Ve a **Planificación → Ciclos de cosecha → Agregar ciclo de cosecha**, elige la semana y la duración, y anota el inventario inicial. Marca **Habilitar precios de cosecha** y pon un precio por cultivo para que la cosecha tenga costo. En la pestaña **Plan de Cosecha**, usa **Planificar Cosecha** para asignar lote, grupo y unidades por día. Si registras cosecha en una semana sin ciclo, Arlo lo crea sin precios y avisa por correo a dueños y administradores. Ver [Ciclos de cosecha](/harvest/cycles/).

## 3. Registra lo que entra del campo

Ve a **Captura de datos → Ingresos de cosecha → Agregar ingreso de cosecha**. Elige **Con vehículo** (peso de báscula menos vehículo vacío) o **Sin vehículo** (unidades por capacidad). En la app del teléfono el formulario funciona sin internet, y por WhatsApp basta con escribir «cosecha». Ver [Ingresos de cosecha](/harvest/entries/).

Si tu finca tiene activo **Crear ingresos de cosecha desde remisiones**, no los registres a mano: Arlo los crea al emitir cada remisión. En plátano y banano, los racimos de [Embolse](/bagging/introduction/) no crean kilos, así que igual necesitas ingresos de cosecha.

## 4. Planea los despachos

En la pestaña **Plan de Despachos** del ciclo, usa **Planificar Despacho** con cliente, tipo de cultivo y peso. El **Balance de Inventario** de la pestaña **Resumen** muestra cada día inventario inicial + cosecha − ventas, real y planeado. Cuando salga la carga, **Crear remisión** en el despacho abre una remisión ya vinculada. Ver [Plan de cosecha e inventario](/harvest/scheduling/).

## 5. Emite la remisión

Ve a **Captura de datos → Remisiones → Crear remisión** y elige **Con precios** o **Sin precios**. Escoge el cliente y la **Fecha de envío**, y agrega una línea por lote y calidad con sus kg. Termina con **Completar**, o con **Marcar como Pendiente** si esperas la liquidación del cliente. Una remisión completada con precios se envía en PDF al correo del cliente. Ver [Crear una remisión](/statements/create/).

## 6. Cierra con la liquidación del cliente

Cuando el cliente envíe cómo clasificó y pagó, busca la remisión pendiente y usa **Subir liquidación**. Sube los PDF o fotos, haz clic en **Leer liquidación** y revisa cada línea: destino, kg, precio y causa de descarte. **Confirmar y completar remisión** fija un precio por kg (valor pagado entre kg enviados) y completa la remisión. También puedes reenviar la liquidación por [WhatsApp](/assistant/whatsapp/). Ver [Liquidaciones del cliente](/statements/settlements/).

Necesitas permiso de escritura en Remisiones y **Administrar Precios**.

## 7. Revisa los resultados

- **Reportes → Cosecha**: cosecha real contra el plan, por lote y cuadrilla, y el costo de cargue. Ver [Reportes de cosecha](/harvest/reports/).
- **Reportes → Remisiones**: ventas de las remisiones completadas por fecha de completado, y la pestaña **Descarte** con las causas que más pesan. Ver [Reportes de remisiones](/statements/reports/).
- **Finca → PyG de lotes**: ingreso, costo y resultado neto por lote. Ver [Controla los costos de tu finca](/guides/track-costs/).

## Relacionado

- [Cosecha](/harvest/introduction/)
- [Remisiones](/statements/introduction/)
- [Liquidaciones del cliente](/statements/settlements/)
- [Plan de cosecha e inventario](/harvest/scheduling/)
