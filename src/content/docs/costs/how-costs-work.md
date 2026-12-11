---
title: Cómo calcula Arlo los costos
description: De dónde sale cada costo e ingreso de un lote, cómo se calcula, en qué fecha cuenta y cómo se ve en la PyG de lotes.
---

Arlo calcula los costos de tu finca a partir de lo que ya registras en cada módulo: labores, salidas de insumos, ingresos de cosecha, remisiones y costos indirectos. No los digitas dos veces. Esta página explica cómo se calcula cada uno y dónde lo ves.

## La idea general

Cada lote es un centro de costo: todo ingreso y todo costo termina en un lote, y la finca es la suma de sus lotes.

**Resultado neto = Ingresos − Costos directos − Costo indirecto**

- **Costos directos**: mano de obra, insumos y cosecha. Van al lote donde ocurrieron.
- **Costo indirecto**: gastos generales de la finca. Se reparte entre los lotes por área.

Cada cosa cuenta en la fecha en que ocurrió, y un módulo que no usas suma 0.

## Mano de obra

Sale de los **Registros de campo**. Cada registro dice qué labor se hizo, en qué lote, quién la hizo y cuánto. Cuenta en la fecha del registro.

### Contratistas

Cada labor se paga de una de dos formas:

- **Por unidad**: cantidad × precio de la labor. Por ejemplo, 300 árboles × $1.500 = $450.000.
- **Por jornal**: jornales × jornal del trabajador. Si no tiene jornal propio, se usa el valor por defecto de la finca, en **Configuración de Labores**. Si el registro nombra varios trabajadores, cada uno aporta sus jornales por su jornal.

El precio y el jornal quedan guardados en el registro. Si después cambian, lo ya registrado no cambia. Un registro sin precio cuesta 0.

### Empleados con salario

Un trabajador con **Vinculación** **Empleado** está en la nómina de la finca. Solo se le registra su **Salario mensual**: lo que le cuesta a la finca cada mes, en una sola cifra con prestaciones y seguridad social. Un aumento se registra con **Registrar aumento**, desde un mes.

![Trabajador empleado con su salario, su jornal y el costo de cada mes](../../../assets/images/costs/worker-salary-es.webp)

Así se reparte el salario:

1. **El salario se causa día a día.** Un periodo cubre solo los días que abarca: el mes en curso va hasta hoy, y el primer y el último mes como empleado se prorratean.
2. **Se cuentan los días trabajados.** En una labor por jornal, sus jornales. En labores por unidad, cada fecha con registro cuenta como un día, menos los jornales que registró ese día; si ese día hizo varias, el día se reparte por partes iguales.
3. **Los días trabajados van a las labores.** Cada día vale el salario ÷ **Jornales por mes**, un ajuste de **Configuración de Labores** (30 por defecto). Ese es también el **Jornal** del empleado, y Arlo lo calcula: no se escribe.
4. **El resto se reparte por área.** Los días sin labor registrada aparecen como **Sin labor registrada** y se reparten entre todos los lotes de la finca según su área. Si trabajó más días que los jornales por mes, todo el salario va a las labores.

En la imagen, en noviembre Óscar trabajó 16 de 30 días con un salario de $2.400.000. Cada día vale $80.000: $1.280.000 van a las labores que hizo (4 días de guadaña cargan $320.000) y $1.120.000 se reparten por área.

Si el pago de un mes fue distinto, haz clic en **Editar** en ese mes de **Meses** y escribe lo que se pagó. Arlo recalcula ese mes; el salario y el jornal no cambian.

Al guardar un salario, Arlo vuelve a calcular el valor de sus labores por jornal desde el mes del salario, y te pide confirmar cuántos registros cambian. Los ciclos de campo muestran ese **valor de la labor** para compararlo con el presupuesto; la PyG y los reportes usan el salario. Quién ve y edita salarios lo deciden los permisos **Ver salarios** y **Administrar salarios**.

### Revisar la productividad de los empleados

En **Reportes → Labores**, la pestaña **Productividad de empleados** muestra cada mes el **Salario acumulado**, los **Días trabajados** frente a los jornales por mes, el **Costo en labores** y lo que quedó **Sin labor registrada**. Despliega un empleado para ver sus labores, o usa **Descargar Excel**.

![Pestaña Productividad de empleados del reporte de labores](../../../assets/images/costs/employee-productivity-es.webp)

## Insumos

- **Compras**: cada **Entrada de insumos** con precio actualiza el **Precio WAVCO** del insumo, su costo promedio ponderado: el valor en bodega más el de la compra, dividido entre la cantidad en bodega más la comprada.
- **Salidas**: cada **Salida de insumos** lleva su lote y su labor. Cuesta cantidad × el costo promedio del insumo en el momento en que guardas la salida. Una compra posterior no cambia las salidas ya guardadas, así que regístralas a tiempo.
- El costo entra al lote en la fecha de la salida, no cuando se compra. Lo que sigue en bodega es inventario, el **Valor Total** del insumo.

![Inventario de un insumo con su precio WAVCO y el historial de compras y salidas](../../../assets/images/costs/supply-average-cost-es.webp)

## Cosecha

- **Recolección**: en cada ciclo de cosecha, **Habilitar precios de cosecha** da a cada cultivo un precio **Por kg** o **Por unidad de cosecha** (canastilla, racimo). Cada ingreso de cosecha cuesta los kilos o las unidades × ese precio, con el ciclo que cubre su fecha, y va a su lote. Sin precio, la recolección no suma costo, y los ciclos que Arlo crea solo llegan sin precios.
- **Cargue**: si la finca define una tarifa en **Reportes → Cosecha**, pestaña **Cargue**, **Gestionar Tarifas**, se suma tarifa × kilos de cada remisión completada, con la tarifa vigente cuando se completó.

![Precios de cosecha de un ciclo, por kg o por unidad de cosecha](../../../assets/images/costs/harvest-prices-es.webp)

## Costos indirectos

Son gastos que no pertenecen a una labor: servicios, arriendos, mantenimiento, seguros, administración. Cada uno lleva una **Cuenta de gasto**, una **Fecha** y una **Asignación**: todos los lotes o los que elijas. Arlo lo reparte entre esos lotes según su área. Los que se repiten, como el internet cada mes, se crean como recurrentes y se generan solos. Ver [Costos indirectos](/costs/indirect-costs/).

## Ingresos

Salen de las remisiones completadas: lo vendido de cada lote, por su precio, en la fecha en que se completó la remisión. Borradores, pendientes y canceladas no cuentan. Si la finca exige liquidación del cliente, el precio sale de la liquidación confirmada.

## Cómo se ve en la PyG de lotes

En **Finca → PyG de lotes**, despliega un lote para ver de dónde sale su resultado: **Ventas**, **Labores**, **Insumos**, **Cosecha** y **Costo indirecto**. Dentro de **Labores**, **Labor registrada** es el costo de las labores (contratistas y la parte trabajada de los salarios) y **Salario sin labor registrada** es la parte del salario repartida por área.

![Lote desplegado en la PyG de lotes con el detalle de labores](../../../assets/images/costs/lot-pnl-detail-es.webp)

Los indicadores se calculan así:

- **Costo/kg**: (costos directos + costo indirecto) ÷ kilos cosechados.
- **Costo/ha** y **Neto/ha**: el costo total o el resultado neto ÷ el área del lote. En los totales de la finca solo cuentan los lotes activos: los que tuvieron ingresos, costos directos o kilos en el periodo.
- **Margen**: resultado neto ÷ ingresos.

## Cuándo cuenta cada cosa

| Qué | Fecha que cuenta |
|---|---|
| Labor | La fecha del registro |
| Salario | Cada día del mes, en partes iguales |
| Insumo | La fecha de la salida |
| Recolección | La fecha del ingreso de cosecha |
| Cargue e ingresos | La fecha en que se completó la remisión |
| Costo indirecto | Su **Fecha** |

## Para no contar dos veces

- Los salarios de los trabajadores de campo van en su salario, no en costos indirectos. **Gastos de personal** es solo para administración y oficina.
- La cosecha no está ligada a trabajadores. Si los empleados a salario también cosechan, deja sin precio ese cultivo en el ciclo; si no, se cuentan su salario y además la recolección.

## Relacionado

- [Controla los costos de tu finca](/guides/track-costs/)
- [PyG de lotes](/costs/lot-pnl/)
- [Costos indirectos](/costs/indirect-costs/)
- [Contratistas y cuadrillas](/field-tasks/contractors/)
