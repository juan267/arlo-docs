---
title: Controla los costos de tu finca
description: Qué registrar en cada módulo para que el PyG de lotes muestre ingresos, costos y resultado neto completos.
---

Al terminar esta guía, el **PyG de lotes** mostrará el resultado de cada lote. No digitas los costos dos veces: Arlo los toma de lo que ya registras en cada módulo.

![PyG de lotes con tarjetas de totales y mapa de rentabilidad](../../../assets/images/costs/lot-pnl-es.webp)

## De dónde sale cada número

| Línea | Sale de | Fecha que cuenta |
|---|---|---|
| Ingresos | Remisiones completadas | Completado |
| Labores | Registros de campo | Registro |
| Insumos | Salidas, al costo promedio (WAVCO) | Salida |
| Cosecha | Ingresos de cosecha × precio del ciclo, más cargue | Ingreso; el cargue, completado de la remisión |
| Costo indirecto | Cuota del lote | Fecha del costo |

Resultado neto = ingresos − labores − insumos − cosecha − costo indirecto. Un módulo que no usas suma 0.

## 1. Revisa el área de tus lotes

Los costos indirectos se reparten por área. Arlo usa el **Área (ha)** del lote si es mayor que 0; si no, el área del contorno. Cambiar el área vuelve a repartir los costos indirectos pasados del lote, y el PyG histórico cambia. Ver [Lotes](/getting-started/lots/).

## 2. Registra las labores con precio

Cada registro suma su costo al lote en la fecha del registro. Usa **Captura de datos → Registros de campo → Registrar labor**. El precio se copia de la labor o del valor del jornal del contratista; un registro sin precio cuesta 0. Ver [Registrar labores](/field-tasks/log-work/).

## 3. Registra compras y salidas de insumos

Las compras con precio, en **Captura de datos → Entrada de insumos**, dan el costo promedio (WAVCO) de cada insumo. Cada salida con su lote, en **Captura de datos → Salida de insumos**, cuenta en su fecha de salida. Se valora al WAVCO del momento en que la guardas, así que regístrala a tiempo. Ver [Salidas de insumos](/supplies/exits/).

## 4. Pon precio a la cosecha

Cada ingreso de cosecha se multiplica por el precio del ciclo que cubre su fecha. En el ciclo (**Planificación → Ciclos de cosecha**), marca **Habilitar precios de cosecha** y pon precio a cada cultivo, **Por kg** o **Por unidad de cosecha**. Sin precio, la cosecha cuesta 0, y los ciclos que Arlo crea solo llegan sin precios. Ver [Ciclos de cosecha](/harvest/cycles/).

El cargue son los kg de las remisiones completadas por la tarifa vigente. Un dueño o administrador la define en **Reportes → Cosecha**, pestaña **Cargue**, **Gestionar Tarifas**.

## 5. Completa las remisiones con precio

Los ingresos son las líneas de las remisiones **completadas**, por lote. Cuentan el día en que se completaron, no la fecha de envío; borradores, pendientes y canceladas no cuentan. Si completas una sin precios, ponlos con **Establecer precios**. Si tu finca exige liquidación del cliente, el precio sale de la liquidación confirmada. Ver [Crear una remisión](/statements/create/).

## 6. Registra los costos indirectos

Gastos como energía, internet o nómina de oficina van en **Captura de datos → Costo indirecto → Agregar costo**. Elige **Cuenta de gasto**, monto y **Fecha**, que decide el periodo. En **Asignación**, elige **Todos los lotes** o **Lotes elegidos**; Arlo reparte por área. Para gastos fijos, usa la pestaña **Recurrentes**. Ver [Costos indirectos](/costs/indirect-costs/).

:::note
Solo dueños y administradores registran costos indirectos. Un lote creado después no entra en los costos ya guardados; en uno recurrente, entra desde el siguiente periodo.
:::

## Qué revisar cada mes

- En **Finca → PyG de lotes**, elige **Mes Pasado** en **Filtros rápidos**.
- Busca lotes con kilos y sin costo de cosecha, o con costos y sin ingresos: suelen ser un ciclo sin precios o remisiones sin completar.
- Expande un lote para ver el detalle, y usa **Comparar con → Período anterior** para ver la tendencia.

## Quién puede ver el PyG

Dueños y administradores, y quien tenga **Ver Reportes** en Cosecha, Labores, Insumos y Remisiones más **Ver Precios**. El **Reporte de P&L** de la organización es solo para dueños y administradores. Ver [Usuarios y permisos](/getting-started/users-roles/).

## Relacionado

- [PyG de lotes](/costs/lot-pnl/)
- [Costos indirectos](/costs/indirect-costs/)
- [Registrar labores](/field-tasks/log-work/)
- [Salidas de insumos](/supplies/exits/)
